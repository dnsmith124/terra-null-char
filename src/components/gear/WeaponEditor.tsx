import type { Weapon, WeaponModel, DamageType, Mod } from '../../types/character';
import { WEAPON_MODELS, getWeaponModelDef } from '../../data/weapons';

interface WeaponEditorProps {
  weapon: Weapon | null;
  onChange: (weapon: Weapon | null) => void;
}

function emptyWeapon(): Weapon {
  const def = WEAPON_MODELS[0];
  return {
    name: '',
    model: def.model,
    damageType: def.defaultDamageType,
    diceCount: def.diceCount,
    diceTier: def.diceTier,
    range: def.range,
    mods: [],
  };
}

export function WeaponEditor({ weapon, onChange }: WeaponEditorProps) {
  if (!weapon) {
    return (
      <button
        type="button"
        onClick={() => onChange(emptyWeapon())}
        className="w-full py-2 border border-dashed border-crt-border text-crt-text-dim text-sm active:bg-crt-panel-light"
      >
        + Equip Weapon
      </button>
    );
  }

  const handleModelChange = (model: WeaponModel) => {
    const def = getWeaponModelDef(model);
    if (!def) return;
    onChange({
      ...weapon,
      model,
      diceCount: def.diceCount,
      diceTier: def.diceTier,
      range: def.range,
      damageType: def.defaultDamageType,
    });
  };

  const updateMod = (index: number, field: keyof Mod, value: string) => {
    const mods = [...weapon.mods];
    mods[index] = { ...mods[index], [field]: value };
    onChange({ ...weapon, mods });
  };

  const addMod = () => {
    onChange({ ...weapon, mods: [...weapon.mods, { name: '', description: '' }] });
  };

  const removeMod = (index: number) => {
    onChange({ ...weapon, mods: weapon.mods.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={weapon.name}
          onChange={(e) => onChange({ ...weapon, name: e.target.value })}
          placeholder="Weapon name..."
          className="flex-1 bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
        />
        <button
          type="button"
          onClick={() => onChange(null)}
          className="px-2 text-crt-red-dim text-xs border border-crt-border active:bg-crt-panel-light"
        >
          Unequip
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Model</label>
          <select
            value={weapon.model}
            onChange={(e) => handleModelChange(e.target.value as WeaponModel)}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm"
          >
            {WEAPON_MODELS.map((w) => (
              <option key={w.model} value={w.model}>{w.model}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Damage Type</label>
          <select
            value={weapon.damageType}
            onChange={(e) => onChange({ ...weapon, damageType: e.target.value as DamageType })}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-sm"
          >
            <option value="Kinetic">Kinetic</option>
            <option value="Energy">Energy</option>
            <option value="Melee">Melee</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Dice</label>
          <div className="bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-amber text-center">
            {weapon.diceCount}d{weapon.diceTier}
          </div>
        </div>
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Range</label>
          <div className="bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-amber text-center">
            {weapon.range}
          </div>
        </div>
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Hit On</label>
          <div className="bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-amber text-center">
            {weapon.damageType === 'Melee' ? '2+' : weapon.diceTier}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-crt-text-dim uppercase">Mods</span>
          <button type="button" onClick={addMod} className="text-[10px] text-crt-amber-dim active:text-crt-amber">
            + Add Mod
          </button>
        </div>
        {weapon.mods.map((mod, i) => (
          <div key={i} className="flex gap-1 mb-1">
            <input
              type="text"
              value={mod.name}
              onChange={(e) => updateMod(i, 'name', e.target.value)}
              placeholder="Mod name"
              className="w-1/3 bg-crt-bg border border-crt-border px-1 py-0.5 text-xs text-crt-text-bright placeholder:text-crt-text-dim"
            />
            <input
              type="text"
              value={mod.description}
              onChange={(e) => updateMod(i, 'description', e.target.value)}
              placeholder="Effect"
              className="flex-1 bg-crt-bg border border-crt-border px-1 py-0.5 text-xs text-crt-text placeholder:text-crt-text-dim"
            />
            <button type="button" onClick={() => removeMod(i)} className="text-crt-red-dim text-xs px-1">
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
