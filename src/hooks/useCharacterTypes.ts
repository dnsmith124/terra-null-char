import type { Character, CharacterClass, RosterEntry } from '../types/character';

export interface CharacterProps {
  character: Character;
  update: <K extends keyof Character>(key: K, value: Character[K]) => void;
  updateNested: <K extends keyof Character>(key: K, updater: (prev: Character[K]) => Character[K]) => void;
  patchCharacter: (patch: Partial<Character>) => void;
  replaceCharacter: (char: Character) => void;
  applyClass: (cls: CharacterClass) => void;
}

export interface UseCharacterReturn extends Omit<CharacterProps, 'character'> {
  character: Character | null;
  roster: RosterEntry[];
  switchCharacter: (id: string) => void;
  createCharacter: () => void;
  deleteCharacter: (id: string) => void;
  clearAll: () => void;
}
