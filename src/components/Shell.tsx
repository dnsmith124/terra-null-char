import { useState, useRef, type ReactNode } from 'react';
import { TabBar, type TabId } from './TabBar';
import { Modal } from './shared/Modal';
import { CharacterRoster } from './CharacterRoster';
import { CharacterWizard } from './wizard/CharacterWizard';
import type { Character, RosterEntry } from '../types/character';
import { exportCharacter, importCharacter } from '../utils/storage';

interface ShellProps {
  renderPanel: (tab: TabId) => ReactNode;
  character: Character;
  onImport: (char: Character) => void;
  roster: RosterEntry[];
  onSwitch: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
  onWizardComplete: (char: Character) => void;
}

export function Shell({ renderPanel, character, onImport, roster, onSwitch, onCreate, onDelete, onWizardComplete }: ShellProps) {
  const [activeTab, setActiveTab] = useState<TabId>('combat');
  const [showMenu, setShowMenu] = useState(false);
  const [showRoster, setShowRoster] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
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
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-xs uppercase tracking-[0.3em] text-crt-amber-dim hidden sm:inline">
            Terra Null //
          </span>
          <button
            type="button"
            onClick={() => setShowRoster(true)}
            className="text-xs uppercase tracking-wider text-crt-amber active:text-crt-amber-bright truncate max-w-[160px]"
          >
            {character.name || 'UNNAMED'} ▾
          </button>
        </div>
        <button
          type="button"
          onClick={() => setShowMenu(true)}
          className="text-xs text-crt-text-dim active:text-crt-amber tracking-wider shrink-0"
        >
          [MENU]
        </button>
      </header>
      <main key={character.id} className="flex-1 overflow-y-auto overflow-x-hidden">
        {renderPanel(activeTab)}
      </main>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <CharacterRoster
        open={showRoster}
        onClose={() => setShowRoster(false)}
        roster={roster}
        activeId={character.id}
        onSwitch={onSwitch}
        onCreate={() => { setShowRoster(false); setShowWizard(true); }}
        onDelete={onDelete}
      />

      <CharacterWizard
        open={showWizard}
        onClose={() => setShowWizard(false)}
        onComplete={(char) => { onWizardComplete(char); setShowWizard(false); }}
      />

      <Modal open={showMenu} onClose={() => { setShowMenu(false); setImportError(null); }} title="System Menu">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => { exportCharacter(character); setShowMenu(false); }}
            className="w-full py-2.5 text-base text-crt-amber border border-crt-border active:bg-crt-panel-light text-left px-3"
          >
            Export Character (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 text-base text-crt-amber border border-crt-border active:bg-crt-panel-light text-left px-3"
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
            <p className="text-sm text-crt-red px-3">{importError}</p>
          )}
          <div className="border-t border-crt-border pt-2 mt-3">
            <button
              type="button"
              onClick={() => { setShowWizard(true); setShowMenu(false); }}
              className="w-full py-2.5 text-base text-crt-amber border border-crt-border active:bg-crt-panel-light text-left px-3"
            >
              New Character
            </button>
            <button
              type="button"
              onClick={() => { onCreate(); setShowMenu(false); }}
              className="w-full py-2.5 text-sm text-crt-text-dim border border-crt-border active:bg-crt-panel-light text-left px-3 mt-1"
            >
              Quick Create (Blank)
            </button>
          </div>
          <div className="text-xs text-crt-text-dim text-center pt-2">
            Terra Null Character Terminal v0.5
          </div>
        </div>
      </Modal>
    </div>
  );
}
