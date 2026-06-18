import { useState, useCallback, useEffect, type Dispatch, type SetStateAction } from 'react';
import type { Character, CharacterClass, RosterEntry } from '../types/character';
import type { UseCharacterReturn } from './useCharacterTypes';
import {
  saveCharacter,
  loadCharacterById,
  loadRoster,
  saveRoster,
  getActiveId,
  setActiveId,
  deleteCharacterData,
  migrateFromLegacy,
} from '../utils/storage';
import { SKILLS } from '../data/skills';
import { CLASS_DATA } from '../data/classAbilities';

type CharacterState = { character: Character; roster: RosterEntry[] };

function createDefaultCharacter(): Character {
  const skills: Record<string, number> = {};
  for (const skill of SKILLS) {
    skills[skill.id] = 0;
  }

  return {
    id: crypto.randomUUID(),
    name: '',
    species: 'Terran',
    class: 'Operative',
    level: 1,
    attributes: { str: 0, agl: 0, mnd: 0, vig: 0 },
    currentHp: 1,
    currentShieldCharges: 0,
    currentGrit: 0,
    gritCapReduction: 0,
    activeStatusEffects: [],
    resistances: [],
    equipment: {
      jumpsuit: null,
      helmet: null,
      special: null,
      weapon: null,
      shieldGenerator: null,
      packSlots: 4,
      beltSlots: 2,
    },
    packItems: [],
    toolbeltItems: [],
    skills,
    signatureMechanic: { name: '', description: '' },
    abilities: [],
    classResourceName: '',
    classResourceMax: 0,
    classResourceCurrent: 0,
    wounds: [],
    credits: 0,
    notes: '',
  };
}

function pruneOrphanRosterEntries(roster: RosterEntry[]): RosterEntry[] {
  const filtered = roster.filter((e) => loadCharacterById(e.id) !== null);
  if (filtered.length !== roster.length) {
    saveRoster(filtered);
  }
  return filtered;
}

function createAndActivate(setState: Dispatch<SetStateAction<CharacterState>>): Character {
  const char = createDefaultCharacter();
  saveCharacter(char);
  setActiveId(char.id);
  setState((prev) => ({ ...prev, character: char, roster: loadRoster() }));
  return char;
}

function initCharacterAndRoster(): CharacterState {
  const migrated = migrateFromLegacy();
  if (migrated) {
    return { character: migrated, roster: pruneOrphanRosterEntries(loadRoster()) };
  }

  const roster = pruneOrphanRosterEntries(loadRoster());
  const activeId = getActiveId();

  if (activeId && roster.some((e) => e.id === activeId)) {
    const char = loadCharacterById(activeId);
    if (char) return { character: char, roster };
  }

  if (roster.length > 0) {
    const char = loadCharacterById(roster[0].id);
    if (char) {
      setActiveId(roster[0].id);
      return { character: char, roster };
    }
  }

  const char = createDefaultCharacter();
  saveCharacter(char);
  setActiveId(char.id);
  return { character: char, roster: loadRoster() };
}

function patchRosterEntry(roster: RosterEntry[], character: Character): RosterEntry[] {
  return roster.map((e) =>
    e.id === character.id
      ? { id: character.id, name: character.name, class: character.class, level: character.level }
      : e
  );
}

export function useCharacter(): UseCharacterReturn {
  const [{ character, roster }, setState] = useState(initCharacterAndRoster);

  const refreshRoster = useCallback(() => {
    setState((prev) => ({ ...prev, roster: loadRoster() }));
  }, []);

  useEffect(() => {
    saveCharacter(character);
  }, [character]);

  const update = useCallback(<K extends keyof Character>(key: K, value: Character[K]) => {
    setState((prev) => {
      const next = { ...prev.character, [key]: value };
      return { character: next, roster: patchRosterEntry(prev.roster, next) };
    });
  }, []);

  const updateNested = useCallback(
    <K extends keyof Character>(key: K, updater: (prev: Character[K]) => Character[K]) => {
      setState((prev) => {
        const next = { ...prev.character, [key]: updater(prev.character[key]) };
        return { character: next, roster: patchRosterEntry(prev.roster, next) };
      });
    },
    []
  );

  const replaceCharacter = useCallback((char: Character) => {
    const newChar = { ...char, id: crypto.randomUUID() };
    saveCharacter(newChar);
    setActiveId(newChar.id);
    setState((prev) => ({ ...prev, character: newChar, roster: loadRoster() }));
  }, []);

  const applyClass = useCallback((cls: CharacterClass) => {
    const def = CLASS_DATA[cls];
    const abilities = def.fixedStartingAbilities.map((a) => ({
      id: crypto.randomUUID(),
      name: a.name,
      description: a.description,
      level: 1,
      isStarting: true,
    }));
    setState((prev) => {
      const next = {
        ...prev.character,
        class: cls,
        signatureMechanic: { ...def.signatureMechanic },
        classResourceName: def.classResourceName,
        classResourceMax: def.classResourceMax,
        classResourceCurrent: def.classResourceMax,
        abilities,
      };
      return { character: next, roster: patchRosterEntry(prev.roster, next) };
    });
  }, []);

  const switchCharacter = useCallback((id: string) => {
    const target = loadCharacterById(id);
    if (!target) return;
    setActiveId(id);
    setState((prev) => ({ ...prev, character: target }));
  }, []);

  const createCharacter = useCallback(() => {
    createAndActivate(setState);
  }, []);

  // Non-active deletes don't change character, so useEffect won't refresh roster.
  const deleteChar = useCallback((id: string) => {
    deleteCharacterData(id);
    if (id === character.id) {
      const remaining = loadRoster();
      if (remaining.length > 0) {
        const next = loadCharacterById(remaining[0].id);
        if (next) {
          setActiveId(remaining[0].id);
          setState((prev) => ({ ...prev, character: next, roster: remaining }));
          return;
        }
      }
      createAndActivate(setState);
    } else {
      refreshRoster();
    }
  }, [character.id, refreshRoster]);

  return {
    character, update, updateNested, replaceCharacter, applyClass,
    roster, switchCharacter, createCharacter, deleteCharacter: deleteChar,
  };
}
