import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { PipTracker } from '../shared/PipTracker';
import { getMaxHp, getGritCap, getMaxShieldCharges } from '../../utils/derivedStats';

export function CombatTrackers({ character, update }: CharacterProps) {
  const maxHp = getMaxHp(character);
  const maxShield = getMaxShieldCharges(character);
  const gritCap = getGritCap(character);

  return (
    <div className="space-y-2">
      <PipTracker
        label="HP"
        current={character.currentHp}
        max={maxHp}
        onChange={(v) => update('currentHp', v)}
        color="red"
      />
      {maxShield > 0 && (
        <PipTracker
          label="SHIELD"
          current={character.currentShieldCharges}
          max={maxShield}
          onChange={(v) => update('currentShieldCharges', v)}
          color="amber"
        />
      )}
      <PipTracker
        label="GRIT"
        current={character.currentGrit}
        max={gritCap}
        onChange={(v) => update('currentGrit', v)}
        color="green"
      />
    </div>
  );
}
