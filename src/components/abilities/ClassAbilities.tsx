import { useState } from 'react';
import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { ClassAbility } from '../../types/character';
import { CrtPanel } from '../shared/CrtPanel';
import { Modal } from '../shared/Modal';
import { CLASS_DATA, type AbilityDef } from '../../data/classAbilities';

export function ClassAbilities({ character, update }: CharacterProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [editingAbility, setEditingAbility] = useState<ClassAbility | null>(null);

  const classDef = CLASS_DATA[character.class];

  const allPredefinedNames = new Set([
    ...classDef.fixedStartingAbilities.map((a) => a.name),
    ...classDef.chooseStartingAbilities.from.map((a) => a.name),
    ...(Object.values(classDef.levelAbilities) as AbilityDef[][]).flat().map((a) => a.name),
  ]);

  const fixedStartingNames = new Set(classDef.fixedStartingAbilities.map((a) => a.name));
  const isCustomAbility = (ability: ClassAbility) => !allPredefinedNames.has(ability.name);
  const isFixedStarting = (ability: ClassAbility) => fixedStartingNames.has(ability.name);

  const addFromDef = (def: AbilityDef) => {
    const ability: ClassAbility = {
      id: crypto.randomUUID(),
      name: def.name,
      description: def.description,
      level: def.level === 'starting' ? 1 : def.level,
      isStarting: def.level === 'starting',
    };
    update('abilities', [...character.abilities, ability]);
  };

  const removeAbility = (id: string) => {
    update('abilities', character.abilities.filter((a) => a.id !== id));
  };

  const removeByName = (name: string) => {
    update('abilities', character.abilities.filter((a) => a.name !== name));
  };

  const swapAbility = (removeName: string, addDef: AbilityDef) => {
    const filtered = character.abilities.filter((a) => a.name !== removeName);
    const ability: ClassAbility = {
      id: crypto.randomUUID(),
      name: addDef.name,
      description: addDef.description,
      level: addDef.level === 'starting' ? 1 : addDef.level,
      isStarting: addDef.level === 'starting',
    };
    update('abilities', [...filtered, ability]);
  };

  const saveCustom = (ability: ClassAbility) => {
    if (editingAbility) {
      update('abilities', character.abilities.map((a) => (a.id === ability.id ? ability : a)));
    } else {
      update('abilities', [...character.abilities, ability]);
    }
    setShowCustomForm(false);
    setEditingAbility(null);
  };

  const startEditCustom = (ability: ClassAbility) => {
    setEditingAbility({ ...ability });
    setShowCustomForm(true);
  };

  return (
    <>
      <CrtPanel title="Signature Mechanic">
        {classDef.signatureMechanic.name ? (
          <div>
            <div className="text-base text-crt-amber-bright crt-glow mb-1">
              {classDef.signatureMechanic.name}
            </div>
            <p className="text-sm text-crt-text leading-relaxed">
              {classDef.signatureMechanic.description}
            </p>
          </div>
        ) : (
          <p className="text-sm text-crt-text-dim">Select a class to see its signature mechanic.</p>
        )}
      </CrtPanel>

      <CrtPanel title="Class Abilities">
        <div className="space-y-2">
          {character.abilities.length === 0 && (
            <p className="text-sm text-crt-text-dim">No abilities added yet.</p>
          )}
          {character.abilities.map((ability) => {
            const isCustom = isCustomAbility(ability);
            const isFixed = isFixedStarting(ability);
            return (
              <div
                key={ability.id}
                className="border border-crt-border p-2 flex gap-2 items-start"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base text-crt-text-bright truncate">{ability.name || 'Unnamed'}</span>
                    <span className="text-xs text-crt-text-dim shrink-0">
                      {ability.isStarting ? 'Starting' : `Lv ${ability.level}`}
                    </span>
                  </div>
                  <p className="text-sm text-crt-text mt-0.5">{ability.description}</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  {isCustom && (
                    <button type="button" onClick={() => startEditCustom(ability)} className="text-xs text-crt-amber-dim px-1">
                      Edit
                    </button>
                  )}
                  {!isFixed && (
                    <button type="button" onClick={() => removeAbility(ability.id)} className="text-xs text-crt-red-dim px-1">
                      &times;
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => setShowPicker(true)}
            className="w-full py-2 border border-dashed border-crt-border text-crt-text-dim text-base active:bg-crt-panel-light"
          >
            + Add Ability
          </button>
        </div>
      </CrtPanel>

      <Modal open={showPicker} onClose={() => setShowPicker(false)} title={`${character.class} Abilities`}>
        <AbilityPicker
          classDef={classDef}
          characterLevel={character.level}
          characterAbilities={character.abilities}
          onAdd={addFromDef}
          onRemove={removeByName}
          onSwap={swapAbility}
          onCustom={() => { setShowPicker(false); setEditingAbility(null); setShowCustomForm(true); }}
        />
      </Modal>

      <Modal
        open={showCustomForm}
        onClose={() => { setShowCustomForm(false); setEditingAbility(null); }}
        title={editingAbility ? 'Edit Ability' : 'Custom Ability'}
      >
        <AbilityForm
          ability={editingAbility ?? {
            id: crypto.randomUUID(),
            name: '',
            description: '',
            level: character.level,
            isStarting: false,
          }}
          onSave={saveCustom}
          onCancel={() => { setShowCustomForm(false); setEditingAbility(null); }}
        />
      </Modal>
    </>
  );
}

function AbilityPicker({
  classDef,
  characterLevel,
  characterAbilities,
  onAdd,
  onRemove,
  onSwap,
  onCustom,
}: {
  classDef: (typeof CLASS_DATA)[keyof typeof CLASS_DATA];
  characterLevel: number;
  characterAbilities: ClassAbility[];
  onAdd: (def: AbilityDef) => void;
  onRemove: (name: string) => void;
  onSwap: (removeName: string, addDef: AbilityDef) => void;
  onCustom: () => void;
}) {
  const addedNames = new Set(characterAbilities.map((a) => a.name));

  const sections: { label: string; abilities: AbilityDef[]; limit: number }[] = [];

  if (classDef.chooseStartingAbilities.from.length > 0) {
    sections.push({
      label: `Starting — Choose ${classDef.chooseStartingAbilities.choose}`,
      abilities: classDef.chooseStartingAbilities.from,
      limit: classDef.chooseStartingAbilities.choose,
    });
  }

  for (const lvl of [2, 3, 4, 5] as const) {
    if (lvl > characterLevel) break;
    sections.push({
      label: `Level ${lvl} — Choose 1`,
      abilities: classDef.levelAbilities[lvl],
      limit: 1,
    });
  }

  return (
    <div className="space-y-4 max-h-[60vh] overflow-y-auto">
      {sections.map((section) => {
        const selectedInTier = section.abilities.filter((a) => addedNames.has(a.name));
        const atCapacity = selectedInTier.length >= section.limit;

        return (
          <div key={section.label}>
            <div className="text-xs text-crt-text-dim uppercase tracking-wider mb-1.5">
              {section.label}
            </div>
            <div className="space-y-1.5">
              {section.abilities.map((def) => {
                const isSelected = addedNames.has(def.name);
                const disabled = !isSelected && atCapacity && section.limit > 1;

                const handleClick = () => {
                  if (isSelected) {
                    onRemove(def.name);
                  } else if (atCapacity && section.limit === 1) {
                    onSwap(selectedInTier[0].name, def);
                  } else if (!atCapacity) {
                    onAdd(def);
                  }
                };

                return (
                  <button
                    key={def.id}
                    type="button"
                    disabled={disabled}
                    onClick={handleClick}
                    className={`w-full text-left border p-2 transition-colors ${
                      isSelected
                        ? 'border-crt-amber bg-crt-panel-light'
                        : disabled
                          ? 'border-crt-border/50 opacity-40'
                          : 'border-crt-border active:bg-crt-panel-light'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`text-base ${isSelected ? 'text-crt-amber' : disabled ? 'text-crt-text-dim' : 'text-crt-text-bright'}`}>
                        {isSelected ? '✓ ' : ''}{def.name}
                      </span>
                    </div>
                    <p className="text-sm text-crt-text-dim mt-0.5">{def.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {sections.length === 0 && (
        <p className="text-sm text-crt-text-dim">No additional abilities available at your current level.</p>
      )}

      <button
        type="button"
        onClick={onCustom}
        className="w-full py-2 border border-dashed border-crt-border text-crt-text-dim text-base active:bg-crt-panel-light"
      >
        + Custom Ability
      </button>
    </div>
  );
}

function AbilityForm({
  ability,
  onSave,
  onCancel,
}: {
  ability: ClassAbility;
  onSave: (a: ClassAbility) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState(ability);

  return (
    <div className="space-y-3">
      <input
        type="text"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Ability name..."
        className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-base text-crt-text-bright placeholder:text-crt-text-dim"
      />
      <textarea
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        placeholder="Description..."
        rows={4}
        className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-base text-crt-text resize-none placeholder:text-crt-text-dim"
      />
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-1.5 text-sm text-crt-text">
          <input
            type="checkbox"
            checked={form.isStarting}
            onChange={(e) => setForm({ ...form, isStarting: e.target.checked })}
            className="accent-crt-amber"
          />
          Starting Ability
        </label>
        {!form.isStarting && (
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-crt-text-dim">Level:</span>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: parseInt(e.target.value) })}
              className="bg-crt-bg border border-crt-border px-1 py-0.5 text-base"
            >
              {[2, 3, 4, 5].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onCancel} className="px-3 py-1.5 text-sm text-crt-text-dim border border-crt-border">
          Cancel
        </button>
        <button type="button" onClick={() => onSave(form)} className="px-3 py-1.5 text-sm text-crt-amber border border-crt-amber">
          Save
        </button>
      </div>
    </div>
  );
}
