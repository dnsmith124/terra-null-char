import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { CrtPanel } from '../shared/CrtPanel';
import { PipTracker } from '../shared/PipTracker';

export function ResourceTracker({ character, update }: CharacterProps) {
  return (
    <CrtPanel title="Class Resource">
      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={character.classResourceName}
            onChange={(e) => update('classResourceName', e.target.value)}
            placeholder="Resource name (e.g. Rig Points)..."
            className="flex-1 bg-crt-bg border border-crt-border px-2 py-1 text-sm text-crt-text-bright placeholder:text-crt-text-dim"
          />
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-crt-text-dim">Max:</span>
            <input
              type="number"
              value={character.classResourceMax}
              onChange={(e) => update('classResourceMax', Math.max(0, parseInt(e.target.value) || 0))}
              className="w-10 bg-crt-bg border border-crt-border px-1 py-1 text-sm text-center text-crt-amber"
            />
          </div>
        </div>
        {character.classResourceMax > 0 && (
          <PipTracker
            label=""
            current={character.classResourceCurrent}
            max={character.classResourceMax}
            onChange={(v) => update('classResourceCurrent', v)}
          />
        )}
      </div>
    </CrtPanel>
  );
}
