import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { Character } from '../../types/character';

type AttrKey = keyof Character['attributes'];

const ATTRS: { key: AttrKey; label: string }[] = [
  { key: 'str', label: 'STR' },
  { key: 'agl', label: 'AGL' },
  { key: 'mnd', label: 'MND' },
  { key: 'vig', label: 'VIG' },
];

export function AttributeBlock({ character, update }: CharacterProps) {
  const setAttr = (key: AttrKey, value: number) => {
    const clamped = Math.max(0, Math.min(10, value));
    update('attributes', { ...character.attributes, [key]: clamped });
  };

  return (
    <div className="grid grid-cols-4 gap-2">
      {ATTRS.map(({ key, label }) => (
        <div key={key} className="text-center">
          <div className="text-[10px] text-crt-text-dim uppercase tracking-wider mb-1">{label}</div>
          <div className="flex items-center justify-center gap-0.5">
            <button
              type="button"
              onClick={() => setAttr(key, character.attributes[key] - 1)}
              className="w-6 h-8 text-xs text-crt-text-dim border border-crt-border active:bg-crt-panel-light"
            >
              -
            </button>
            <div className="w-10 h-8 flex items-center justify-center border border-crt-border bg-crt-bg text-crt-amber-bright text-lg crt-glow">
              {character.attributes[key]}
            </div>
            <button
              type="button"
              onClick={() => setAttr(key, character.attributes[key] + 1)}
              className="w-6 h-8 text-xs text-crt-text-dim border border-crt-border active:bg-crt-panel-light"
            >
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
