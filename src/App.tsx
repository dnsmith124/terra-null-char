import { Shell } from './components/Shell';
import type { TabId } from './components/TabBar';
import { useCharacter } from './hooks/useCharacter';
import { CombatPanel } from './components/combat/CombatPanel';
import { GearPanel } from './components/gear/GearPanel';
import { SkillsPanel } from './components/skills/SkillsPanel';
import { AbilitiesPanel } from './components/abilities/AbilitiesPanel';

function App() {
  const {
    roster, switchCharacter, createCharacter, deleteCharacter,
    ...charState
  } = useCharacter();

  const renderPanel = (tab: TabId) => {
    switch (tab) {
      case 'combat':
        return <CombatPanel {...charState} />;
      case 'gear':
        return <GearPanel {...charState} />;
      case 'skills':
        return <SkillsPanel {...charState} />;
      case 'abilities':
        return <AbilitiesPanel {...charState} />;
    }
  };

  return (
    <Shell
      renderPanel={renderPanel}
      character={charState.character}
      onImport={charState.replaceCharacter}
      roster={roster}
      onSwitch={switchCharacter}
      onCreate={createCharacter}
      onDelete={deleteCharacter}
      onWizardComplete={charState.replaceCharacter}
    />
  );
}

export default App;
