import { useState } from 'react';
import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { Species, CharacterClass } from '../../types/character';
import { SPECIES_LIST } from '../../data/species';
import { SPECIES } from '../../data/species';
import { CLASS_LIST } from '../../data/classes';
import { Modal } from '../shared/Modal';
import { BackgroundPicker } from '../shared/BackgroundPicker';
import { applyBackgroundChange } from '../../utils/background';

export function IdentityBar({ character, update, applyClass, patchCharacter }: CharacterProps) {
  const evaDie = SPECIES[character.species].evaDie;
  const [pendingClass, setPendingClass] = useState<CharacterClass | null>(null);
  const [showBgPicker, setShowBgPicker] = useState(false);

  const handleClassChange = (cls: CharacterClass) => {
    if (cls === character.class) return;
    const hasAbilities = character.abilities.length > 0 || character.signatureMechanic.name !== '';
    if (hasAbilities) {
      setPendingClass(cls);
    } else {
      applyClass(cls);
    }
  };

  return (
    <>
      <div className="space-y-2">
        <input
          type="text"
          value={character.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="CHARACTER NAME"
          className="w-full bg-transparent border-b-2 border-crt-amber px-1 py-1 text-xl text-crt-amber-bright crt-glow uppercase tracking-wider placeholder:text-crt-amber-dim focus:outline-none"
        />
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-crt-text-dim uppercase block">Species</label>
            <select
              value={character.species}
              onChange={(e) => update('species', e.target.value as Species)}
              className="w-full bg-crt-bg border border-crt-border px-1 py-1 text-sm"
            >
              {SPECIES_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-crt-text-dim uppercase block">Class</label>
            <select
              value={character.class}
              onChange={(e) => handleClassChange(e.target.value as CharacterClass)}
              className="w-full bg-crt-bg border border-crt-border px-1 py-1 text-sm"
            >
              {CLASS_LIST.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-crt-text-dim uppercase block">Level</label>
            <select
              value={character.level}
              onChange={(e) => update('level', parseInt(e.target.value))}
              className="w-full bg-crt-bg border border-crt-border px-1 py-1 text-sm"
            >
              {[1, 2, 3, 4, 5].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-crt-text-dim uppercase block">EVA Die</label>
            <div className="bg-crt-bg border border-crt-border px-1 py-1 text-sm text-crt-amber text-center">
              d{evaDie}
            </div>
          </div>
        </div>
        <div className="col-span-2">
          <label className="text-xs text-crt-text-dim uppercase block">Background</label>
          <button
            type="button"
            onClick={() => setShowBgPicker(true)}
            className="w-full bg-crt-bg border border-crt-border px-1 py-1 text-sm text-left"
          >
            {character.background || <span className="text-crt-text-dim">None</span>}
          </button>
        </div>
      </div>

      <BackgroundPicker
        open={showBgPicker}
        onClose={() => setShowBgPicker(false)}
        currentBackground={character.background}
        onSelect={(bg) => {
          patchCharacter(applyBackgroundChange(character, bg));
        }}
      />

      <Modal open={pendingClass !== null} onClose={() => setPendingClass(null)} title="Change Class">
        <div className="space-y-3">
          <p className="text-base text-crt-text">
            Changing class will replace your signature mechanic and abilities. Continue?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPendingClass(null)}
              className="flex-1 py-2 text-sm text-crt-text-dim border border-crt-border"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => { if (pendingClass) applyClass(pendingClass); setPendingClass(null); }}
              className="flex-1 py-2 text-sm text-crt-amber border border-crt-amber active:bg-crt-panel-light"
            >
              Confirm
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
