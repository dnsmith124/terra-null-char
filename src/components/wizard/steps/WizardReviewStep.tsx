import type { WizardDraft } from '../../../types/wizard';
import { SPECIES } from '../../../data/species';
import { getSkillName } from '../../../data/skills';
import { getMaxHp, getMvmt, getInitiative, getGritCap, getEvaDie } from '../../../utils/derivedStats';
import type { Character } from '../../../types/character';

interface Props {
  draft: WizardDraft;
}

export function WizardReviewStep({ draft }: Props) {
  const attrs = draft.attributes;
  const species = draft.species!;
  const speciesData = SPECIES[species];

  const preview: Character = {
    id: '',
    name: draft.name,
    species,
    class: draft.class!,
    level: 1,
    attributes: { ...attrs },
    currentHp: 0,
    currentShieldCharges: 0,
    currentGrit: 0,
    gritCapReduction: 0,
    activeStatusEffects: [],
    resistances: [...speciesData.autoResistances],
    equipment: {
      jumpsuit: null,
      helmet: null,
      special: null,
      weapon: null,
      shieldGenerator: null,
      packSlots: 4,
      beltSlots: 2,
    },
    packItems: [],
    toolbeltItems: [],
    skills: draft.skills,
    signatureMechanic: { name: '', description: '' },
    abilities: [],
    classResourceName: '',
    classResourceMax: 0,
    classResourceCurrent: 0,
    wounds: [],
    credits: draft.startingCredits,
    notes: '',
    traits: draft.traits,
    background: draft.background,
  };

  const proficientSkills = Object.entries(draft.skills)
    .filter(([, v]) => v > 0)
    .map(([id]) => getSkillName(id));

  return (
    <div className="space-y-3">
      <p className="text-xs text-crt-text-dim uppercase tracking-wider">Review your character</p>

      <div className="border border-crt-border p-2 space-y-2">
        <div className="text-center">
          <span className="text-xl text-crt-amber-bright crt-glow uppercase tracking-wider">
            {draft.name || 'UNNAMED'}
          </span>
        </div>
        <div className="grid grid-cols-3 text-center text-sm">
          <div>
            <span className="text-xs text-crt-text-dim block">Species</span>
            <span className="text-crt-amber">{species}</span>
          </div>
          <div>
            <span className="text-xs text-crt-text-dim block">Class</span>
            <span className="text-crt-amber">{draft.class}</span>
          </div>
          <div>
            <span className="text-xs text-crt-text-dim block">Level</span>
            <span className="text-crt-amber">1</span>
          </div>
        </div>
      </div>

      <div className="border border-crt-border p-2">
        <h3 className="text-xs text-crt-text-dim uppercase mb-1">Attributes</h3>
        <div className="grid grid-cols-4 text-center">
          {(['str', 'agl', 'mnd', 'vig'] as const).map((k) => (
            <div key={k}>
              <span className="text-xs text-crt-text-dim uppercase block">{k}</span>
              <span className="text-lg text-crt-amber-bright">{attrs[k]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-crt-border p-2">
        <h3 className="text-xs text-crt-text-dim uppercase mb-1">Derived Stats</h3>
        <div className="grid grid-cols-2 gap-1 text-sm">
          <div className="flex justify-between">
            <span className="text-crt-text-dim">HP</span>
            <span className="text-crt-amber">{getMaxHp(preview)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-crt-text-dim">MVMT</span>
            <span className="text-crt-amber">{getMvmt(preview)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-crt-text-dim">Initiative</span>
            <span className="text-crt-amber">{getInitiative(preview)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-crt-text-dim">Grit Cap</span>
            <span className="text-crt-amber">{getGritCap(preview)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-crt-text-dim">EVA Die</span>
            <span className="text-crt-amber">d{getEvaDie(preview)}</span>
          </div>
        </div>
      </div>

      {draft.background && (
        <div className="border border-crt-border p-2">
          <h3 className="text-xs text-crt-text-dim uppercase mb-1">Background</h3>
          <span className="text-sm text-crt-amber">{draft.background}</span>
        </div>
      )}

      <div className="border border-crt-border p-2">
        <h3 className="text-xs text-crt-text-dim uppercase mb-1">Skills ({proficientSkills.length})</h3>
        <div className="flex flex-wrap gap-1">
          {proficientSkills.map((name) => (
            <span key={name} className="text-xs px-1.5 py-0.5 bg-crt-amber/10 text-crt-amber rounded">
              {name}
            </span>
          ))}
        </div>
      </div>

      {draft.traits.length > 0 && (
        <div className="border border-crt-border p-2">
          <h3 className="text-xs text-crt-text-dim uppercase mb-1">Traits</h3>
          {draft.traits.map((t) => (
            <div key={t.id} className="text-sm">
              <span className="text-crt-amber-bright">{t.name}</span>
              <span className="text-xs text-crt-text-dim ml-1">({t.category})</span>
            </div>
          ))}
        </div>
      )}

      {draft.startingCredits > 0 && (
        <div className="border border-crt-border p-2">
          <h3 className="text-xs text-crt-text-dim uppercase mb-1">Credits</h3>
          <span className="text-sm text-crt-amber">¤{draft.startingCredits}</span>
        </div>
      )}
    </div>
  );
}
