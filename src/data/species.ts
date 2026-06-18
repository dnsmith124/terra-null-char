import type { Species, DamageModifier } from '../types/character';

export interface SpeciesData {
  name: Species;
  evaDie: number;
  gritCapBonus: number;
  autoResistances: DamageModifier[];
}

export const SPECIES: Record<Species, SpeciesData> = {
  Terran: {
    name: 'Terran',
    evaDie: 8,
    gritCapBonus: 0,
    autoResistances: [],
  },
  Florian: {
    name: 'Florian',
    evaDie: 6,
    gritCapBonus: 0,
    autoResistances: [
      { id: 'florian-melee-weak', damageType: 'Melee', scope: null, effect: 'weakness' },
    ],
  },
  Simulant: {
    name: 'Simulant',
    evaDie: 8,
    gritCapBonus: 0,
    autoResistances: [],
  },
  "K'thresh": {
    name: "K'thresh",
    evaDie: 6,
    gritCapBonus: 0,
    autoResistances: [],
  },
  Keridan: {
    name: 'Keridan',
    evaDie: 10,
    gritCapBonus: 1,
    autoResistances: [
      { id: 'keridan-kinetic-res', damageType: 'Kinetic', scope: 'HP', effect: 'resistance' },
      { id: 'keridan-energy-weak', damageType: 'Energy', scope: 'HP', effect: 'weakness' },
    ],
  },
  Saurid: {
    name: 'Saurid',
    evaDie: 10,
    gritCapBonus: 0,
    autoResistances: [
      { id: 'saurid-melee-res', damageType: 'Melee', scope: null, effect: 'resistance' },
    ],
  },
};

export const SPECIES_LIST: Species[] = ['Terran', 'Florian', 'Simulant', "K'thresh", 'Keridan', 'Saurid'];
