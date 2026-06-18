export type SkillCategory = 'Social' | 'Physical' | 'Mental' | 'Practical' | 'Weapons';
export type AttributeKey = 'str' | 'agl' | 'mnd' | 'vig';

export interface SkillDef {
  id: string;
  name: string;
  attribute: AttributeKey;
  category: SkillCategory;
}

export const SKILLS: SkillDef[] = [
  // Social
  { id: 'persuasion', name: 'Persuasion', attribute: 'mnd', category: 'Social' },
  { id: 'intimidation', name: 'Intimidation', attribute: 'vig', category: 'Social' },
  { id: 'wit', name: 'Wit', attribute: 'mnd', category: 'Social' },
  { id: 'awareness', name: 'Awareness', attribute: 'mnd', category: 'Social' },
  { id: 'decorum', name: 'Decorum', attribute: 'mnd', category: 'Social' },
  { id: 'streetwise', name: 'Streetwise', attribute: 'mnd', category: 'Social' },

  // Physical
  { id: 'brawn', name: 'Brawn', attribute: 'str', category: 'Physical' },
  { id: 'athletics', name: 'Athletics', attribute: 'str', category: 'Physical' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', attribute: 'agl', category: 'Physical' },
  { id: 'reflex', name: 'Reflex', attribute: 'agl', category: 'Physical' },
  { id: 'stealth', name: 'Stealth', attribute: 'agl', category: 'Physical' },
  { id: 'endurance', name: 'Endurance', attribute: 'vig', category: 'Physical' },

  // Mental
  { id: 'medicine', name: 'Medicine', attribute: 'mnd', category: 'Mental' },
  { id: 'history', name: 'History', attribute: 'mnd', category: 'Mental' },
  { id: 'biology', name: 'Biology', attribute: 'mnd', category: 'Mental' },
  { id: 'geology', name: 'Geology', attribute: 'mnd', category: 'Mental' },

  // Practical
  { id: 'hacking', name: 'Hacking', attribute: 'mnd', category: 'Practical' },
  { id: 'engineering', name: 'Engineering', attribute: 'mnd', category: 'Practical' },
  { id: 'robotics', name: 'Robotics', attribute: 'mnd', category: 'Practical' },
  { id: 'piloting', name: 'Piloting', attribute: 'agl', category: 'Practical' },
  { id: 'navigation', name: 'Navigation', attribute: 'mnd', category: 'Practical' },
  { id: 'gunnery', name: 'Gunnery', attribute: 'agl', category: 'Practical' },
  { id: 'tracking', name: 'Tracking', attribute: 'mnd', category: 'Practical' },

  // Weapons
  { id: 'hand-cannons', name: 'Hand Cannons', attribute: 'agl', category: 'Weapons' },
  { id: 'machine-pistols', name: 'Machine Pistols', attribute: 'agl', category: 'Weapons' },
  { id: 'carbines', name: 'Carbines', attribute: 'agl', category: 'Weapons' },
  { id: 'shotguns', name: 'Shotguns', attribute: 'agl', category: 'Weapons' },
  { id: 'sniper-rifles', name: 'Sniper Rifles', attribute: 'agl', category: 'Weapons' },
  { id: 'energy-blades', name: 'Energy Blades', attribute: 'agl', category: 'Weapons' },
  { id: 'power-fists', name: 'Power Fists', attribute: 'agl', category: 'Weapons' },
  { id: 'impact-hammers', name: 'Impact Hammers', attribute: 'agl', category: 'Weapons' },
];

export const SKILL_CATEGORIES: SkillCategory[] = ['Social', 'Physical', 'Mental', 'Practical', 'Weapons'];

export function getSkillName(skillId: string): string {
  return SKILLS.find((s) => s.id === skillId)?.name ?? skillId;
}

export const SKILL_DIE_TIERS: Record<number, string> = {
  0: 'd10',
  1: 'd8',
  2: 'd6',
  3: 'd4',
  4: 'd3',
};
