import { useState, useRef, type ReactNode } from 'react';
import { TabBar, type TabId } from './TabBar';
import { Modal } from './shared/Modal';
import type { Character } from '../types/character';
import { exportCharacter, importCharacter } from '../utils/storage';

interface ShellProps {
  renderPanel: (tab: TabId) => ReactNode;
  character: Character;
  onImport: (char: Character) => void;
  onReset: () => void;
}

export function Shell({ renderPanel, character, onImport, onReset }: ShellProps) {
  const [activeTab, setActiveTab] = useState<TabId>('combat');
  const [showMenu, setShowMenu] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const char = await importCharacter(file);
      onImport(char);
      setImportError(null);
      setShowMenu(false);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Import failed');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="h-full flex flex-col crt-scanlines crt-flicker">
      <header className="px-3 py-2 border-b border-crt-border bg-crt-bg flex items-center justify-between shrink-0">
        <div className="text-[10px] uppercase tracking-[0.3em] text-crt-amber-dim">
          Terra Null // Personnel Terminal
        </div>
        <button
          type="button"
          onClick={() => setShowMenu(true)}
          className="text-[10px] text-crt-text-dim active:text-crt-amber tracking-wider"
        >
          [MENU]
        </button>
      </header>
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        {renderPanel(activeTab)}
      </main>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <Modal open={showMenu} onClose={() => { setShowMenu(false); setImportError(null); }} title="System Menu">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => { exportCharacter(character); setShowMenu(false); }}
            className="w-full py-2.5 text-sm text-crt-amber border border-crt-border active:bg-crt-panel-light text-left px-3"
          >
            Export Character (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 text-sm text-crt-amber border border-crt-border active:bg-crt-panel-light text-left px-3"
          >
            Import Character (JSON)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
          {importError && (
            <p className="text-xs text-crt-red px-3">{importError}</p>
          )}
          <div className="border-t border-crt-border pt-2 mt-3">
            <button
              type="button"
              onClick={() => setShowConfirmReset(true)}
              className="w-full py-2.5 text-sm text-crt-red border border-crt-red-dim active:bg-crt-red/10 text-left px-3"
            >
              New Character (Reset All)
            </button>
          </div>
          <div className="text-[10px] text-crt-text-dim text-center pt-2">
            Terra Null Character Terminal v0.4
          </div>
        </div>
      </Modal>

      <Modal open={showConfirmReset} onClose={() => setShowConfirmReset(false)} title="Confirm Reset">
        <div className="space-y-3">
          <p className="text-sm text-crt-text">
            This will erase all character data. This action cannot be undone.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowConfirmReset(false)}
              className="flex-1 py-2 text-xs text-crt-text-dim border border-crt-border"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => { onReset(); setShowConfirmReset(false); setShowMenu(false); }}
              className="flex-1 py-2 text-xs text-crt-red border border-crt-red active:bg-crt-red/10"
            >
              Reset
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
