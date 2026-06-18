import { useState } from 'react';
import type { TraitInstance } from '../../../types/character';
import { TraitPickerModal } from '../../abilities/TraitPickerModal';
import type { TraitDef } from '../../../data/traits';
import { traitDefToInstance } from '../../../utils/traits';

interface Props {
  name: string;
  traits: TraitInstance[];
  onNameChange: (name: string) => void;
  onTraitsChange: (traits: TraitInstance[]) => void;
}

export function WizardTraitsStep({ name, traits, onNameChange, onTraitsChange }: Props) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerCategories, setPickerCategories] = useState<('Positive' | 'Negative')[] | undefined>(undefined);
  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);

  const positiveTrait = traits.find((t) => t.category === 'Positive');
  const negativeTrait = traits.find((t) => t.category === 'Negative');

  const openPicker = (category: 'Positive' | 'Negative') => {
    setPickerCategories([category]);
    const idx = traits.findIndex((t) => t.category === category);
    setReplaceIndex(idx >= 0 ? idx : null);
    setPickerOpen(true);
  };

  const handleSelect = (def: TraitDef) => {
    const instance = traitDefToInstance(def);

    if (replaceIndex !== null && replaceIndex >= 0) {
      const next = [...traits];
      next[replaceIndex] = instance;
      onTraitsChange(next);
    } else {
      onTraitsChange([...traits, instance]);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs text-crt-text-dim uppercase block mb-1">Character Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Enter name..."
          className="w-full bg-transparent border-b-2 border-crt-amber px-1 py-1 text-xl text-crt-amber-bright crt-glow uppercase tracking-wider placeholder:text-crt-amber-dim focus:outline-none"
        />
      </div>

      <div>
        <p className="text-xs text-crt-text-dim uppercase tracking-wider mb-2">
          Choose one positive and one negative trait
        </p>

        <div className="space-y-2">
          <div className="border border-crt-border p-2">
            <span className="text-[10px] uppercase text-crt-green">Positive Trait</span>
            {positiveTrait ? (
              <div className="mt-1">
                <span className="text-sm text-crt-amber-bright font-bold">{positiveTrait.name}</span>
                <p className="text-xs text-crt-text-dim">{positiveTrait.description}</p>
                <button
                  type="button"
                  onClick={() => openPicker('Positive')}
                  className="text-xs text-crt-text-dim underline mt-1"
                >
                  Change
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openPicker('Positive')}
                className="mt-1 w-full py-1.5 text-sm text-crt-green border border-dashed border-crt-border active:bg-crt-panel-light"
              >
                + Select Positive Trait
              </button>
            )}
          </div>

          <div className="border border-crt-border p-2">
            <span className="text-[10px] uppercase text-crt-red">Negative Trait</span>
            {negativeTrait ? (
              <div className="mt-1">
                <span className="text-sm text-crt-amber-bright font-bold">{negativeTrait.name}</span>
                <p className="text-xs text-crt-text-dim">{negativeTrait.description}</p>
                <button
                  type="button"
                  onClick={() => openPicker('Negative')}
                  className="text-xs text-crt-text-dim underline mt-1"
                >
                  Change
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openPicker('Negative')}
                className="mt-1 w-full py-1.5 text-sm text-crt-red border border-dashed border-crt-border active:bg-crt-panel-light"
              >
                + Select Negative Trait
              </button>
            )}
          </div>
        </div>
      </div>

      <TraitPickerModal
        open={pickerOpen}
        onClose={() => { setPickerOpen(false); setReplaceIndex(null); }}
        onSelect={handleSelect}
        excludeNames={
          replaceIndex !== null && replaceIndex >= 0
            ? traits.filter((_, i) => i !== replaceIndex).map((t) => t.name)
            : traits.map((t) => t.name)
        }
        filterCategories={pickerCategories}
      />
    </div>
  );
}
