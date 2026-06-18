import type { Character } from '../types/character';
import { SPECIES } from '../data/species';

const PACK_SLOTS: Record<number, number> = { 0: 4, 2: 5, 4: 6, 6: 7, 8: 8 };
const BELT_SLOTS: Record<number, number> = { 0: 2, 2: 3, 4: 4, 6: 5, 8: 6 };

function lookupSlots(table: Record<number, number>, str: number): number {
  const keys = Object.keys(table).map(Number).sort((a, b) => b - a);
  for (const key of keys) {
    if (str >= key) return table[key];
  }
  return table[0];
}

export function getMaxHp(char: Character): number {
  return 1 + char.attributes.vig;
}

export function getMvmt(char: Character): number {
  return Math.max(3, Math.min(8, 2 + char.attributes.agl));
}

export function getInitiative(char: Character): number {
  return char.attributes.agl + char.attributes.mnd;
}

export function getGritCap(char: Character): number {
  const speciesData = SPECIES[char.species];
  const base = 1 + Math.floor(char.attributes.vig / 2);
  return Math.max(0, base + speciesData.gritCapBonus - char.gritCapReduction);
}

export function getEvaDie(char: Character): number {
  return SPECIES[char.species].evaDie;
}

export function getEvaStat(char: Character): number {
  let eva = 0;
  if (char.equipment.jumpsuit) {
    eva += char.equipment.jumpsuit.evaBonus;
  }
  if (char.equipment.special) {
    eva += char.equipment.special.evaBonus;
  }
  return eva;
}

export function getMaxShieldCharges(char: Character): number {
  return char.equipment.shieldGenerator?.maxCharges ?? 0;
}

export function getMaxPackSlots(char: Character): number {
  return lookupSlots(PACK_SLOTS, char.attributes.str);
}

export function getMaxBeltSlots(char: Character): number {
  return lookupSlots(BELT_SLOTS, char.attributes.str);
}

export function getPackSlots(char: Character): number {
  return char.equipment.packSlots;
}

export function getBeltSlots(char: Character): number {
  return char.equipment.beltSlots;
}
