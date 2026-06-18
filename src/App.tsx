import { Shell } from './components/Shell';
import type { TabId } from './components/TabBar';
import { useCharacter } from './hooks/useCharacter';
import type { CharacterProps } from './hooks/useCharacterTypes';
import { CombatPanel } from './components/combat/CombatPanel';
import { GearPanel } from './components/gear/GearPanel';
import { SkillsPanel } from './components/skills/SkillsPanel';
import { AbilitiesPanel } from './components/abilities/AbilitiesPanel';

function App() {
  const {
    character, roster, switchCharacter, createCharacter, deleteCharacter, clearAll,
    ...charCallbacks
  } = useCharacter();

  const renderPanel = (tab: TabId, props: CharacterProps) => {
    switch (tab) {
      case 'combat':
        return <CombatPanel {...props} />;
      case 'gear':
        return <GearPanel {...props} />;
      case 'skills':
        return <SkillsPanel {...props} />;
      case 'abilities':
        return <AbilitiesPanel {...props} />;
    }
  };

  return (
    <Shell
      renderPanel={character ? (tab) => renderPanel(tab, { character, ...charCallbacks }) : undefined}
      character={character}
      onImport={charCallbacks.replaceCharacter}
      roster={roster}
      onSwitch={switchCharacter}
      onCreate={createCharacter}
      onDelete={deleteCharacter}
      onWizardComplete={charCallbacks.replaceCharacter}
      onClearAll={clearAll}
    />
  );
}

export default App;
