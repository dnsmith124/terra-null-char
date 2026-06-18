import { useState } from 'react';
import { Modal } from './shared/Modal';
import type { RosterEntry } from '../types/character';

interface CharacterRosterProps {
  open: boolean;
  onClose: () => void;
  roster: RosterEntry[];
  activeId: string;
  onSwitch: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
}

export function CharacterRoster({
  open,
  onClose,
  roster,
  activeId,
  onSwitch,
  onCreate,
  onDelete,
}: CharacterRosterProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleClose = () => {
    setConfirmDeleteId(null);
    onClose();
  };

  const handleSwitch = (id: string) => {
    if (id === activeId) {
      handleClose();
      return;
    }
    onSwitch(id);
    handleClose();
  };

  const handleCreate = () => {
    onCreate();
    handleClose();
  };

  const handleDelete = (id: string) => {
    onDelete(id);
    setConfirmDeleteId(null);
  };

  return (
    <Modal open={open} onClose={handleClose} title="Personnel Roster">
      <div className="space-y-1.5 max-h-[60vh] overflow-y-auto">
        {roster.length === 0 && (
          <p className="text-xs text-crt-text-dim text-center py-4">No personnel on file.</p>
        )}
        {roster.map((entry) => {
          const isActive = entry.id === activeId;
          const isConfirming = confirmDeleteId === entry.id;

          return (
            <div key={entry.id} className="border border-crt-border">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => handleSwitch(entry.id)}
                  className={`flex-1 text-left p-2.5 transition-colors ${
                    isActive
                      ? 'bg-crt-panel-light'
                      : 'active:bg-crt-panel-light'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${isActive ? 'text-crt-amber crt-glow' : 'text-crt-text-bright'}`}>
                      {isActive ? '> ' : ''}{entry.name || 'UNNAMED'}
                    </span>
                  </div>
                  <div className="text-[10px] text-crt-text-dim mt-0.5">
                    {entry.class} &middot; Lv.{entry.level}
                  </div>
                </button>
                {roster.length > 1 && !isConfirming && (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(entry.id)}
                    aria-label={`Delete ${entry.name || 'unnamed character'}`}
                    className="px-3 py-2.5 text-[10px] text-crt-text-dim active:text-crt-red shrink-0"
                  >
                    DEL
                  </button>
                )}
              </div>
              {isConfirming && (
                <div className="flex items-center gap-2 px-2.5 pb-2 text-[10px]">
                  <span className="text-crt-red">PURGE RECORD?</span>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="text-crt-text-dim px-1.5 py-0.5 border border-crt-border"
                  >
                    CANCEL
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    className="text-crt-red px-1.5 py-0.5 border border-crt-red active:bg-crt-red/10"
                  >
                    CONFIRM
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handleCreate}
        className="w-full mt-3 py-2.5 border border-dashed border-crt-border text-crt-text-dim text-sm active:bg-crt-panel-light"
      >
        + New Personnel
      </button>
    </Modal>
  );
}
