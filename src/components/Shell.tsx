import { useState, useRef, type ReactNode } from 'react';
import { TabBar, type TabId } from './TabBar';
import { Modal } from './shared/Modal';
import { ConfirmAction } from './shared/ConfirmAction';
import { BrandHeader } from './shared/BrandHeader';
import { CharacterRoster } from './CharacterRoster';
import { CharacterWizard } from './wizard/CharacterWizard';
import type { Character, RosterEntry } from '../types/character';
import { exportCharacter, importCharacter } from '../utils/storage';

interface ShellProps {
  renderPanel?: (tab: TabId) => ReactNode;
  character: Character | null;
  onImport: (char: Character) => void;
  roster: RosterEntry[];
  onSwitch: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
  onWizardComplete: (char: Character) => void;
  onClearAll: () => void;
}

export function Shell({ renderPanel, character, onImport, roster, onSwitch, onCreate, onDelete, onWizardComplete, onClearAll }: ShellProps) {
  const [activeTab, setActiveTab] = useState<TabId>('combat');
  const [showMenu, setShowMenu] = useState(false);
  const [showRoster, setShowRoster] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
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
      {character ? (
        <>
          <header className="px-3 py-2 border-b border-crt-border bg-crt-bg flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <BrandHeader variant="compact" />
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
            {renderPanel?.(activeTab)}
          </main>
          <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
        </>
      ) : (
        <div className="flex-1" />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />

      {character && (
        <CharacterRoster
          open={showRoster}
          onClose={() => setShowRoster(false)}
          roster={roster}
          activeId={character.id}
          onSwitch={onSwitch}
          onCreate={() => { setShowRoster(false); setShowWizard(true); }}
          onDelete={onDelete}
        />
      )}

      <CharacterWizard
        open={showWizard || !character}
        onClose={() => { if (character) setShowWizard(false); }}
        onComplete={(char) => { onWizardComplete(char); setShowWizard(false); }}
        showWelcome={!character}
        onImport={() => fileInputRef.current?.click()}
        importError={importError}
      />

      {character && (
        <Modal open={showMenu} onClose={() => { setShowMenu(false); setImportError(null); setConfirmClearAll(false); }} title="System Menu">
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
            <div className="border-t border-crt-border pt-2 mt-3">
              {!confirmClearAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(true)}
                  className="w-full py-2.5 text-sm text-crt-red border border-crt-border active:bg-crt-red/10 text-left px-3"
                >
                  Clear All Characters
                </button>
              ) : (
                <ConfirmAction
                  message="PURGE ALL RECORDS?"
                  onCancel={() => setConfirmClearAll(false)}
                  onConfirm={() => { onClearAll(); setConfirmClearAll(false); setShowMenu(false); }}
                  className="px-3 py-2.5 border border-crt-red"
                />
              )}
            </div>
            <div className="text-xs text-crt-text-dim text-center pt-2">
              Terra Null Character Terminal v0.5
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
