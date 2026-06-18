import type { CharacterClass } from '../../../types/character';
import { CLASS_LIST } from '../../../data/classes';

const CLASS_INFO: Record<CharacterClass, { tagline: string; description: string }> = {
  Operative: {
    tagline: 'Precision over power.',
    description: 'You capitalize on enemy mistakes, marking targets as Exploited and punishing them with enhanced attacks. Reactive, opportunistic, versatile.',
  },
  Vanguard: {
    tagline: 'First one in, last one standing.',
    description: 'You control the battlefield through proximity, applying Pressure tokens that punish enemies for ignoring you. Aggressive, protective, impossible to ignore.',
  },
  Technician: {
    tagline: "It's not a bug, it's a feature.",
    description: 'You deploy drones, turrets, and portable cover using Rig Points. Your technical expertise extends beyond combat. Inventive, resourceful, always prepared.',
  },
  Wraith: {
    tagline: 'Now you see me…',
    description: 'You shift between Visible and Cloaked, spending Grit to disappear and dealing bonus damage from the shadows. Elusive, deadly, unpredictable.',
  },
  Commander: {
    tagline: 'Abide by the protocol and victory is certain.',
    description: 'You issue Directives that passively enhance your squad, redistributing resources and turning coordination into advantage. Strategic, supportive, force-multiplying.',
  },
  Graviton: {
    tagline: 'Fundamental forces weaponized.',
    description: 'You wield a graviton gauntlet to warp space-time, rerolling dice, projecting gravity wells, and bending probability. Disruptive, cerebral, fate-bending.',
  },
  Nanobiotic: {
    tagline: "Give them time, they'll grow on you.",
    description: 'You command nanobot swarms that build Saturation over time, then Consume them to deal damage, heal, or apply status effects. Adaptive, patient, tempo-controlling.',
  },
};

interface Props {
  selected: CharacterClass | null;
  onSelect: (cls: CharacterClass) => void;
}

export function WizardClassStep({ selected, onSelect }: Props) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-crt-text-dim uppercase tracking-wider">Choose your class</p>
      {CLASS_LIST.map((cls) => {
        const info = CLASS_INFO[cls];
        const active = cls === selected;
        return (
          <button
            key={cls}
            type="button"
            onClick={() => onSelect(cls)}
            className={`w-full text-left px-3 py-2 border transition-colors ${
              active ? 'border-crt-amber bg-crt-panel-light' : 'border-crt-border active:bg-crt-panel-light'
            }`}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-crt-amber-bright font-bold">{cls}</span>
              <span className="text-xs text-crt-text-dim italic">{info.tagline}</span>
            </div>
            <p className="text-xs text-crt-text-dim mt-1">{info.description}</p>
          </button>
        );
      })}
    </div>
  );
}
