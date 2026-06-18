import { useState } from 'react';
import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { TraitCategory } from '../../types/character';
import { CrtPanel } from '../shared/CrtPanel';
import { TraitPickerModal } from './TraitPickerModal';
import { TRAIT_BONUS_DICE, ADJACENT_CATEGORIES, type TraitDef } from '../../data/traits';
import { traitDefToInstance } from '../../utils/traits';

const CATEGORY_BADGE: Record<TraitCategory, { bg: string; text: string }> = {
  Positive: { bg: 'bg-crt-green/20', text: 'text-crt-green' },
  Negative: { bg: 'bg-crt-red/20', text: 'text-crt-red' },
  Neutral: { bg: 'bg-crt-amber/20', text: 'text-crt-amber' },
};

export function TraitsPanel({ character, update }: CharacterProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [swapIndex, setSwapIndex] = useState<number | null>(null);
  const [pickerCategories, setPickerCategories] = useState<TraitCategory[] | undefined>(undefined);

  const traits = character.traits;

  const setLevel = (idx: number, level: number) => {
    if (level < 0) return;
    if (level > 5) return;

    if (level === 0) {
      const trait = traits[idx];
      setSwapIndex(idx);
      setPickerCategories(ADJACENT_CATEGORIES[trait.category]);
      setPickerOpen(true);
      return;
    }

    const next = [...traits];
    next[idx] = { ...next[idx], level };
    update('traits', next);
  };

  const addTrait = (def: TraitDef) => {
    const instance = traitDefToInstance(def);

    if (swapIndex !== null) {
      const next = [...traits];
      next[swapIndex] = instance;
      update('traits', next);
      setSwapIndex(null);
    } else {
      update('traits', [...traits, instance]);
    }
    setPickerCategories(undefined);
  };

  const removeTrait = (idx: number) => {
    update('traits', traits.filter((_, i) => i !== idx));
  };

  const openAdd = () => {
    setSwapIndex(null);
    setPickerCategories(undefined);
    setPickerOpen(true);
  };

  const excludeNames =
    swapIndex !== null
      ? traits.filter((_, i) => i !== swapIndex).map((t) => t.name)
      : traits.map((t) => t.name);

  return (
    <>
      <CrtPanel title="Traits">
        {traits.length === 0 && (
          <p className="text-xs text-crt-text-dim italic">No traits selected.</p>
        )}
        <div className="space-y-3">
          {traits.map((trait, idx) => {
            const badge = CATEGORY_BADGE[trait.category];
            const bonusDice = TRAIT_BONUS_DICE[trait.level] ?? 0;

            return (
              <div key={trait.id} className="border border-crt-border p-2">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-crt-amber-bright font-bold flex-1 truncate">
                    {trait.name}
                  </span>
                  <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded ${badge.bg} ${badge.text}`}>
                    {trait.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeTrait(idx)}
                    className="text-crt-text-dim active:text-crt-red text-sm leading-none"
                  >
                    &times;
                  </button>
                </div>

                <p className="text-xs text-crt-text-dim mb-2">{trait.description}</p>

                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setLevel(idx, i < trait.level ? i : i + 1)}
                        className={`w-5 h-5 rounded-sm transition-colors ${
                          i < trait.level ? 'bg-crt-amber' : 'bg-crt-border'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-crt-text-dim">
                    +{bonusDice} {bonusDice === 1 ? 'die' : 'dice'}
                  </span>
                  {trait.level === 5 && (
                    <span className="text-[10px] uppercase px-1.5 py-0.5 bg-crt-red/20 text-crt-red rounded">
                      Compulsion
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="mt-2 w-full py-1.5 text-sm text-crt-amber border border-dashed border-crt-border active:bg-crt-panel-light"
        >
          + Add Trait
        </button>
      </CrtPanel>

      <TraitPickerModal
        open={pickerOpen}
        onClose={() => { setPickerOpen(false); setSwapIndex(null); setPickerCategories(undefined); }}
        onSelect={addTrait}
        excludeNames={excludeNames}
        filterCategories={pickerCategories}
      />
    </>
  );
}
