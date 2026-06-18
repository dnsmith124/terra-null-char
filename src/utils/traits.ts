import type { TraitInstance } from '../types/character';
import type { TraitDef } from '../data/traits';

export function traitDefToInstance(def: TraitDef): TraitInstance {
  return {
    id: crypto.randomUUID(),
    name: def.name,
    category: def.category,
    level: 1,
    description: def.description,
  };
}
