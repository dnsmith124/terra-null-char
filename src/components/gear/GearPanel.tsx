import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { CrtPanel } from '../shared/CrtPanel';
import { WeaponEditor } from './WeaponEditor';
import { ArmorEditor } from './ArmorEditor';
import { ShieldGenEditor } from './ShieldGenEditor';
import type { Character, SpecialItem, InventoryItem } from '../../types/character';
import { getMaxPackSlots, getMaxBeltSlots } from '../../utils/derivedStats';

export function GearPanel({ character, update }: CharacterProps) {
  const updateEquipment = (updater: (eq: Character['equipment']) => Character['equipment']) => {
    update('equipment', updater(character.equipment));
  };

  const addItem = (target: 'packItems' | 'toolbeltItems', max: number) => {
    const items = character[target];
    if (items.length >= max) return;
    update(target, [...items, { id: crypto.randomUUID(), name: '', description: '' }]);
  };

  const updateItem = (target: 'packItems' | 'toolbeltItems', id: string, field: keyof InventoryItem, value: string) => {
    update(
      target,
      character[target].map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const removeItem = (target: 'packItems' | 'toolbeltItems', id: string) => {
    update(target, character[target].filter((item) => item.id !== id));
  };

  const packSlots = character.equipment.packSlots;
  const beltSlots = character.equipment.beltSlots;

  return (
    <div className="p-3 space-y-3">
      <CrtPanel title="Weapon">
        <WeaponEditor
          weapon={character.equipment.weapon}
          onChange={(w) => updateEquipment((eq) => ({ ...eq, weapon: w }))}
        />
      </CrtPanel>

      <CrtPanel title="Armor">
        <ArmorEditor
          jumpsuit={character.equipment.jumpsuit}
          helmet={character.equipment.helmet}
          onJumpsuitChange={(j) => updateEquipment((eq) => ({ ...eq, jumpsuit: j }))}
          onHelmetChange={(h) => updateEquipment((eq) => ({ ...eq, helmet: h }))}
        />
      </CrtPanel>

      <CrtPanel title="Shield Generator">
        <ShieldGenEditor
          shieldGenerator={character.equipment.shieldGenerator}
          onChange={(sg) => updateEquipment((eq) => ({ ...eq, shieldGenerator: sg }))}
        />
      </CrtPanel>

      <CrtPanel title="Special">
        <SpecialEditor
          special={character.equipment.special}
          onChange={(s) => updateEquipment((eq) => ({ ...eq, special: s }))}
        />
      </CrtPanel>

      <CrtPanel title={`Pack — Main Action (${character.packItems.length}/${packSlots})`} color="amber">
        <ContainerSection
          slots={packSlots}
          maxSlots={getMaxPackSlots(character)}
          onSlotsChange={(s) => updateEquipment((eq) => ({ ...eq, packSlots: s }))}
          items={character.packItems}
          onAddItem={() => addItem('packItems', packSlots)}
          onUpdateItem={(id, f, v) => updateItem('packItems', id, f, v)}
          onRemoveItem={(id) => removeItem('packItems', id)}
        />
      </CrtPanel>

      <CrtPanel title={`Toolbelt — Instant Action (${character.toolbeltItems.length}/${beltSlots})`} color="green">
        <ContainerSection
          slots={beltSlots}
          maxSlots={getMaxBeltSlots(character)}
          onSlotsChange={(s) => updateEquipment((eq) => ({ ...eq, beltSlots: s }))}
          items={character.toolbeltItems}
          onAddItem={() => addItem('toolbeltItems', beltSlots)}
          onUpdateItem={(id, f, v) => updateItem('toolbeltItems', id, f, v)}
          onRemoveItem={(id) => removeItem('toolbeltItems', id)}
        />
      </CrtPanel>
    </div>
  );
}

function SpecialEditor({ special, onChange }: { special: SpecialItem | null; onChange: (s: SpecialItem | null) => void }) {
  const item = special ?? { name: '', description: '', evaBonus: 0 };
  const handleChange = (field: keyof SpecialItem, value: string | number) => {
    const updated = { ...item, [field]: value };
    onChange(updated.name || updated.description ? updated : null);
  };

  return (
    <div className="space-y-2">
      <input
        type="text"
        value={item.name}
        onChange={(e) => handleChange('name', e.target.value)}
        placeholder="Item name..."
        className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-base text-crt-text-bright placeholder:text-crt-text-dim"
      />
      <textarea
        value={item.description}
        onChange={(e) => handleChange('description', e.target.value)}
        placeholder="Effect description..."
        rows={2}
        className="w-full bg-crt-bg border border-crt-border px-2 py-1 text-base text-crt-text resize-none"
      />
      <div className="flex items-center gap-2">
        <span className="text-sm text-crt-text-dim">EVA Bonus:</span>
        <input
          type="number"
          value={item.evaBonus}
          onChange={(e) => handleChange('evaBonus', parseInt(e.target.value) || 0)}
          className="w-12 bg-crt-bg border border-crt-border px-2 py-1 text-base text-center text-crt-amber"
        />
      </div>
    </div>
  );
}

function ContainerSection({ slots, maxSlots, onSlotsChange, items, onAddItem, onUpdateItem, onRemoveItem }: {
  slots: number;
  maxSlots: number;
  onSlotsChange: (slots: number) => void;
  items: InventoryItem[];
  onAddItem: () => void;
  onUpdateItem: (id: string, field: keyof InventoryItem, value: string) => void;
  onRemoveItem: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="text-sm text-crt-text-dim">Slots:</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => { if (slots > 0) onSlotsChange(slots - 1); }}
            className="w-6 h-6 text-sm border border-crt-border text-crt-text-dim active:bg-crt-panel-light"
          >
            −
          </button>
          <span className="text-base text-crt-amber w-6 text-center">{slots}</span>
          <button
            type="button"
            onClick={() => { if (slots < maxSlots) onSlotsChange(slots + 1); }}
            className="w-6 h-6 text-sm border border-crt-border text-crt-text-dim active:bg-crt-panel-light"
          >
            +
          </button>
        </div>
        <span className="text-xs text-crt-text-dim">max {maxSlots} (STR)</span>
      </div>
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.id} className="flex gap-1 items-center">
            <input
              type="text"
              value={item.name}
              onChange={(e) => onUpdateItem(item.id, 'name', e.target.value)}
              placeholder="Item..."
              className="flex-1 bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
            />
            <input
              type="text"
              value={item.description}
              onChange={(e) => onUpdateItem(item.id, 'description', e.target.value)}
              placeholder="Notes..."
              className="flex-1 bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text placeholder:text-crt-text-dim"
            />
            <button type="button" onClick={() => onRemoveItem(item.id)} className="text-crt-red-dim text-sm px-1">
              &times;
            </button>
          </div>
        ))}
        {items.length < slots && (
          <button
            type="button"
            onClick={onAddItem}
            className="w-full py-1.5 border border-dashed border-crt-border text-crt-text-dim text-sm active:bg-crt-panel-light"
          >
            + Add Item ({slots - items.length} slots remaining)
          </button>
        )}
      </div>
    </div>
  );
}
