import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { CrtPanel } from '../shared/CrtPanel';
import { IdentityBar } from './IdentityBar';
import { AttributeBlock } from './AttributeBlock';
import { DerivedStats } from './DerivedStats';
import { CombatTrackers } from './CombatTrackers';
import { StatusEffects } from './StatusEffects';
import { Resistances } from './Resistances';
import { WoundLog } from './WoundLog';
import { WeaponSummary } from './WeaponSummary';

export function CombatPanel(props: CharacterProps) {
  return (
    <div className="p-3 space-y-3">
      <CrtPanel title="Personnel Record">
        <IdentityBar {...props} />
      </CrtPanel>

      <CrtPanel title="Attributes">
        <AttributeBlock {...props} />
      </CrtPanel>

      <CrtPanel title="Derived Stats">
        <DerivedStats character={props.character} />
      </CrtPanel>

      <CrtPanel title="Combat Status">
        <div className="space-y-3">
          <CombatTrackers {...props} />
          <div className="border-t border-crt-border pt-2">
            <StatusEffects {...props} />
          </div>
        </div>
      </CrtPanel>

      <CrtPanel title="Weapon">
        <WeaponSummary character={props.character} />
      </CrtPanel>

      <CrtPanel title="Resistances">
        <Resistances {...props} />
      </CrtPanel>

      <CrtPanel title="Wound Log">
        <WoundLog {...props} />
      </CrtPanel>
    </div>
  );
}
