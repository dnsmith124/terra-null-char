import type { WoundSeverity } from '../types/character';

export interface WoundTableEntry {
  roll: number;
  name: string;
  effect: string;
  cure: string;
}

type WoundTable = Record<string, WoundTableEntry[]>;

const SUPERFICIAL_KINETIC: WoundTableEntry[] = [
  { roll: 1, name: 'Cracked Visor', effect: 'Disadvantage on ranged attacks beyond 3 tiles. Suit leaks in vacuum.', cure: 'Engineering (Easy) or replace helmet.' },
  { roll: 2, name: 'Sprained Ankle', effect: '-1 MVMT.', cure: 'Medicine (Easy) + 2 days rest, or medical facility.' },
  { roll: 3, name: 'Bruised Ribs', effect: 'First Dash each combat deals 1 HP dmg.', cure: 'Medicine (Easy) + 3 days rest.' },
  { roll: 4, name: 'Rattled Nerves', effect: 'First skill check each combat rolled with 1 fewer die.', cure: '2 days downtime or Endurance (Moderate).' },
  { roll: 5, name: 'Shield Capacitor Damage', effect: 'Max Shield Charges -1.', cure: 'Engineering (Easy) or technician NPC.' },
  { roll: 6, name: 'Dislocated Finger', effect: 'Disadvantage on Sleight of Hand and Hacking.', cure: 'Medicine (Easy). Immediate.' },
  { roll: 7, name: 'Shrapnel Graze', effect: 'Bleeding: Easy VIG check at start of turn or take 1 HP dmg.', cure: 'Medicine (Easy) to patch + 1 day rest.' },
  { roll: 8, name: 'Armor Breach', effect: 'Disable one armor mod.', cure: 'Engineering (Easy) + repair materials.' },
];

const SUPERFICIAL_ENERGY: WoundTableEntry[] = [
  { roll: 1, name: 'Scorched Retinas', effect: 'Disadvantage on sight Awareness. Ranged beyond 3 tiles: -1 die.', cure: 'Medicine (Easy) + 2 days rest or optic drops.' },
  { roll: 2, name: 'Suit Power Fluctuation', effect: 'Start of combat: d8, on 4 or lower shields inactive until turn 2.', cure: 'Engineering (Easy) or technician NPC.' },
  { roll: 3, name: 'Minor Burns', effect: 'Disadvantage on Endurance. Armor swap deals 1d4 HP dmg.', cure: 'Medicine (Easy) + burn salve + 2 days rest.' },
  { roll: 4, name: 'Neural Stutter', effect: 'No Instant Action for first 2 turns of combat.', cure: 'Medicine (Easy) or neural recalibration.' },
  { roll: 5, name: 'Overcharged Nerves', effect: '+1 dmg from shield overload.', cure: 'Medicine (Easy) + 1 day rest.' },
  { roll: 6, name: 'Static Buildup', effect: 'First electronics check each session: -1 die.', cure: 'Engineering (Easy) to recalibrate.' },
  { roll: 7, name: 'Thermal Shock', effect: '-1 MVMT.', cure: 'Endurance (Easy) + 1 day rest or muscle relaxant.' },
  { roll: 8, name: 'Flickering HUD', effect: 'Cannot benefit from targeting weapon mods.', cure: 'Engineering (Easy).' },
];

const SERIOUS_KINETIC: WoundTableEntry[] = [
  { roll: 1, name: 'Broken Leg', effect: '-2 MVMT. Cannot Dash.', cure: 'Medicine (Moderate). 2d4 weeks recovery.' },
  { roll: 2, name: 'Broken Arm', effect: 'Two-handed weapons: -1 die.', cure: 'Medicine (Moderate). 2d4 weeks recovery.' },
  { roll: 3, name: 'Internal Bleeding', effect: '-1 HP at start of each combat. Worsens after 1 week.', cure: 'Medicine (Hard) or surgery. 1 week recovery.' },
  { roll: 4, name: 'Embedded Shrapnel', effect: 'Disadvantage on Athletics/Brawn. Movement VIG check or 1 HP dmg.', cure: 'Medicine (Moderate). 3 days recovery.' },
  { roll: 5, name: 'Fractured Skull', effect: 'Disadvantage on MND checks. HP dmg triggers another wound roll.', cure: 'Medicine (Hard) + 2 weeks at medical facility.' },
  { roll: 6, name: 'Shattered Jaw', effect: 'Cannot speak clearly. Disadvantage on social checks.', cure: 'Robotics (Moderate) + Medicine (Moderate). 1 week.' },
  { roll: 7, name: 'Spinal Compression', effect: '-1 STR and AGL. No 2-handed weapons.', cure: 'Surgery at specialized facility. 3 weeks.' },
  { roll: 8, name: 'Pulverized Hand', effect: 'One hand unusable. No dual-wield. 2H weapons need Brawn check.', cure: 'Robotics (Hard) for cybernetic. 2 weeks.' },
];

const SERIOUS_ENERGY: WoundTableEntry[] = [
  { roll: 1, name: 'Nerve Damage', effect: '-1 AGL. Disadvantage on Reflex.', cure: 'Medicine (Moderate) + neural treatment. 2 weeks.' },
  { roll: 2, name: 'Fused Armor Plating', effect: 'Cannot swap armor. EVA die worsens one step.', cure: 'Medicine (Hard) + Engineering (Hard). 2 weeks.' },
  { roll: 3, name: 'Cardiac Arrhythmia', effect: '-1 VIG. 2+ Grit in one turn deals 1 HP dmg.', cure: 'Medicine (Hard) or cardiac stabilizer. 1 week.' },
  { roll: 4, name: 'Cortical Scarring', effect: '-1 MND. No Grit from failed checks with 0 successes.', cure: 'Surgery at neural facility. 3 weeks.' },
  { roll: 5, name: 'Shield Feedback Loop', effect: 'After overload: d6 at start of turn, 4+ triggers overload again.', cure: 'Engineering (Hard) + rare components.' },
  { roll: 6, name: '[Unspecified]', effect: 'GM determines effect.', cure: 'GM determines cure.' },
  { roll: 7, name: 'Plasma Burns (Deep)', effect: 'Disadvantage on Endurance/VIG. +1 HP from energy dmg.', cure: 'Medicine (Hard) + regen medicine. 2 weeks.' },
  { roll: 8, name: 'Synaptic Overload', effect: 'Class abilities: VIG check (Moderate) or +1 Grit cost.', cure: 'Medicine (Hard) + neural dampener. 1 week.' },
];

const CRITICAL_KINETIC: WoundTableEntry[] = [
  { roll: 1, name: 'Severed Limb', effect: 'Lose arm or leg. Arm: -1 die on attacks. Leg: MVMT 2, no Dash.', cure: 'Robotics (Hard) for cybernetic. 3 weeks.' },
  { roll: 2, name: 'Crushed Organs', effect: 'Max HP halved. -1 VIG. Die in 1d4 hours without treatment.', cure: 'Medicine (Impossible) or emergency surgery. 4 weeks.' },
  { roll: 3, name: 'Spinal Severance', effect: 'Paralyzed. MVMT 0. No lower body actions.', cure: 'Spinal reconstruction + Robotics (Impossible). 6 weeks.' },
  { roll: 4, name: 'Skull Fracture', effect: '-2 MND. Disadvantage on MND checks. Random blackouts.', cure: 'Brain surgery + Medicine (Impossible). 4 weeks.' },
  { roll: 5, name: 'Gut Wound', effect: '-1 HP per round. If stabilized: -1 max HP, -1 VIG permanent.', cure: 'Medicine (Impossible). 3 weeks.' },
  { roll: 6, name: 'Massive Hemorrhage', effect: 'Dying. -2 HP per round. Allies can attempt Medicine (Hard).', cure: 'Emergency surgery. -2 max HP permanent.' },
  { roll: 7, name: 'Blaze of Glory', effect: 'Mortal wound. Die or take one final turn at max power.', cure: 'Ally: 3 Grit + Medicine (Impossible) = survive at 1 HP, -2 VIG.' },
  { roll: 8, name: "Player's Choice", effect: 'Accept death or negotiate permanent consequence with GM.', cure: 'Negotiated with GM.' },
];

const CRITICAL_ENERGY: WoundTableEntry[] = [
  { roll: 1, name: 'Total Neural Burnout', effect: '-2 MND. All MND skill levels -1. MND abilities auto-fail.', cure: 'Neural reconstruction + Robotics (Impossible). 6 weeks.' },
  { roll: 2, name: 'Core Meltdown', effect: '3 energy dmg within 2 tiles. Shield gen destroyed. Armor gone.', cure: 'New armor. EVA -1 permanent.' },
  { roll: 3, name: 'Molecular Destabilization', effect: 'Max HP halved. 1 HP dmg from any energy weapon targeting you.', cure: 'Molecular reconstruction. 4 weeks. Max HP restored -2.' },
  { roll: 4, name: 'Cardiac Arrest', effect: 'Heart stopped. Medicine (Hard) within 2 rounds or die.', cure: '-1 VIG permanent. Max HP/Grit Cap restorable in 2 weeks.' },
  { roll: 5, name: 'Full-Body Plasma Burns', effect: '-1 STR, -1 AGL. Disadvantage on social (except Intimidation).', cure: 'Skin grafts. 3 weeks. Energy vulnerability permanent.' },
  { roll: 6, name: 'Synaptic Collapse', effect: 'Signature mechanic ceases to function.', cure: 'Legendary specialist or retrain class. Quest-level.' },
  { roll: 7, name: 'Blaze of Glory', effect: 'Mortal wound. Die or take one final turn at max power.', cure: 'Ally: 3 Grit + Medicine (Impossible) = survive at 1 HP, -2 VIG.' },
  { roll: 8, name: "Player's Choice", effect: 'Accept death or negotiate permanent consequence with GM.', cure: 'Negotiated with GM.' },
];

export const WOUND_TABLES: Record<WoundSeverity, WoundTable> = {
  Superficial: {
    Kinetic: SUPERFICIAL_KINETIC,
    Energy: SUPERFICIAL_ENERGY,
  },
  Serious: {
    Kinetic: SERIOUS_KINETIC,
    Energy: SERIOUS_ENERGY,
  },
  Critical: {
    Kinetic: CRITICAL_KINETIC,
    Energy: CRITICAL_ENERGY,
  },
};

export function getWoundSeverity(woundCount: number): WoundSeverity {
  if (woundCount === 0) return 'Superficial';
  if (woundCount === 1) return 'Serious';
  return 'Critical';
}
