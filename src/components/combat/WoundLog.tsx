import { useState } from 'react';
import type { CharacterProps } from '../../hooks/useCharacterTypes';
import type { Wound, DamageType, WoundSeverity } from '../../types/character';
import { Modal } from '../shared/Modal';
import { WOUND_TABLES, getWoundSeverity, type WoundTableEntry } from '../../data/wounds';
import { rollDie } from '../../utils/dice';

export function WoundLog({ character, update }: CharacterProps) {
  const [showRoller, setShowRoller] = useState(false);
  const [showCustom, setShowCustom] = useState(false);

  const removeWound = (id: string) => {
    update('wounds', character.wounds.filter((w) => w.id !== id));
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-crt-text-dim uppercase tracking-wider">
            Wounds ({character.wounds.length}) — Grit Cap Reduction: {character.gritCapReduction}
          </span>
        </div>
        <div className="space-y-1 mb-2">
          {character.wounds.length === 0 && <span className="text-xs text-crt-text-dim">No wounds</span>}
          {character.wounds.map((wound) => (
            <div key={wound.id} className="border border-crt-border p-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-crt-red">{wound.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] ${severityColor(wound.severity)}`}>
                    {wound.severity}
                  </span>
                  <button type="button" onClick={() => removeWound(wound.id)} className="text-crt-text-dim">
                    &times;
                  </button>
                </div>
              </div>
              <p className="text-crt-text mt-0.5">{wound.effect}</p>
              <p className="text-crt-text-dim mt-0.5">Cure: {wound.cure}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowRoller(true)}
            className="flex-1 py-1.5 text-xs text-crt-red border border-crt-red active:bg-crt-red/10"
          >
            Roll Wound
          </button>
          <button
            type="button"
            onClick={() => setShowCustom(true)}
            className="flex-1 py-1.5 text-xs text-crt-text-dim border border-crt-border active:bg-crt-panel-light"
          >
            Custom Wound
          </button>
        </div>
      </div>

      <Modal open={showRoller} onClose={() => setShowRoller(false)} title="Wound Roller">
        <WoundRoller
          woundCount={character.wounds.length}
          onAccept={(wound) => {
            update('wounds', [...character.wounds, wound]);
            update('gritCapReduction', character.gritCapReduction + 1);
            setShowRoller(false);
          }}
        />
      </Modal>

      <Modal open={showCustom} onClose={() => setShowCustom(false)} title="Custom Wound">
        <CustomWoundForm
          onAdd={(wound) => {
            update('wounds', [...character.wounds, wound]);
            update('gritCapReduction', character.gritCapReduction + 1);
            setShowCustom(false);
          }}
        />
      </Modal>
    </>
  );
}

function severityColor(severity: WoundSeverity): string {
  switch (severity) {
    case 'Superficial': return 'text-crt-amber';
    case 'Serious': return 'text-crt-red';
    case 'Critical': return 'text-crt-red';
  }
}

function WoundRoller({ woundCount, onAccept }: { woundCount: number; onAccept: (wound: Wound) => void }) {
  const [damageType, setDamageType] = useState<DamageType>('Kinetic');
  const [result, setResult] = useState<{ roll: number; entry: WoundTableEntry | null; severity: WoundSeverity } | null>(null);

  const severity = getWoundSeverity(woundCount);
  const tableType = damageType === 'Melee' ? 'Kinetic' : damageType;

  const doRoll = () => {
    const roll = rollDie(8);
    const table = WOUND_TABLES[severity]?.[tableType];
    const entry = table?.find((e) => e.roll === roll) ?? null;
    setResult({ roll, entry, severity });
  };

  const accept = () => {
    if (!result?.entry) return;
    onAccept({
      id: crypto.randomUUID(),
      name: result.entry.name,
      severity: result.severity,
      effect: result.entry.effect,
      cure: result.entry.cure,
      damageType,
    });
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-crt-text-dim">
        Current wounds: {woundCount} — Severity: <span className={severityColor(severity)}>{severity}</span>
      </div>

      <div>
        <label className="text-[10px] text-crt-text-dim uppercase">Damage Type</label>
        <div className="flex gap-1 mt-1">
          {(['Kinetic', 'Energy', 'Melee'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => { setDamageType(t); setResult(null); }}
              className={`flex-1 py-1.5 text-xs border rounded-sm ${
                damageType === t ? 'border-crt-amber text-crt-amber' : 'border-crt-border text-crt-text-dim'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        {damageType === 'Melee' && (
          <p className="text-[10px] text-crt-text-dim mt-1">Uses Kinetic wound table</p>
        )}
      </div>

      <button
        type="button"
        onClick={doRoll}
        className="w-full py-2 text-sm text-crt-red border-2 border-crt-red active:bg-crt-red/10"
      >
        Roll d8 — {severity} {tableType}
      </button>

      {result?.entry && (
        <div className="border border-crt-red p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-crt-text-dim">Rolled: {result.roll}</span>
            <span className={`text-xs ${severityColor(result.severity)}`}>{result.severity}</span>
          </div>
          <div className="text-sm text-crt-red crt-glow">{result.entry.name}</div>
          <p className="text-xs text-crt-text">{result.entry.effect}</p>
          <p className="text-xs text-crt-text-dim">Cure: {result.entry.cure}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={doRoll}
              className="flex-1 py-1.5 text-xs text-crt-text-dim border border-crt-border"
            >
              Reroll
            </button>
            <button
              type="button"
              onClick={accept}
              className="flex-1 py-1.5 text-xs text-crt-amber border border-crt-amber"
            >
              Accept Wound
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CustomWoundForm({ onAdd }: { onAdd: (wound: Wound) => void }) {
  const [name, setName] = useState('');
  const [severity, setSeverity] = useState<WoundSeverity>('Superficial');
  const [effect, setEffect] = useState('');
  const [cure, setCure] = useState('');
  const [damageType, setDamageType] = useState<DamageType>('Kinetic');

  const submit = () => {
    if (!name.trim()) return;
    onAdd({
      id: crypto.randomUUID(),
      name: name.trim(),
      severity,
      effect,
      cure,
      damageType,
    });
  };

  return (
    <div className="space-y-3">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Wound name..."
        className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
      />
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Severity</label>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value as WoundSeverity)}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm"
          >
            <option>Superficial</option>
            <option>Serious</option>
            <option>Critical</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] text-crt-text-dim uppercase">Damage Type</label>
          <select
            value={damageType}
            onChange={(e) => setDamageType(e.target.value as DamageType)}
            className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm"
          >
            <option>Kinetic</option>
            <option>Energy</option>
            <option>Melee</option>
          </select>
        </div>
      </div>
      <textarea
        value={effect}
        onChange={(e) => setEffect(e.target.value)}
        placeholder="Effect..."
        rows={2}
        className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm text-crt-text resize-none placeholder:text-crt-text-dim"
      />
      <textarea
        value={cure}
        onChange={(e) => setCure(e.target.value)}
        placeholder="Cure..."
        rows={2}
        className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm text-crt-text resize-none placeholder:text-crt-text-dim"
      />
      <button
        type="button"
        onClick={submit}
        className="w-full py-2 text-xs text-crt-amber border border-crt-amber active:bg-crt-panel-light"
      >
        Add Wound
      </button>
    </div>
  );
}
