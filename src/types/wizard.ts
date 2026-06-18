import type { CharacterClass, Species, TraitInstance } from './character';
import type { AttributeKey } from '../data/skills';

export interface WizardDraft {
  class: CharacterClass | null;
  species: Species | null;
  attributeMethod: 'standard' | 'random' | null;
  attributes: Record<AttributeKey, number>;
  standardHighAttr: AttributeKey | null;
  standardBumpAttr: AttributeKey | null;
  randomRolls: [number, number] | null;
  background: string;
  skills: Record<string, number>;
  startingCredits: number;
  traits: TraitInstance[];
  name: string;
}
