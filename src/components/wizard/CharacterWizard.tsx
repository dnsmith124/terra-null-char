import { useEffect } from 'react';
import type { Character } from '../../types/character';
import { useWizardState, selectedSkillCount } from '../../hooks/useWizardState';
import { BACKGROUNDS } from '../../data/backgrounds';
import { swapBackgroundSkills } from '../../utils/background';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { BrandHeader } from '../shared/BrandHeader';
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
  showWelcome?: boolean;
  onImport?: () => void;
  importError?: string | null;
}

export function CharacterWizard({ open, onClose, onComplete, showWelcome = false, onImport, importError }: Props) {
  const { draft, step, updateDraft, setDraft, goNext, goBack, goTo, canProceed, reset, buildCharacter, totalSteps } =
    useWizardState();

  useBodyScrollLock(open);

  useEffect(() => {
    if (open) {
      reset();
      if (!showWelcome) goTo(1);
    }
  }, [open, reset, showWelcome, goTo]);

  if (!open) return null;

  const proceed = canProceed(step, draft);
  const isLast = step === totalSteps - 1;
  const isWelcome = step === 0;
  const stepIndex = step - 1;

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
      case 1:
        return <WizardClassStep selected={draft.class} onSelect={(c) => updateDraft('class', c)} />;
      case 2:
        return <WizardSpeciesStep selected={draft.species} onSelect={(s) => updateDraft('species', s)} />;
      case 3:
        return <WizardAttributesStep draft={draft} onUpdate={updateDraft} />;
      case 4:
        return <WizardBackgroundStep selected={draft.background} onSelect={handleBackgroundSelect} />;
      case 5:
        return (
          <WizardSkillsStep
            draft={draft}
            onToggleSkill={handleToggleSkill}
            selectedCount={selectedSkillCount(draft)}
          />
        );
      case 6:
        return <WizardKitStep credits={draft.startingCredits} onCreditsChange={(c) => updateDraft('startingCredits', c)} />;
      case 7:
        return (
          <WizardTraitsStep
            name={draft.name}
            traits={draft.traits}
            onNameChange={(n) => updateDraft('name', n)}
            onTraitsChange={(t) => updateDraft('traits', t)}
          />
        );
      case 8:
        return <WizardReviewStep draft={draft} />;
    }
  };

  return (
    <div className="fixed inset-0 z-100 flex flex-col bg-crt-bg">
      {isWelcome ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <BrandHeader />
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={goNext}
              className="px-6 py-3 text-sm uppercase tracking-wider text-crt-amber border border-crt-amber active:bg-crt-panel-light"
            >
              Create a Character
            </button>
            {onImport && (
              <button
                type="button"
                onClick={onImport}
                className="px-6 py-3 text-sm uppercase tracking-wider text-crt-text-dim border border-crt-border active:bg-crt-panel-light"
              >
                Import Character (JSON)
              </button>
            )}
          </div>
          {importError && (
            <p className="text-sm text-crt-red mt-4">{importError}</p>
          )}
        </div>
      ) : (
        <>
          <header className="px-3 py-2 border-b border-crt-border flex items-center justify-between shrink-0">
            <span className="text-xs uppercase tracking-wider text-crt-amber">New Character</span>
            {!showWelcome && (
              <button type="button" onClick={onClose} className="text-crt-text-dim active:text-crt-amber text-sm">
                &times;
              </button>
            )}
          </header>

          <div className="flex gap-0.5 px-2 py-1.5 border-b border-crt-border overflow-x-auto shrink-0">
            {STEP_LABELS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (i < stepIndex) goTo(i + 1);
                }}
                className={`px-2 py-0.5 text-[10px] uppercase tracking-wider shrink-0 border ${
                  i === stepIndex
                    ? 'border-crt-amber text-crt-amber bg-crt-panel-light'
                    : i < stepIndex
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
              onClick={step === 1 ? (showWelcome ? goBack : onClose) : goBack}
              className="flex-1 py-2 text-sm text-crt-text-dim border border-crt-border active:bg-crt-panel-light"
            >
              {step === 1 && !showWelcome ? 'Cancel' : 'Back'}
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
        </>
      )}
    </div>
  );
}
