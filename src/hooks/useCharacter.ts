import { useState, useCallback, useEffect } from 'react';
import type { Character, CharacterClass } from '../types/character';
import { saveCharacter, loadCharacter } from '../utils/storage';
import { SKILLS } from '../data/skills';
import { CLASS_DATA } from '../data/classAbilities';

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

export function useCharacter() {
  const [character, setCharacter] = useState<Character>(() => {
    return loadCharacter() ?? createDefaultCharacter();
  });

  useEffect(() => {
    saveCharacter(character);
  }, [character]);

  const update = useCallback(<K extends keyof Character>(key: K, value: Character[K]) => {
    setCharacter((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateNested = useCallback(
    <K extends keyof Character>(key: K, updater: (prev: Character[K]) => Character[K]) => {
      setCharacter((prev) => ({ ...prev, [key]: updater(prev[key]) }));
    },
    []
  );

  const replaceCharacter = useCallback((char: Character) => {
    setCharacter(char);
  }, []);

  const resetCharacter = useCallback(() => {
    setCharacter(createDefaultCharacter());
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
    setCharacter((prev) => ({
      ...prev,
      class: cls,
      signatureMechanic: { ...def.signatureMechanic },
      classResourceName: def.classResourceName,
      classResourceMax: def.classResourceMax,
      classResourceCurrent: def.classResourceMax,
      abilities,
    }));
  }, []);

  return { character, update, updateNested, replaceCharacter, resetCharacter, applyClass };
}
