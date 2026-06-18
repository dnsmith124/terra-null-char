import type { WeaponModel, DamageType } from '../types/character';

export interface WeaponModelDef {
  model: WeaponModel;
  diceCount: number;
  diceTier: number;
  range: number;
  isMelee: boolean;
  defaultDamageType: DamageType;
  special?: string;
}

export const WEAPON_MODELS: WeaponModelDef[] = [
  { model: 'Hand Cannon', diceCount: 1, diceTier: 4, range: 6, isMelee: false, defaultDamageType: 'Kinetic' },
  { model: 'Machine Pistol', diceCount: 2, diceTier: 6, range: 6, isMelee: false, defaultDamageType: 'Kinetic' },
  { model: 'Carbine', diceCount: 3, diceTier: 8, range: 8, isMelee: false, defaultDamageType: 'Kinetic' },
  { model: 'Shotgun', diceCount: 6, diceTier: 6, range: 4, isMelee: false, defaultDamageType: 'Kinetic', special: 'Cannot be evaded when adjacent' },
  { model: 'Sniper Rifle', diceCount: 1, diceTier: 4, range: 12, isMelee: false, defaultDamageType: 'Kinetic' },
  { model: 'Energy Blade', diceCount: 3, diceTier: 4, range: 1, isMelee: true, defaultDamageType: 'Melee' },
  { model: 'Impact Hammer', diceCount: 2, diceTier: 6, range: 1, isMelee: true, defaultDamageType: 'Melee' },
  { model: 'Power Fist', diceCount: 2, diceTier: 8, range: 1, isMelee: true, defaultDamageType: 'Melee' },
];

export function getWeaponModelDef(model: WeaponModel): WeaponModelDef | undefined {
  return WEAPON_MODELS.find((w) => w.model === model);
}
