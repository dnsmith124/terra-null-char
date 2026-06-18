import { useState } from 'react';
import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { DamageModifier, DamageType, DamageScope, ModifierEffect } from '../../types/character';
import { SPECIES } from '../../data/species';
import { Modal } from '../shared/Modal';

export function Resistances({ character, update }: CharacterProps) {
  const [showAdd, setShowAdd] = useState(false);

  const speciesAuto = SPECIES[character.species].autoResistances;
  const allModifiers = [...speciesAuto, ...character.resistances];

  const removeManual = (id: string) => {
    update('resistances', character.resistances.filter((r) => r.id !== id));
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-crt-text-dim uppercase tracking-wider">Resistances / Weaknesses</span>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="text-[10px] text-crt-amber-dim active:text-crt-amber"
          >
            + Add
          </button>
        </div>
        {allModifiers.length === 0 && <span className="text-xs text-crt-text-dim">None</span>}
        <div className="space-y-0.5">
          {allModifiers.map((mod) => {
            const isAuto = speciesAuto.some((a) => a.id === mod.id);
            const isRes = mod.effect === 'resistance';
            return (
              <div key={mod.id} className="flex items-center gap-2 text-xs">
                <span className={isRes ? 'text-crt-green' : 'text-crt-red'}>
                  {isRes ? 'RES' : 'WEAK'}
                </span>
                <span className="text-crt-text">{mod.damageType}</span>
                {mod.scope && <span className="text-crt-text-dim">({mod.scope})</span>}
                {isAuto ? (
                  <span className="text-[10px] text-crt-text-dim ml-auto">[Species]</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => removeManual(mod.id)}
                    className="text-crt-red-dim ml-auto text-xs"
                  >
                    &times;
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Resistance/Weakness">
        <AddModifierForm
          onAdd={(mod) => {
            update('resistances', [...character.resistances, mod]);
            setShowAdd(false);
          }}
        />
      </Modal>
    </>
  );
}

function AddModifierForm({ onAdd }: { onAdd: (mod: DamageModifier) => void }) {
  const [damageType, setDamageType] = useState<DamageType>('Kinetic');
  const [scope, setScope] = useState<DamageScope | 'none'>('HP');
  const [effect, setEffect] = useState<ModifierEffect>('resistance');

  const submit = () => {
    onAdd({
      id: crypto.randomUUID(),
      damageType,
      scope: damageType === 'Melee' ? null : (scope === 'none' ? null : scope),
      effect,
    });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="text-[10px] text-crt-text-dim uppercase">Effect</label>
        <div className="flex gap-2 mt-1">
          {(['resistance', 'weakness'] as const).map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setEffect(e)}
              className={`flex-1 py-1.5 text-xs border rounded-sm ${
                effect === e
                  ? e === 'resistance'
                    ? 'border-crt-green text-crt-green bg-crt-green/10'
                    : 'border-crt-red text-crt-red bg-crt-red/10'
                  : 'border-crt-border text-crt-text-dim'
              }`}
            >
              {e === 'resistance' ? 'Resistance' : 'Weakness'}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="text-[10px] text-crt-text-dim uppercase">Damage Type</label>
        <select
          value={damageType}
          onChange={(e) => setDamageType(e.target.value as DamageType)}
          className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm mt-1"
        >
          <option value="Kinetic">Kinetic</option>
          <option value="Energy">Energy</option>
          <option value="Melee">Melee</option>
        </select>
      </div>
      {damageType !== 'Melee' && (
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Scope</label>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as DamageScope | 'none')}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm mt-1"
          >
            <option value="HP">HP</option>
            <option value="Shield">Shield</option>
            <option value="Both">Both</option>
          </select>
        </div>
      )}
      <button
        type="button"
        onClick={submit}
        className="w-full py-2 text-xs text-crt-amber border border-crt-amber active:bg-crt-panel-light"
      >
        Add
      </button>
    </div>
  );
}
