import type { CharacterClass } from '../types/character';

export interface AbilityDef {
  id: string;
  name: string;
  description: string;
  level: 'starting' | 2 | 3 | 4 | 5;
}

export interface ClassDef {
  name: CharacterClass;
  signatureMechanic: { name: string; description: string };
  classResourceName: string;
  classResourceMax: number;
  fixedStartingAbilities: AbilityDef[];
  chooseStartingAbilities: { choose: number; from: AbilityDef[] };
  levelAbilities: Record<2 | 3 | 4 | 5, AbilityDef[]>;
}

export const CLASS_DATA: Record<CharacterClass, ClassDef> = {
  Operative: {
    name: 'Operative',
    signatureMechanic: {
      name: 'Exploit',
      description:
        'When an enemy misses the Operative or fails a check or contest against them, that enemy is marked as Exploited until the end of Operative\'s next turn (or the end of the current scene if out of combat). Exploited targets are easier to hit and manipulate.',
    },
    classResourceName: '',
    classResourceMax: 0,
    fixedStartingAbilities: [
      {
        id: 'operative-their-last-mistake',
        name: 'Their Last Mistake',
        description:
          'Attacks against Exploited targets hit on max face and one below max (so a d8 hits on 7 or 8).',
        level: 'starting',
      },
      {
        id: 'operative-avoidance-training',
        name: 'Avoidance Training',
        description:
          'Start with +1 EVA and use the Agile die tier (d6) regardless of species.',
        level: 'starting',
      },
      {
        id: 'operative-naturally-gifted',
        name: 'Naturally Gifted',
        description:
          'Choose 2 of the following skills: Awareness, Wit, Reflex, Sleight of Hand, Stealth, Persuasion. When you succeed or partially succeed on a check with these skills, gain 1 Grit.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: { choose: 0, from: [] },
    levelAbilities: {
      2: [
        {
          id: 'operative-press-the-advantage',
          name: 'Press the Advantage',
          description:
            'When rolling a check or contest against an Exploited character you roll 1 additional die.',
          level: 2,
        },
        {
          id: 'operative-visible-weakness',
          name: 'Visible Weakness',
          description:
            'When you attack an Exploited enemy in Melee turn one of your dice to a hit before you roll.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'operative-advanced-avoidance-training',
          name: 'Advanced Avoidance Training',
          description: 'Permanent +1 EVA.',
          level: 3,
        },
        {
          id: 'operative-dumb-luck',
          name: 'Dumb Luck',
          description:
            '(1 Grit, Instant Action): Jam/Overheat an Exploited enemy\'s weapon.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'operative-exceptionally-skilled',
          name: 'Exceptionally Skilled',
          description:
            'Naturally Gifted now grants 1 Grit on successes or partial successes for 2 additional skills of your choosing.',
          level: 4,
        },
        {
          id: 'operative-return-fire',
          name: 'Return Fire',
          description:
            '(1 Grit, Main Action): A precision shot that deals maximum damage against an Exploited enemy. Perform a ranged attack against them that deals 2x shield or 2x HP damage per hit.',
          level: 4,
        },
      ],
      5: [
        {
          id: 'operative-contagious-fear',
          name: 'Contagious Fear',
          description:
            'Hitting an Exploited enemy with an attack spreads the Exploited status to any enemies within 2 tiles of the target.',
          level: 5,
        },
        {
          id: 'operative-seize-the-moment',
          name: 'Seize the Moment',
          description:
            '(1 Grit, Reaction): When an ally overloads an enemy\'s shield, you may immediately target that enemy with a weapon attack if they\'re within your weapon\'s range.',
          level: 5,
        },
      ],
    },
  },

  Vanguard: {
    name: 'Vanguard',
    signatureMechanic: {
      name: 'Pressure',
      description:
        'Whenever the Vanguard ends their turn adjacent to an enemy, that enemy gains a Pressure token. Pressure tokens can be used by the Vanguard to control the battlefield and their adversaries. Pressure tokens are removed from an enemy when the Vanguard is downed or when the Vanguard is no longer adjacent to them for any reason.',
    },
    classResourceName: '',
    classResourceMax: 0,
    fixedStartingAbilities: [
      {
        id: 'vanguard-threat-generator',
        name: 'Threat Generator',
        description:
          'If an enemy with a Pressure token attacks anyone other than you, they must reroll one of their hits.',
        level: 'starting',
      },
      {
        id: 'vanguard-imposing-presence',
        name: 'Imposing Presence',
        description: '+1 die on all Intimidation checks.',
        level: 'starting',
      },
      {
        id: 'vanguard-tendency-toward-retaliation',
        name: 'Tendency Toward Retaliation',
        description:
          'If an enemy with a Pressure token deals HP damage to you, gain 1 Grit.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: { choose: 0, from: [] },
    levelAbilities: {
      2: [
        {
          id: 'vanguard-point-blank',
          name: 'Point Blank',
          description:
            'Ranged attacks when adjacent to a target suffer no penalty.',
          level: 2,
        },
        {
          id: 'vanguard-hold-the-line',
          name: 'Hold the Line',
          description:
            '(1 Grit, Instant Action): Until your next turn adjacent enemies cannot willingly move away from you.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'vanguard-calm-in-the-storm',
          name: 'Calm in the Storm',
          description:
            'If you\'re proficient in a skill and attempting a check of Moderate difficulty or higher you may take 1 die from the pool and set it to a success before rolling the rest.',
          level: 3,
        },
        {
          id: 'vanguard-greater-threat',
          name: 'Greater Threat',
          description:
            '(1 Grit, Reaction): Force an enemy with a Pressure token to target you instead of an ally. The damage of their attack is reduced by 2.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'vanguard-lingering-fear',
          name: 'Lingering Fear',
          description:
            'Your Pressure tokens can no longer be removed for any reason once applied.',
          level: 4,
        },
        {
          id: 'vanguard-befuddling-presence',
          name: 'Befuddling Presence',
          description:
            '(1 Grit, Instant Action): Expend a Pressure token on an enemy to apply Frenzied (Sims or Drones) or Confused (Organics).',
          level: 4,
        },
      ],
      5: [
        {
          id: 'vanguard-inspired-by-terror',
          name: 'Inspired by Terror',
          description:
            'Anytime you need to spend Grit you may expend a Pressure token on an adjacent enemy instead.',
          level: 5,
        },
        {
          id: 'vanguard-mental-anguish',
          name: 'Mental Anguish',
          description:
            '(1 Grit, Instant Action): If an enemy has 2 or more Pressure tokens, expend them to deal 1 HP damage per Pressure token to them instantly.',
          level: 5,
        },
      ],
    },
  },

  Technician: {
    name: 'Technician',
    signatureMechanic: {
      name: 'Rig Points',
      description:
        'Technicians start each session with 3 Rig Points, which they can use to deploy devices, compromise systems, enhance equipment, and improvise solutions. Only 1 construct (drone, turret, etc) can be deployed at a time.',
    },
    classResourceName: 'Rig Points',
    classResourceMax: 3,
    fixedStartingAbilities: [
      {
        id: 'technician-scrapped-parts',
        name: 'Scrapped Parts',
        description:
          'Gain 1 Rig Point whenever one of your constructs or devices are destroyed or dismantled (Easy Robotics check).',
        level: 'starting',
      },
      {
        id: 'technician-natural-talent',
        name: 'Natural Talent',
        description:
          'Start with one of the following skills at level 2: Engineering, Hacking, or Robotics.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: {
      choose: 1,
      from: [
        {
          id: 'technician-mobile-shield-generator',
          name: 'Mobile Shield Generator',
          description:
            '(1 Rig Point, Instant Action): Deploy a single tile of cover.',
          level: 'starting',
        },
        {
          id: 'technician-spider-drone',
          name: 'Spider Drone',
          description:
            '(1 Rig Point, Instant Action): Deploy a small drone with 3 HP and 6 MVMT. It can pass through enemies, climb on walls, and perform a 2d10 attack that does 1 damage. The drone acts on your turn and is controlled by you.',
          level: 'starting',
        },
      ],
    },
    levelAbilities: {
      2: [
        {
          id: 'technician-systems-admin',
          name: 'Systems Admin',
          description:
            '(1 Rig Point, Instant Action): Whenever you perform an Engineering, Hacking, or Robotics check you may take 1 die from the pool and set it to a success before rolling the rest.',
          level: 2,
        },
        {
          id: 'technician-automated-defense-turret',
          name: 'Automated Defense Turret',
          description:
            '(2 Rig Points, Main Action): Deploy an autonomous turret that performs a 1d6/1 damage attack on your turn against an enemy you choose within 6 tiles. It has no shield and 3 HP.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'technician-advanced-spider-drone',
          name: 'Advanced Spider Drone',
          description:
            'Your Spider Drone now has 6 HP, 8 MVMT, and can perform a 2d6 attack that deals 2 damage.',
          level: 3,
        },
        {
          id: 'technician-circuit-breaker',
          name: 'Circuit Breaker',
          description:
            '(1 Rig Point, Instant Action): Roll a Robotics contest against an adjacent synthetic creature\'s VIG. If you win or tie they take on the Frenzied status.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'technician-autonomous-arsenal',
          name: 'Autonomous Arsenal',
          description:
            'May deploy up to 3 constructs (turrets, drones, etc.) at a time.',
          level: 4,
        },
        {
          id: 'technician-right-tool-for-the-job',
          name: 'Right Tool for the Job',
          description:
            '(1 Rig Point, Instant Action): Use your technician expertise to create an improvised tool that grants you an advantage in a check or contest.',
          level: 4,
        },
      ],
      5: [
        {
          id: 'technician-advanced-defense-turret',
          name: 'Advanced Defense Turret',
          description:
            'Your ADT now performs a 2d4/2 damage attack, has 3 Shield charges, and 5 HP.',
          level: 5,
        },
        {
          id: 'technician-self-destruct-protocol',
          name: 'Self Destruct Protocol',
          description:
            '(1 Rig Point, Instant Action): You may trigger any of your active constructs to explode, dealing their remaining HP in damage to all adjacent creatures.',
          level: 5,
        },
      ],
    },
  },

  Wraith: {
    name: 'Wraith',
    signatureMechanic: {
      name: 'Cloaking Device',
      description:
        'The Wraith can be in one of two states: Visible or Cloaked. Becoming Cloaked requires the Wraith to use their Instant Action and either spend 2 Grit or spend 1 Grit and end their turn with cover between them and all enemies. Enemies cannot target the Wraith with attacks while they are cloaked (but area effects still apply). Attacking or taking a main action returns the Wraith to Visible.',
    },
    classResourceName: '',
    classResourceMax: 0,
    fixedStartingAbilities: [
      {
        id: 'wraith-activate-cloak',
        name: 'Activate Cloak',
        description:
          '(Instant Action): Either spend 2 Grit or spend 1 Grit and end your turn with cover between you and all enemies to become Cloaked.',
        level: 'starting',
      },
      {
        id: 'wraith-deadly-aim',
        name: 'Deadly Aim',
        description: 'Attacks while Cloaked deal +1 damage.',
        level: 'starting',
      },
      {
        id: 'wraith-light-step',
        name: 'Light Step',
        description: 'Can move through enemies while Cloaked.',
        level: 'starting',
      },
      {
        id: 'wraith-in-plain-sight',
        name: 'In Plain Sight',
        description:
          'May become Cloaked outside of combat to gain +1 die for Reflex, Sleight of Hand, and Stealth checks.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: { choose: 0, from: [] },
    levelAbilities: {
      2: [
        {
          id: 'wraith-small-arms-expertise',
          name: 'Small Arms Expertise',
          description:
            'Attacks from Hand Cannons, Machine Pistols, and Energy Blades that kill their target reactivate Cloaked.',
          level: 2,
        },
        {
          id: 'wraith-critical-blunder',
          name: 'Critical Blunder',
          description:
            '(1 Grit, Reaction): When an enemy misses you with an attack you may spend 1 Grit to become Cloaked.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'wraith-surprise-attack',
          name: 'Surprise Attack',
          description:
            'When attacking while Cloaked your target cannot negate or evade your attacks.',
          level: 3,
        },
        {
          id: 'wraith-medpack-integration',
          name: 'Medpack Integration',
          description:
            'When becoming Cloaked you may spend 1 Grit to regain 1d4 HP.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'wraith-embrace-the-shadow',
          name: 'Embrace the Shadow',
          description:
            'Attacks while Cloaked now deal +2 damage, and you have +1 MVMT while cloaked.',
          level: 4,
        },
        {
          id: 'wraith-prime-positioning-amplifier',
          name: 'Prime Positioning Amplifier',
          description:
            '(1 Grit, Main Action): Perform an attack from behind an adjacent target that deals 3x damage.',
          level: 4,
        },
      ],
      5: [
        {
          id: 'wraith-advanced-cloaking-device',
          name: 'Advanced Cloaking Device',
          description:
            'The first action you take that would remove Cloaked no longer removes it.',
          level: 5,
        },
        {
          id: 'wraith-been-here-all-along',
          name: 'Been Here All Along',
          description:
            '(1 Grit, Reaction): May spend 1 Grit to place yourself hidden within a scene you weren\'t previously established in.',
          level: 5,
        },
      ],
    },
  },

  Commander: {
    name: 'Commander',
    signatureMechanic: {
      name: 'Directives',
      description:
        'At the start of combat, the Commander enacts a Directive that lasts until they issue a new one (costs main action to change). Directives are passive effects that buff the Commander and their allies.',
    },
    classResourceName: '',
    classResourceMax: 0,
    fixedStartingAbilities: [
      {
        id: 'commander-strength-in-numbers',
        name: 'Strength in Numbers',
        description:
          'When you\'re adjacent to an ally (or allies), none of your shields can overload.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: {
      choose: 2,
      from: [
        {
          id: 'commander-group-dynamic',
          name: 'Group Dynamic',
          description:
            '(Directive): You and your allies may trade 1 Grit as an instant action.',
          level: 'starting',
        },
        {
          id: 'commander-inspiring-presence',
          name: 'Inspiring Presence',
          description:
            '(Directive): Once per turn you and your allies may each reroll 1 weapon die.',
          level: 'starting',
        },
        {
          id: 'commander-focus-fire',
          name: 'Focus Fire',
          description:
            '(Directive): When two allies attack the same target in the same round the second attack deals +1 damage.',
          level: 'starting',
        },
      ],
    },
    levelAbilities: {
      2: [
        {
          id: 'commander-constant-advocate',
          name: 'Constant Advocate',
          description:
            'Allies performing social checks within earshot of you may use your MND stat for their roll.',
          level: 2,
        },
        {
          id: 'commander-quick-thinking',
          name: 'Quick Thinking',
          description:
            '(1 Grit, Before Combat Starts): When you are surprised in combat you may instead surprise your enemies.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'commander-natural-leader',
          name: 'Natural Leader',
          description: 'When you change directives gain 1 Grit.',
          level: 3,
        },
        {
          id: 'commander-contagious-determination',
          name: 'Contagious Determination',
          description:
            '(Directive): You and your allies have your Grit cap increased by 1.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'commander-exhilarating-presence',
          name: 'Exhilarating Presence',
          description:
            'The Inspiring Presence Directive now also applies outside of combat, allowing you and your allies to reroll a single die on all checks and contests.',
          level: 4,
        },
        {
          id: 'commander-coordinated-strike',
          name: 'Coordinated Strike',
          description:
            '(1 Grit, Instant Action): When you attack this turn choose an ally within their weapon\'s range of your target. They may also perform an attack against that target.',
          level: 4,
        },
      ],
      5: [
        {
          id: 'commander-dual-stratagems',
          name: 'Dual Stratagems',
          description:
            'You may have 2 Directives active at the same time.',
          level: 5,
        },
        {
          id: 'commander-press-the-attack',
          name: 'Press the Attack',
          description:
            '(Directive): You and your allies gain +1 additional Grit from all sources.',
          level: 5,
        },
      ],
    },
  },

  Graviton: {
    name: 'Graviton',
    signatureMechanic: {
      name: 'Graviton Gauntlet',
      description:
        'The Graviton has been trained to operate a graviton gauntlet: a powerful bit of tech that can manipulate space-time fields and quantum mass. The capabilities of their gauntlet allow the Graviton to alter the physics and probabilities of their enemies and allies.',
    },
    classResourceName: '',
    classResourceMax: 0,
    fixedStartingAbilities: [
      {
        id: 'graviton-intense-training',
        name: 'Intense Training',
        description: 'Start with +1 VIG.',
        level: 'starting',
      },
      {
        id: 'graviton-targeted-state-manipulator',
        name: 'Targeted State Manipulator',
        description:
          '(1 Grit, Reaction): You or an ally within 6 tiles may reroll any single die.',
        level: 'starting',
      },
      {
        id: 'graviton-gravity-well',
        name: 'Gravity Well',
        description:
          '(1 Grit, Instant Action): Project a gravity well onto an unoccupied tile. Then choose either: any adjacent creatures are pushed away 1 tile OR any creatures within 3 tiles are pulled 1 tile toward it. If a creature is already adjacent to the well and is pulled it takes 1 damage.',
        level: 'starting',
      },
      {
        id: 'graviton-quantum-defense-field',
        name: 'Quantum Defense Field',
        description:
          '(1 Grit, Reaction): When attacked you may force the attacker to reroll 1 die.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: { choose: 0, from: [] },
    levelAbilities: {
      2: [
        {
          id: 'graviton-mass-projection-tuner',
          name: 'Mass Projection Tuner',
          description:
            'Your Gravity Well no longer affects allies, and if you spend an additional Grit it heals adjacent allies for 1d4 HP.',
          level: 2,
        },
        {
          id: 'graviton-space-time-compressor',
          name: 'Space-time Compressor',
          description:
            '(1 Grit, Instant Action): Grant yourself or an ally within 6 tiles +4 MVMT until the end of your next turn.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'graviton-improved-defense-field',
          name: 'Improved Defense Field',
          description:
            'Your Quantum Defense Field now forces the attacker to reroll up to 3 dice.',
          level: 3,
        },
        {
          id: 'graviton-graviton-beam',
          name: 'Graviton Beam',
          description:
            '(1 Grit, Instant Action): Push or pull an enemy up to 5 tiles, even through cover.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'graviton-uncertainty-principle',
          name: 'Uncertainty Principle',
          description:
            'Your Targeted State Manipulator now allows you or an ally to reroll all dice associated with a check, contest, ability, or weapon attack.',
          level: 4,
        },
        {
          id: 'graviton-graviton-bomb',
          name: 'Graviton Bomb',
          description:
            '(2 Grit, Main Action): Launch a small orb of immense mass at a target within 6 tiles. It overloads their shields and lifts them up into the air until the end of your next turn. While airborne they cannot move, take any actions, or benefit from cover.',
          level: 4,
        },
      ],
      5: [
        {
          id: 'graviton-personal-outcome-validator',
          name: 'Personal Outcome Validator',
          description:
            'Once per session you may grant yourself a full success on a check or contest without rolling any dice.',
          level: 5,
        },
        {
          id: 'graviton-aftermath-scrambler',
          name: 'Aftermath Scrambler',
          description:
            '(2 Grit, Reaction): At the end of an enemy\'s turn you may use your Quantum Defense Field to force them to retake their entire turn. You may choose a different target for them.',
          level: 5,
        },
      ],
    },
  },

  Nanobiotic: {
    name: 'Nanobiotic',
    signatureMechanic: {
      name: 'Nanobot Swarm',
      description:
        'The Nanobiotic controls a swarm of tiny nanobots that can be commanded to harm their foes and heal their allies. When applied to a creature, swarm tokens gain Saturation each turn which can be Consumed to generate powerful effects.',
    },
    classResourceName: 'Swarm Tokens',
    classResourceMax: 2,
    fixedStartingAbilities: [
      {
        id: 'nanobiotic-direct-the-swarm',
        name: 'Direct the Swarm',
        description:
          '(Instant Action, once per turn): Deploy tokens from your reserve OR relocate tokens already on the field. As part of this same action you may also Consume any of your tokens.',
        level: 'starting',
      },
      {
        id: 'nanobiotic-saturation',
        name: 'Saturation',
        description:
          'When a swarm token is applied to an enemy, it saps energy from them to gain 1 Saturation at the start of your turn (to a max of 3). If a token\'s host dies the token returns to your reserve and loses any accumulated Saturation.',
        level: 'starting',
      },
      {
        id: 'nanobiotic-consume',
        name: 'Consume',
        description:
          'Release a token\'s Saturation as a payload determined by its current host. The token then returns to your reserve. On an enemy: deal that much HP damage. On an ally: restore that much HP.',
        level: 'starting',
      },
      {
        id: 'nanobiotic-hypodermic-injectors',
        name: 'Hypodermic Injectors',
        description:
          'When you Consume a token you may forgo the damage or healing to apply Needled/Weakened to an enemy or Empowered/Accelerated to an ally. Status duration = token\'s Saturation.',
        level: 'starting',
      },
    ],
    chooseStartingAbilities: { choose: 0, from: [] },
    levelAbilities: {
      2: [
        {
          id: 'nanobiotic-catalyze',
          name: 'Catalyze',
          description:
            '(1 Grit, Reaction): Add 2 Saturation to one of your tokens immediately.',
          level: 2,
        },
        {
          id: 'nanobiotic-expanded-swarm',
          name: 'Expanded Swarm',
          description: 'You now have 3 swarm tokens in your reserve.',
          level: 2,
        },
      ],
      3: [
        {
          id: 'nanobiotic-scrambler-protocol',
          name: 'Scrambler Protocol',
          description:
            '(1 Grit, Instant Action): Recall an applied token in exchange for a guaranteed weapon hit on an enemy. The resulting hit deals +1 damage per Saturation of the recalled token.',
          level: 3,
        },
        {
          id: 'nanobiotic-dexterity-modifier',
          name: 'Dexterity Modifier',
          description:
            'Tokens on allies grant +1 MVMT and +1 EVA, on enemies -1 MVMT and -1 EVA.',
          level: 3,
        },
      ],
      4: [
        {
          id: 'nanobiotic-transfusion',
          name: 'Transfusion',
          description:
            '(Instant Action): Gain 1 Grit and drain your own HP to set a swarm token in your reserve to the same level of Saturation (min 1 HP). You may then apply that token to a creature and optionally Consume it immediately. You cannot set the token to > its max Saturation. You may down yourself when using this ability.',
          level: 4,
        },
        {
          id: 'nanobiotic-expanded-phials',
          name: 'Expanded Phials',
          description:
            'Increase the Saturation limit of your tokens to 5. Gain 1 Grit each time you Consume a token with at least 3 Saturation.',
          level: 4,
        },
      ],
      5: [
        {
          id: 'nanobiotic-cauterization',
          name: 'Cauterization',
          description:
            '(Reaction): Once per combat when an ally would be downed, you may consume all active tokens to stabilize them at 1 HP instead (must have at least 1 active token with at least 1 Saturation).',
          level: 5,
        },
        {
          id: 'nanobiotic-vitality-detectors',
          name: 'Vitality Detectors',
          description:
            'If an enemy with a swarm token dies, the token Consumes itself automatically. You can then apply the effect to an enemy adjacent to the one that died or yourself, or spend 1 Grit to apply it to any creature.',
          level: 5,
        },
      ],
    },
  },
};
