import type { ShieldGenerator } from '../../types/character';

interface ShieldGenEditorProps {
  shieldGenerator: ShieldGenerator | null;
  onChange: (sg: ShieldGenerator | null) => void;
}

export function ShieldGenEditor({ shieldGenerator, onChange }: ShieldGenEditorProps) {
  if (!shieldGenerator) {
    return (
      <button
        type="button"
        onClick={() => onChange({ name: '', maxCharges: 2, bonusEffect: '' })}
        className="w-full py-2 border border-dashed border-crt-border text-crt-text-dim text-base"
      >
        + Equip Shield Generator
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={shieldGenerator.name}
          onChange={(e) => onChange({ ...shieldGenerator, name: e.target.value })}
          placeholder="Generator name..."
          className="flex-1 bg-crt-bg border border-crt-border px-2 py-1 text-base text-crt-text-bright placeholder:text-crt-text-dim"
        />
        <button
          type="button"
          onClick={() => onChange(null)}
          className="px-2 text-crt-red-dim text-sm border border-crt-border"
        >
          Unequip
        </button>
      </div>
      <div className="flex gap-3 items-center">
        <label className="text-xs text-crt-text-dim uppercase">Max Charges:</label>
        <input
          type="number"
          value={shieldGenerator.maxCharges}
          onChange={(e) => onChange({ ...shieldGenerator, maxCharges: Math.max(0, parseInt(e.target.value) || 0) })}
          className="w-14 bg-crt-bg border border-crt-border px-2 py-1 text-base text-center text-crt-amber"
        />
      </div>
      <textarea
        value={shieldGenerator.bonusEffect}
        onChange={(e) => onChange({ ...shieldGenerator, bonusEffect: e.target.value })}
        placeholder="Bonus effect..."
        rows={2}
        className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text resize-none placeholder:text-crt-text-dim"
      />
    </div>
  );
}
