import type { Character } from '../../types/character';
import { getMaxHp, getMvmt, getInitiative, getGritCap, getEvaDie, getEvaStat, getMaxShieldCharges } from '../../utils/derivedStats';

interface DerivedStatsProps {
  character: Character;
}

export function DerivedStats({ character }: DerivedStatsProps) {
  const stats = [
    { label: 'HP', value: getMaxHp(character) },
    { label: 'MVMT', value: getMvmt(character) },
    { label: 'INIT', value: getInitiative(character) },
    { label: 'GRIT CAP', value: getGritCap(character) },
    { label: 'EVA', value: `${getEvaStat(character)}d${getEvaDie(character)}` },
    { label: 'SHIELD', value: getMaxShieldCharges(character) },
  ];

  return (
    <div className="grid grid-cols-6 gap-1">
      {stats.map(({ label, value }) => (
        <div key={label} className="text-center">
          <div className="text-[11px] text-crt-text-dim uppercase tracking-wider">{label}</div>
          <div className="text-base text-crt-amber crt-glow">{value}</div>
        </div>
      ))}
    </div>
  );
}
