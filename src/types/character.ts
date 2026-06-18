export type Species = 'Terran' | 'Florian' | 'Simulant' | "K'thresh" | 'Keridan' | 'Saurid';

export type CharacterClass =
  | 'Operative'
  | 'Vanguard'
  | 'Technician'
  | 'Wraith'
  | 'Commander'
  | 'Graviton'
  | 'Nanobiotic';

export type DamageType = 'Kinetic' | 'Energy' | 'Melee';
export type DamageScope = 'HP' | 'Shield' | 'Both';
export type ModifierEffect = 'resistance' | 'weakness';

export type JumpsuitQuality = 'Poor' | 'Standard' | 'Enhanced' | 'Prototype';
export type HelmetQuality = 'Standard' | 'Prototype';

export type WeaponModel =
  | 'Hand Cannon'
  | 'Machine Pistol'
  | 'Carbine'
  | 'Shotgun'
  | 'Sniper Rifle'
  | 'Energy Blade'
  | 'Impact Hammer'
  | 'Power Fist';

export type TraitCategory = 'Positive' | 'Negative' | 'Neutral';

export interface TraitInstance {
  id: string;
  name: string;
  category: TraitCategory;
  level: number;
  description: string;
}

export type WoundSeverity = 'Superficial' | 'Serious' | 'Critical';

export interface DamageModifier {
  id: string;
  damageType: DamageType;
  scope: DamageScope | null;
  effect: ModifierEffect;
}

export interface StatusEffectInstance {
  id: string;
  name: string;
  isCustom: boolean;
  isPositive: boolean;
}

export interface Mod {
  name: string;
  description: string;
}

export interface Jumpsuit {
  name: string;
  quality: JumpsuitQuality;
  mods: Mod[];
  customEffect: string;
  evaBonus: number;
}

export interface Helmet {
  name: string;
  quality: HelmetQuality;
  mods: Mod[];
}

export interface SpecialItem {
  name: string;
  description: string;
  evaBonus: number;
}

export interface Weapon {
  name: string;
  model: WeaponModel;
  damageType: DamageType;
  diceCount: number;
  diceTier: number;
  range: number;
  mods: Mod[];
}

export interface ShieldGenerator {
  name: string;
  maxCharges: number;
  bonusEffect: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
}

export interface ClassAbility {
  id: string;
  name: string;
  description: string;
  level: number;
  isStarting: boolean;
}

export interface Wound {
  id: string;
  name: string;
  severity: WoundSeverity;
  effect: string;
  cure: string;
  damageType: DamageType;
}

export interface RosterEntry {
  id: string;
  name: string;
  class: CharacterClass;
  level: number;
}

export interface Character {
  id: string;
  name: string;
  species: Species;
  class: CharacterClass;
  level: number;

  attributes: {
    str: number;
    agl: number;
    mnd: number;
    vig: number;
  };

  currentHp: number;
  currentShieldCharges: number;
  currentGrit: number;
  gritCapReduction: number;
  activeStatusEffects: StatusEffectInstance[];

  resistances: DamageModifier[];

  equipment: {
    jumpsuit: Jumpsuit | null;
    helmet: Helmet | null;
    special: SpecialItem | null;
    weapon: Weapon | null;
    shieldGenerator: ShieldGenerator | null;
    packSlots: number;
    beltSlots: number;
  };

  packItems: InventoryItem[];
  toolbeltItems: InventoryItem[];

  skills: Record<string, number>;

  signatureMechanic: { name: string; description: string };
  abilities: ClassAbility[];
  classResourceName: string;
  classResourceMax: number;
  classResourceCurrent: number;

  wounds: Wound[];

  credits: number;
  notes: string;

  traits: TraitInstance[];
  background: string;
}
