import { useEffect } from 'react';
import type { Character } from '../../types/character';
import { useWizardState, selectedSkillCount } from '../../hooks/useWizardState';
import { BACKGROUNDS } from '../../data/backgrounds';
import { swapBackgroundSkills } from '../../utils/background';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { WizardClassStep } from './steps/WizardClassStep';
import { WizardSpeciesStep } from './steps/WizardSpeciesStep';
import { WizardAttributesStep } from './steps/WizardAttributesStep';
import { WizardBackgroundStep } from './steps/WizardBackgroundStep';
import { WizardSkillsStep } from './steps/WizardSkillsStep';
import { WizardKitStep } from './steps/WizardKitStep';
import { WizardTraitsStep } from './steps/WizardTraitsStep';
import { WizardReviewStep } from './steps/WizardReviewStep';

const STEP_LABELS = ['Class', 'Species', 'Attrs', 'Background', 'Skills', 'Kit', 'Traits', 'Review'];

interface Props {
  open: boolean;
  onClose: () => void;
  onComplete: (character: Character) => void;
}

export function CharacterWizard({ open, onClose, onComplete }: Props) {
  const { draft, step, updateDraft, setDraft, goNext, goBack, goTo, canProceed, reset, buildCharacter, totalSteps } =
    useWizardState();

  useBodyScrollLock(open);

  useEffect(() => {
    if (open) reset();
  }, [open, reset]);

  if (!open) return null;

  const proceed = canProceed(step, draft);
  const isLast = step === totalSteps - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete(buildCharacter(draft));
    } else {
      goNext();
    }
  };

  const handleBackgroundSelect = (name: string) => {
    setDraft((d) => ({
      ...d,
      background: name,
      skills: swapBackgroundSkills(d.skills, d.background, name),
    }));
  };

  const handleToggleSkill = (skillId: string) => {
    const bgDef = BACKGROUNDS.find((b) => b.name === draft.background);
    if (bgDef && bgDef.skillId === skillId && draft.skills[skillId] > 0) return;

    const current = draft.skills[skillId] ?? 0;
    const next = current > 0 ? 0 : 1;
    setDraft((d) => ({ ...d, skills: { ...d.skills, [skillId]: next } }));
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return <WizardClassStep selected={draft.class} onSelect={(c) => updateDraft('class', c)} />;
      case 1:
        return <WizardSpeciesStep selected={draft.species} onSelect={(s) => updateDraft('species', s)} />;
      case 2:
        return <WizardAttributesStep draft={draft} onUpdate={updateDraft} />;
      case 3:
        return <WizardBackgroundStep selected={draft.background} onSelect={handleBackgroundSelect} />;
      case 4:
        return (
          <WizardSkillsStep
            draft={draft}
            onToggleSkill={handleToggleSkill}
            selectedCount={selectedSkillCount(draft)}
          />
        );
      case 5:
        return <WizardKitStep credits={draft.startingCredits} onCreditsChange={(c) => updateDraft('startingCredits', c)} />;
      case 6:
        return (
          <WizardTraitsStep
            name={draft.name}
            traits={draft.traits}
            onNameChange={(n) => updateDraft('name', n)}
            onTraitsChange={(t) => updateDraft('traits', t)}
          />
        );
      case 7:
        return <WizardReviewStep draft={draft} />;
    }
  };

  return (
    <div className="fixed inset-0 z-100 flex flex-col bg-crt-bg">
      <header className="px-3 py-2 border-b border-crt-border flex items-center justify-between shrink-0">
        <span className="text-xs uppercase tracking-wider text-crt-amber">New Character</span>
        <button type="button" onClick={onClose} className="text-crt-text-dim active:text-crt-amber text-sm">
          &times;
        </button>
      </header>

      <div className="flex gap-0.5 px-2 py-1.5 border-b border-crt-border overflow-x-auto shrink-0">
        {STEP_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              if (i < step) goTo(i);
            }}
            className={`px-2 py-0.5 text-[10px] uppercase tracking-wider shrink-0 border ${
              i === step
                ? 'border-crt-amber text-crt-amber bg-crt-panel-light'
                : i < step
                  ? 'border-crt-border text-crt-text-dim'
                  : 'border-crt-border text-crt-text-dim opacity-40'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-y-auto p-3">{renderStep()}</main>

      <footer className="px-3 py-2 border-t border-crt-border flex gap-2 shrink-0">
        <button
          type="button"
          onClick={step === 0 ? onClose : goBack}
          className="flex-1 py-2 text-sm text-crt-text-dim border border-crt-border active:bg-crt-panel-light"
        >
          {step === 0 ? 'Cancel' : 'Back'}
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!proceed}
          className={`flex-1 py-2 text-sm border ${
            proceed
              ? 'border-crt-amber text-crt-amber active:bg-crt-panel-light'
              : 'border-crt-border text-crt-text-dim opacity-40'
          }`}
        >
          {isLast ? 'Create Character' : 'Next'}
        </button>
      </footer>
    </div>
  );
}
