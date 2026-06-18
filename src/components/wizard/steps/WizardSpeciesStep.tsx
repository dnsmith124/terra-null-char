import type { Species } from '../../../types/character';
import { SPECIES_LIST, SPECIES } from '../../../data/species';

const SPECIES_INFO: Record<Species, { lore: string; abilities: string }> = {
  Terran: {
    lore: 'Tall, lanky descendants of a destroyed Earth. Scattered across stations and colonies, adaptable by necessity.',
    abilities: 'Adaptable: Unproficient skill checks use d8s instead of d10s. EVA d8.',
  },
  Florian: {
    lore: 'Tallest of the known sapients. Partially photosynthetic, with technology that seems designed rather than engineered.',
    abilities: 'Empathic Awareness: +1 die on Awareness checks; intuit emotional state on success. Weakness: Melee. EVA d6.',
  },
  Simulant: {
    lore: 'The only truly sentient AI in known space. Created by the Florians, some have developed a distaste for their designated roles.',
    abilities: 'Synthetic: Immune to Poisoned, Needled, Winded. No eating, breathing, or sleeping. Medicine uses Engineering. EVA d8.',
  },
  "K'thresh": {
    lore: 'Short-lived insectoid sapients. Urgency is a virtue; patience a luxury. Rigid hive society ruled by long-lived queens.',
    abilities: 'Winged: Fly freely, ignore difficult terrain and obstacles while airborne. Cannot benefit from cover while airborne. EVA d6.',
  },
  Keridan: {
    lore: 'Scale-covered hermits forged on volcanic, high-gravity worlds. Self-reliance and keeping promises are sacred.',
    abilities: 'Resistance: Kinetic (HP). Weakness: Energy (HP). Resilient: Grit Cap +1. EVA d10.',
  },
  Saurid: {
    lore: 'Large, amphibious sapients with reinforced shell-like structures. Split civilization between surface and depths.',
    abilities: 'Resistance: Melee. Living Fortress: Cannot be pushed/pulled; allies can use you as cover while you have shield charges. EVA d10.',
  },
};

interface Props {
  selected: Species | null;
  onSelect: (species: Species) => void;
}

export function WizardSpeciesStep({ selected, onSelect }: Props) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-crt-text-dim uppercase tracking-wider">Choose your species</p>
      {SPECIES_LIST.map((sp) => {
        const info = SPECIES_INFO[sp];
        const data = SPECIES[sp];
        const active = sp === selected;
        return (
          <button
            key={sp}
            type="button"
            onClick={() => onSelect(sp)}
            className={`w-full text-left px-3 py-2 border transition-colors ${
              active ? 'border-crt-amber bg-crt-panel-light' : 'border-crt-border active:bg-crt-panel-light'
            }`}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-crt-amber-bright font-bold">{sp}</span>
              <span className="text-xs text-crt-text-dim">EVA d{data.evaDie}</span>
            </div>
            <p className="text-xs text-crt-text-dim mt-1">{info.lore}</p>
            <p className="text-xs text-crt-amber mt-1">{info.abilities}</p>
          </button>
        );
      })}
    </div>
  );
}
