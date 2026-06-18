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
  clearAllCharacters,
  migrateFromLegacy,
} from '../utils/storage';
import { createBlankCharacter, classStartingFields } from '../utils/characterFactory';

type CharacterState = { character: Character | null; roster: RosterEntry[] };

function emptyCharacterState(): CharacterState {
  return { character: null, roster: [] };
}

function pruneOrphanRosterEntries(roster: RosterEntry[]): RosterEntry[] {
  const filtered = roster.filter((e) => loadCharacterById(e.id) !== null);
  if (filtered.length !== roster.length) {
    saveRoster(filtered);
  }
  return filtered;
}

function createAndActivate(setState: Dispatch<SetStateAction<CharacterState>>): Character {
  const char = createBlankCharacter();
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

  return emptyCharacterState();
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
    if (character) saveCharacter(character);
  }, [character]);

  const update = useCallback(<K extends keyof Character>(key: K, value: Character[K]) => {
    setState((prev) => {
      if (!prev.character) return prev;
      const next = { ...prev.character, [key]: value };
      return { ...prev, character: next, roster: patchRosterEntry(prev.roster, next) };
    });
  }, []);

  const updateNested = useCallback(
    <K extends keyof Character>(key: K, updater: (prev: Character[K]) => Character[K]) => {
      setState((prev) => {
        if (!prev.character) return prev;
        const next = { ...prev.character, [key]: updater(prev.character[key]) };
        return { ...prev, character: next, roster: patchRosterEntry(prev.roster, next) };
      });
    },
    []
  );

  const patchCharacter = useCallback((patch: Partial<Character>) => {
    setState((prev) => {
      if (!prev.character) return prev;
      const next = { ...prev.character, ...patch };
      return { ...prev, character: next, roster: patchRosterEntry(prev.roster, next) };
    });
  }, []);

  const replaceCharacter = useCallback((char: Character) => {
    const newChar = { ...char, id: crypto.randomUUID() };
    saveCharacter(newChar);
    setActiveId(newChar.id);
    setState((prev) => ({ ...prev, character: newChar, roster: loadRoster() }));
  }, []);

  const applyClass = useCallback((cls: CharacterClass) => {
    setState((prev) => {
      if (!prev.character) return prev;
      const next = { ...prev.character, ...classStartingFields(cls) };
      return { ...prev, character: next, roster: patchRosterEntry(prev.roster, next) };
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

  const clearAll = useCallback(() => {
    clearAllCharacters();
    setState(emptyCharacterState());
  }, []);

  const deleteChar = useCallback((id: string) => {
    deleteCharacterData(id);
    if (character && id === character.id) {
      const remaining = loadRoster();
      if (remaining.length > 0) {
        const next = loadCharacterById(remaining[0].id);
        if (next) {
          setActiveId(remaining[0].id);
          setState((prev) => ({ ...prev, character: next, roster: remaining }));
          return;
        }
      }
      setState(emptyCharacterState());
    } else {
      refreshRoster();
    }
  }, [character?.id, refreshRoster]);

  return {
    character, update, updateNested, patchCharacter, replaceCharacter, applyClass,
    roster, switchCharacter, createCharacter, deleteCharacter: deleteChar, clearAll,
  };
}
