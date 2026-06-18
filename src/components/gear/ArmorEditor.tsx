import type { Jumpsuit, Helmet, JumpsuitQuality, HelmetQuality, Mod } from '../../types/character';

const JUMPSUIT_MOD_SLOTS: Record<JumpsuitQuality, number> = {
  Poor: 0,
  Standard: 1,
  Enhanced: 2,
  Prototype: 3,
};

const HELMET_MOD_SLOTS: Record<HelmetQuality, number> = {
  Standard: 1,
  Prototype: 2,
};

interface ArmorEditorProps {
  jumpsuit: Jumpsuit | null;
  helmet: Helmet | null;
  onJumpsuitChange: (j: Jumpsuit | null) => void;
  onHelmetChange: (h: Helmet | null) => void;
}

export function ArmorEditor({ jumpsuit, helmet, onJumpsuitChange, onHelmetChange }: ArmorEditorProps) {
  return (
    <div className="space-y-4">
      <JumpsuitSection jumpsuit={jumpsuit} onChange={onJumpsuitChange} />
      <div className="border-t border-crt-border" />
      <HelmetSection helmet={helmet} onChange={onHelmetChange} />
    </div>
  );
}

function JumpsuitSection({ jumpsuit, onChange }: { jumpsuit: Jumpsuit | null; onChange: (j: Jumpsuit | null) => void }) {
  if (!jumpsuit) {
    return (
      <button
        type="button"
        onClick={() => onChange({ name: '', quality: 'Standard', mods: [{ name: '', description: '' }], customEffect: '', evaBonus: 0 })}
        className="w-full py-2 border border-dashed border-crt-border text-crt-text-dim text-sm"
      >
        + Equip Jumpsuit
      </button>
    );
  }

  const maxMods = JUMPSUIT_MOD_SLOTS[jumpsuit.quality];

  const handleQualityChange = (quality: JumpsuitQuality) => {
    const newMax = JUMPSUIT_MOD_SLOTS[quality];
    const mods = jumpsuit.mods.slice(0, newMax);
    while (mods.length < newMax) mods.push({ name: '', description: '' });
    onChange({ ...jumpsuit, quality, mods });
  };

  const updateMod = (index: number, field: keyof Mod, value: string) => {
    const mods = [...jumpsuit.mods];
    mods[index] = { ...mods[index], [field]: value };
    onChange({ ...jumpsuit, mods });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-crt-amber uppercase">Jumpsuit</span>
        <button type="button" onClick={() => onChange(null)} className="text-[10px] text-crt-red-dim">
          Unequip
        </button>
      </div>
      <input
        type="text"
        value={jumpsuit.name}
        onChange={(e) => onChange({ ...jumpsuit, name: e.target.value })}
        placeholder="Jumpsuit name..."
        className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
      />
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Quality</label>
          <select
            value={jumpsuit.quality}
            onChange={(e) => handleQualityChange(e.target.value as JumpsuitQuality)}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm"
          >
            <option value="Poor">Poor (0 mods)</option>
            <option value="Standard">Standard (1 mod)</option>
            <option value="Enhanced">Enhanced (2 mods)</option>
            <option value="Prototype">Prototype (3 mods)</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">EVA Bonus</label>
          <input
            type="number"
            value={jumpsuit.evaBonus}
            onChange={(e) => onChange({ ...jumpsuit, evaBonus: parseInt(e.target.value) || 0 })}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm text-center text-crt-amber"
          />
        </div>
      </div>
      <textarea
        value={jumpsuit.customEffect}
        onChange={(e) => onChange({ ...jumpsuit, customEffect: e.target.value })}
        placeholder="Suit effect..."
        rows={2}
        className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-xs text-crt-text resize-none placeholder:text-crt-text-dim"
      />
      {maxMods > 0 && (
        <div>
          <span className="text-[10px] text-crt-text-dim uppercase">Mods ({jumpsuit.mods.length}/{maxMods})</span>
          {jumpsuit.mods.map((mod, i) => (
            <div key={i} className="flex gap-1 mt-1">
              <input
                type="text"
                value={mod.name}
                onChange={(e) => updateMod(i, 'name', e.target.value)}
                placeholder="Mod"
                className="w-1/3 bg-crt-bg border border-crt-border px-1 py-0.5 text-xs text-crt-text-bright placeholder:text-crt-text-dim"
              />
              <input
                type="text"
                value={mod.description}
                onChange={(e) => updateMod(i, 'description', e.target.value)}
                placeholder="Effect"
                className="flex-1 bg-crt-bg border border-crt-border px-1 py-0.5 text-xs text-crt-text placeholder:text-crt-text-dim"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HelmetSection({ helmet, onChange }: { helmet: Helmet | null; onChange: (h: Helmet | null) => void }) {
  if (!helmet) {
    return (
      <button
        type="button"
        onClick={() => onChange({ name: '', quality: 'Standard', mods: [{ name: '', description: '' }] })}
        className="w-full py-2 border border-dashed border-crt-border text-crt-text-dim text-sm"
      >
        + Equip Helmet
      </button>
    );
  }

  const maxMods = HELMET_MOD_SLOTS[helmet.quality];

  const handleQualityChange = (quality: HelmetQuality) => {
    const newMax = HELMET_MOD_SLOTS[quality];
    const mods = helmet.mods.slice(0, newMax);
    while (mods.length < newMax) mods.push({ name: '', description: '' });
    onChange({ ...helmet, quality, mods });
  };

  const updateMod = (index: number, field: keyof Mod, value: string) => {
    const mods = [...helmet.mods];
    mods[index] = { ...mods[index], [field]: value };
    onChange({ ...helmet, mods });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-crt-amber uppercase">Helmet</span>
        <button type="button" onClick={() => onChange(null)} className="text-[10px] text-crt-red-dim">
          Unequip
        </button>
      </div>
      <input
        type="text"
        value={helmet.name}
        onChange={(e) => onChange({ ...helmet, name: e.target.value })}
        placeholder="Helmet name..."
        className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
      />
      <div>
        <label className="text-[10px] text-crt-text-dim uppercase">Quality</label>
        <select
          value={helmet.quality}
          onChange={(e) => handleQualityChange(e.target.value as HelmetQuality)}
          className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm"
        >
          <option value="Standard">Standard (1 mod)</option>
          <option value="Prototype">Prototype (2 mods)</option>
        </select>
      </div>
      {maxMods > 0 && (
        <div>
          <span className="text-[10px] text-crt-text-dim uppercase">Mods ({helmet.mods.length}/{maxMods})</span>
          {helmet.mods.map((mod, i) => (
            <div key={i} className="flex gap-1 mt-1">
              <input
                type="text"
                value={mod.name}
                onChange={(e) => updateMod(i, 'name', e.target.value)}
                placeholder="Mod"
                className="w-1/3 bg-crt-bg border border-crt-border px-1 py-0.5 text-xs text-crt-text-bright placeholder:text-crt-text-dim"
              />
              <input
                type="text"
                value={mod.description}
                onChange={(e) => updateMod(i, 'description', e.target.value)}
                placeholder="Effect"
                className="flex-1 bg-crt-bg border border-crt-border px-1 py-0.5 text-xs text-crt-text placeholder:text-crt-text-dim"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
