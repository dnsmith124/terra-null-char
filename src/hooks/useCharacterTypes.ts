import type { Character, CharacterClass } from '../types/character';

export interface CharacterProps {
  character: Character;
  update: <K extends keyof Character>(key: K, value: Character[K]) => void;
  updateNested: <K extends keyof Character>(key: K, updater: (prev: Character[K]) => Character[K]) => void;
  replaceCharacter: (char: Character) => void;
  resetCharacter: () => void;
  applyClass: (cls: CharacterClass) => void;
}
