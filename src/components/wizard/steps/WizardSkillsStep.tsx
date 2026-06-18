import { SKILLS, type SkillCategory } from '../../../data/skills';
import { BACKGROUNDS } from '../../../data/backgrounds';
import type { WizardDraft } from '../../../types/wizard';

const CATEGORIES: SkillCategory[] = ['Social', 'Physical', 'Mental', 'Practical', 'Weapons'];

interface Props {
  draft: WizardDraft;
  onToggleSkill: (skillId: string) => void;
  selectedCount: number;
}

export function WizardSkillsStep({ draft, onToggleSkill, selectedCount }: Props) {
  const bgDef = BACKGROUNDS.find((b) => b.name === draft.background);
  const bgSkillId = bgDef?.skillId;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-crt-text-dim uppercase tracking-wider">Choose Skills</p>
        <span className={`text-sm shrink-0 ${selectedCount >= 7 ? 'text-crt-green' : 'text-crt-amber'}`}>
          {selectedCount} / 7
        </span>
      </div>
      <p className="text-[10px] text-crt-text-dim">
        Pick 7 proficiencies. At least 2 weapon skills recommended.
      </p>

      {CATEGORIES.map((cat) => {
        const skills = SKILLS.filter((s) => s.category === cat);
        return (
          <div key={cat}>
            <h3 className="text-xs text-crt-amber uppercase tracking-wider mb-1">{cat}</h3>
            <div className="space-y-0.5">
              {skills.map((skill) => {
                const level = draft.skills[skill.id] ?? 0;
                const active = level > 0;
                const isBgGranted = skill.id === bgSkillId;
                const disabled = !active && selectedCount >= 7;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    disabled={disabled && !active}
                    onClick={() => {
                      if (isBgGranted && active) return;
                      onToggleSkill(skill.id);
                    }}
                    className={`w-full text-left px-2 py-1 flex items-center gap-2 border ${
                      active
                        ? 'border-crt-amber bg-crt-panel-light'
                        : disabled
                          ? 'border-crt-border opacity-40'
                          : 'border-crt-border active:bg-crt-panel-light'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-sm shrink-0 ${active ? 'bg-crt-amber' : 'bg-crt-border'}`} />
                    <span className={`text-sm flex-1 ${active ? 'text-crt-amber' : 'text-crt-text-dim'}`}>
                      {skill.name}
                    </span>
                    {isBgGranted && (
                      <span className="text-[10px] text-crt-text-dim uppercase">bg</span>
                    )}
                    {skill.category !== 'Weapons' && (
                      <span className="text-[10px] text-crt-text-dim uppercase">{skill.attribute}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
