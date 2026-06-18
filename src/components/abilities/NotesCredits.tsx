import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { CrtPanel } from '../shared/CrtPanel';

export function NotesCredits({ character, update }: CharacterProps) {
  return (
    <>
      <CrtPanel title="Credits">
        <div className="flex items-center gap-2">
          <span className="text-base text-crt-amber-bright crt-glow">&#x00A4;</span>
          <input
            type="number"
            value={character.credits}
            onChange={(e) => update('credits', parseInt(e.target.value) || 0)}
            className="w-24 bg-crt-bg border border-crt-border px-2 py-1 text-base text-crt-amber text-right"
          />
        </div>
      </CrtPanel>

      <CrtPanel title="Notes">
        <textarea
          value={character.notes}
          onChange={(e) => update('notes', e.target.value)}
          placeholder="Backstory, contacts, goals, debts..."
          rows={6}
          className="w-full bg-crt-bg border border-crt-border px-2 py-1.5 text-sm text-crt-text resize-y placeholder:text-crt-text-dim"
        />
      </CrtPanel>
    </>
  );
}
