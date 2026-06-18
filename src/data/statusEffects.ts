export interface StatusEffectDef {
  name: string;
  isPositive: boolean;
  description: string;
  shakeAttribute?: string;
}

export const STATUS_EFFECTS: StatusEffectDef[] = [
  // Positive
  { name: 'Cloaked', isPositive: true, description: 'Cannot be targeted. Attacking or Main Action removes.' },
  { name: 'Empowered', isPositive: true, description: 'First 1 on melee attack counts as a hit.' },
  { name: 'Evasive', isPositive: true, description: '+1 EVA die.' },
  { name: 'Inspired', isPositive: true, description: 'Advantage on checks/contests.' },
  { name: 'Accelerated', isPositive: true, description: 'MVMT +2.' },
  { name: 'Regenerating', isPositive: true, description: 'Restore 1 HP at start of turn.' },
  { name: 'Overcharged', isPositive: true, description: 'Shield overload deals 2 dmg within 2 tiles.' },
  { name: 'Hastened', isPositive: true, description: '2 Instant Actions per turn.' },
  { name: 'Steadied', isPositive: true, description: 'Reroll 1 missed weapon die per ranged attack.' },
  { name: 'Resolute', isPositive: true, description: 'First Grit spent this turn is free.' },

  // Negative
  { name: 'Poisoned', isPositive: false, description: 'Take 1 HP dmg at start of turn.', shakeAttribute: 'VIG' },
  { name: 'Rattled', isPositive: false, description: 'Take 1 HP dmg at start of turn.', shakeAttribute: 'MND' },
  { name: 'Burning', isPositive: false, description: 'Take 1 dmg (shields first) at start of turn.' },
  { name: 'Zapped', isPositive: false, description: 'Take 1 shield dmg. Expires at 0 charges.' },
  { name: 'Needled', isPositive: false, description: 'Take 1 HP dmg when you move.' },
  { name: 'Calcified', isPositive: false, description: "1 HP dmg at end of turn if you didn't move." },
  { name: 'Winded', isPositive: false, description: 'First Grit spend each turn deals 1 HP dmg.', shakeAttribute: 'VIG' },
  { name: 'Weakened', isPositive: false, description: 'Melee misses on 1s and 2s.', shakeAttribute: 'VIG' },
  { name: 'Exhausted', isPositive: false, description: 'EVA die becomes d12.', shakeAttribute: 'VIG' },
  { name: 'Slowed', isPositive: false, description: 'MVMT -2.' },
  { name: 'Rooted', isPositive: false, description: 'MVMT becomes 0.', shakeAttribute: 'STR/AGL' },
  { name: 'Frenzied', isPositive: false, description: 'Must attack nearest creature.', shakeAttribute: 'MND' },
  { name: 'Sluggish', isPositive: false, description: 'Lose Instant Action.', shakeAttribute: 'VIG' },
  { name: 'Stunned', isPositive: false, description: 'Lose Main Action.' },
  { name: 'Dazed', isPositive: false, description: 'Disadvantage on checks/contests.', shakeAttribute: 'MND' },
  { name: 'Taunted', isPositive: false, description: 'Must target a specific creature.', shakeAttribute: 'MND' },
  { name: 'Marked', isPositive: false, description: 'Hit on max face AND max-1. Removes Cloaked.' },
];
