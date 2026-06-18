import { Modal } from '../shared/Modal';
import { TRAITS, TRAIT_CATEGORIES, type TraitDef } from '../../data/traits';
import type { TraitCategory } from '../../types/character';

const CATEGORY_COLORS: Record<TraitCategory, string> = {
  Positive: 'text-crt-green border-crt-green',
  Negative: 'text-crt-red border-crt-red',
  Neutral: 'text-crt-amber border-crt-amber',
};

interface TraitPickerModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (trait: TraitDef) => void;
  excludeNames: string[];
  filterCategories?: TraitCategory[];
}

export function TraitPickerModal({ open, onClose, onSelect, excludeNames, filterCategories }: TraitPickerModalProps) {
  const categories = filterCategories ?? TRAIT_CATEGORIES;
  const singleCategory = categories.length === 1 ? categories[0] : undefined;

  return (
    <Modal open={open} onClose={onClose} title={singleCategory ? `Select ${singleCategory} Trait` : 'Select Trait'}>
      <div className="space-y-4 max-h-[60vh] overflow-y-auto">
        {categories.map((cat) => {
          const traits = TRAITS.filter((t) => t.category === cat);
          return (
            <div key={cat}>
              {!singleCategory && (
                <h3 className={`text-xs uppercase tracking-wider mb-2 ${CATEGORY_COLORS[cat].split(' ')[0]}`}>
                  {cat}
                </h3>
              )}
              <div className="space-y-1">
                {traits.map((t) => {
                  const taken = excludeNames.includes(t.name);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={taken}
                      onClick={() => { onSelect(t); onClose(); }}
                      className={`w-full text-left px-2 py-1.5 border ${
                        taken
                          ? 'border-crt-border text-crt-text-dim opacity-50'
                          : `border-crt-border active:bg-crt-panel-light ${CATEGORY_COLORS[t.category].split(' ')[0]}`
                      }`}
                    >
                      <span className="text-sm font-bold">{t.name}</span>
                      {taken && <span className="text-xs ml-2">(selected)</span>}
                      <p className="text-xs text-crt-text-dim mt-0.5">{t.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
