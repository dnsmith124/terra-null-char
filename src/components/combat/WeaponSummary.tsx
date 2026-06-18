import type { Character } from '../../types/character';

interface WeaponSummaryProps {
  character: Character;
}

export function WeaponSummary({ character }: WeaponSummaryProps) {
  const weapon = character.equipment.weapon;
  if (!weapon) {
    return <span className="text-xs text-crt-text-dim">No weapon equipped</span>;
  }

  const isMelee = weapon.damageType === 'Melee';

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-sm text-crt-amber-bright crt-glow">{weapon.name || weapon.model}</span>
        <span className="text-[10px] text-crt-text-dim">{weapon.damageType}</span>
      </div>
      <div className="flex gap-3 text-xs text-crt-text">
        <span>{weapon.diceCount}d{weapon.diceTier}</span>
        <span>R{weapon.range}</span>
        <span>Hit: {isMelee ? '2+' : weapon.diceTier}</span>
      </div>
      {weapon.mods.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {weapon.mods.filter((m) => m.name).map((mod, i) => (
            <span key={i} className="text-[10px] text-crt-amber-dim border border-crt-border px-1 py-0.5">
              {mod.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
