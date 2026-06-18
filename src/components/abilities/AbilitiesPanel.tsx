import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { TraitsPanel } from './TraitsPanel';
import { ClassAbilities } from './ClassAbilities';
import { ResourceTracker } from './ResourceTracker';
import { NotesCredits } from './NotesCredits';

export function AbilitiesPanel(props: CharacterProps) {
  return (
    <div className="p-3 space-y-3">
      <TraitsPanel {...props} />
      <ClassAbilities {...props} />
      {(props.character.classResourceName || props.character.classResourceMax > 0) && (
        <ResourceTracker {...props} />
      )}
      <NotesCredits {...props} />
    </div>
  );
}
