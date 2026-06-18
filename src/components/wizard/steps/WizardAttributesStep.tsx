import { rollDie } from '../../../utils/dice';
import { computeStandardAttributes, computeRandomAttributes } from '../../../utils/attributes';
import type { AttributeKey } from '../../../data/skills';
import type { WizardDraft } from '../../../types/wizard';

const ATTRS: { key: AttributeKey; label: string }[] = [
  { key: 'str', label: 'STR' },
  { key: 'agl', label: 'AGL' },
  { key: 'mnd', label: 'MND' },
  { key: 'vig', label: 'VIG' },
];

interface Props {
  draft: WizardDraft;
  onUpdate: <K extends keyof WizardDraft>(key: K, value: WizardDraft[K]) => void;
}

export function WizardAttributesStep({ draft, onUpdate }: Props) {
  const method = draft.attributeMethod;

  const setMethod = (m: 'standard' | 'random') => {
    onUpdate('attributeMethod', m);
    onUpdate('standardHighAttr', null);
    onUpdate('standardBumpAttr', null);
    onUpdate('randomRolls', null);
    onUpdate('attributes', { str: 1, agl: 1, mnd: 1, vig: 1 });
  };

  const setHigh = (attr: AttributeKey) => {
    onUpdate('standardHighAttr', attr);
    onUpdate('attributes', computeStandardAttributes(attr, draft.standardBumpAttr));
  };

  const setBump = (attr: AttributeKey) => {
    onUpdate('standardBumpAttr', attr);
    onUpdate('attributes', computeStandardAttributes(draft.standardHighAttr, attr));
  };

  const doRoll = () => {
    const rolls: [number, number] = [rollDie(4), rollDie(4)];
    onUpdate('randomRolls', rolls);
    onUpdate('attributes', computeRandomAttributes(rolls));
  };

  const attrs = draft.attributes;

  return (
    <div className="space-y-4">
      <p className="text-xs text-crt-text-dim uppercase tracking-wider">Determine your attributes</p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMethod('standard')}
          className={`flex-1 py-2 text-sm border ${
            method === 'standard' ? 'border-crt-amber text-crt-amber' : 'border-crt-border text-crt-text-dim'
          }`}
        >
          Standard Spread
        </button>
        <button
          type="button"
          onClick={() => setMethod('random')}
          className={`flex-1 py-2 text-sm border ${
            method === 'random' ? 'border-crt-amber text-crt-amber' : 'border-crt-border text-crt-text-dim'
          }`}
        >
          Random Roll
        </button>
      </div>

      {method === 'standard' && (
        <div className="space-y-3">
          <div>
            <p className="text-xs text-crt-text-dim mb-1">Assign the 2 (all others start at 1):</p>
            <div className="flex gap-2">
              {ATTRS.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setHigh(a.key)}
                  className={`flex-1 py-1.5 text-sm border ${
                    draft.standardHighAttr === a.key
                      ? 'border-crt-amber text-crt-amber'
                      : 'border-crt-border text-crt-text-dim'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-crt-text-dim mb-1">Choose one attribute to increase by 1:</p>
            <div className="flex gap-2">
              {ATTRS.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setBump(a.key)}
                  className={`flex-1 py-1.5 text-sm border ${
                    draft.standardBumpAttr === a.key
                      ? 'border-crt-amber text-crt-amber'
                      : 'border-crt-border text-crt-text-dim'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {method === 'random' && (
        <div className="space-y-3">
          <p className="text-xs text-crt-text-dim">All attributes start at 1. Roll 2d4 — each result adds +1 to the corresponding attribute.</p>
          <button
            type="button"
            onClick={doRoll}
            className="w-full py-2 text-sm border border-crt-amber text-crt-amber active:bg-crt-panel-light"
          >
            {draft.randomRolls ? 'Re-Roll' : 'Roll 2d4'}
          </button>
          {draft.randomRolls && (
            <p className="text-xs text-crt-text-dim text-center">
              Rolled: {draft.randomRolls[0]} ({ATTRS[draft.randomRolls[0] - 1].label}), {draft.randomRolls[1]} ({ATTRS[draft.randomRolls[1] - 1].label})
            </p>
          )}
        </div>
      )}

      {method && (
        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-crt-border">
          {ATTRS.map((a) => (
            <div key={a.key} className="text-center">
              <span className="text-xs text-crt-text-dim uppercase block">{a.label}</span>
              <span className="text-lg text-crt-amber-bright">{attrs[a.key]}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
