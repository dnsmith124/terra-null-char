import { useState } from 'react';
import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { StatusEffectInstance } from '../../types/character';
import { STATUS_EFFECTS } from '../../data/statusEffects';
import { Modal } from '../shared/Modal';

export function StatusEffects({ character, update }: CharacterProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPositive, setCustomPositive] = useState(true);

  const toggle = (effect: StatusEffectInstance) => {
    const exists = character.activeStatusEffects.find((e) => e.id === effect.id);
    if (exists) {
      update('activeStatusEffects', character.activeStatusEffects.filter((e) => e.id !== effect.id));
    } else {
      update('activeStatusEffects', [...character.activeStatusEffects, effect]);
    }
  };

  const addCustom = () => {
    if (!customName.trim()) return;
    const effect: StatusEffectInstance = {
      id: `custom-${crypto.randomUUID()}`,
      name: customName.trim(),
      isCustom: true,
      isPositive: customPositive,
    };
    update('activeStatusEffects', [...character.activeStatusEffects, effect]);
    setCustomName('');
  };

  const activeIds = new Set(character.activeStatusEffects.map((e) => e.id));

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-crt-text-dim uppercase tracking-wider">Active Effects</span>
          <button
            type="button"
            onClick={() => setShowPicker(true)}
            className="text-[10px] text-crt-amber-dim active:text-crt-amber"
          >
            + Toggle
          </button>
        </div>
        <div className="flex flex-wrap gap-1 min-h-[24px]">
          {character.activeStatusEffects.length === 0 && (
            <span className="text-xs text-crt-text-dim">None</span>
          )}
          {character.activeStatusEffects.map((effect) => (
            <button
              key={effect.id}
              type="button"
              onClick={() => toggle(effect)}
              className={`px-2 py-0.5 text-xs rounded-sm border ${
                effect.isPositive
                  ? 'border-crt-green-dim text-crt-green bg-crt-green/10'
                  : 'border-crt-red-dim text-crt-red bg-crt-red/10'
              }`}
            >
              {effect.name} &times;
            </button>
          ))}
        </div>
      </div>

      <Modal open={showPicker} onClose={() => setShowPicker(false)} title="Status Effects">
        <div className="space-y-3">
          <div>
            <h3 className="text-xs text-crt-green uppercase tracking-wider mb-2">Positive</h3>
            <div className="flex flex-wrap gap-1">
              {STATUS_EFFECTS.filter((e) => e.isPositive).map((def) => {
                const id = `predefined-${def.name}`;
                const isActive = activeIds.has(id);
                const instance: StatusEffectInstance = { id, name: def.name, isCustom: false, isPositive: true };
                return (
                  <button
                    key={def.name}
                    type="button"
                    onClick={() => toggle(instance)}
                    className={`px-2 py-1 text-xs rounded-sm border ${
                      isActive
                        ? 'border-crt-green text-crt-green bg-crt-green/20'
                        : 'border-crt-border text-crt-text-dim'
                    }`}
                    title={def.description}
                  >
                    {def.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-xs text-crt-red uppercase tracking-wider mb-2">Negative</h3>
            <div className="flex flex-wrap gap-1">
              {STATUS_EFFECTS.filter((e) => !e.isPositive).map((def) => {
                const id = `predefined-${def.name}`;
                const isActive = activeIds.has(id);
                const instance: StatusEffectInstance = { id, name: def.name, isCustom: false, isPositive: false };
                return (
                  <button
                    key={def.name}
                    type="button"
                    onClick={() => toggle(instance)}
                    className={`px-2 py-1 text-xs rounded-sm border ${
                      isActive
                        ? 'border-crt-red text-crt-red bg-crt-red/20'
                        : 'border-crt-border text-crt-text-dim'
                    }`}
                    title={`${def.description}${def.shakeAttribute ? ` (Shake: ${def.shakeAttribute})` : ''}`}
                  >
                    {def.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-crt-border pt-3">
            <h3 className="text-xs text-crt-amber uppercase tracking-wider mb-2">Custom Effect</h3>
            <div className="flex gap-1">
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Effect name..."
                className="flex-1 bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
                onKeyDown={(e) => e.key === 'Enter' && addCustom()}
              />
              <select
                value={customPositive ? 'positive' : 'negative'}
                onChange={(e) => setCustomPositive(e.target.value === 'positive')}
                className="bg-crt-bg border border-crt-border px-1 py-1 text-xs"
              >
                <option value="positive">+</option>
                <option value="negative">-</option>
              </select>
              <button
                type="button"
                onClick={addCustom}
                className="px-2 py-1 text-xs text-crt-amber border border-crt-amber active:bg-crt-panel-light"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
