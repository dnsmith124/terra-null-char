import { useState, useCallback } from 'react';
import type { Character } from '../types/character';
import type { WizardDraft } from '../types/wizard';
import { SKILLS } from '../data/skills';
import { buildCharacterFromWizard } from '../utils/characterFactory';

const TOTAL_STEPS = 9;

export type { WizardDraft };

function createDraft(): WizardDraft {
  const skills: Record<string, number> = {};
  for (const skill of SKILLS) skills[skill.id] = 0;

  return {
    class: null,
    species: null,
    attributeMethod: null,
    attributes: { str: 1, agl: 1, mnd: 1, vig: 1 },
    standardHighAttr: null,
    standardBumpAttr: null,
    randomRolls: null,
    background: '',
    skills,
    startingCredits: 0,
    traits: [],
    name: '',
  };
}

export function selectedSkillCount(draft: WizardDraft): number {
  return Object.values(draft.skills).filter((v) => v > 0).length;
}

export function useWizardState() {
  const [draft, setDraft] = useState(createDraft);
  const [step, setStep] = useState(0);

  const updateDraft = useCallback(<K extends keyof WizardDraft>(key: K, value: WizardDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }, []);

  const goNext = useCallback(() => setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1)), []);
  const goBack = useCallback(() => setStep((s) => Math.max(s - 1, 0)), []);
  const goTo = useCallback((s: number) => setStep(s), []);

  const canProceed = useCallback((s: number, d: WizardDraft): boolean => {
    switch (s) {
      case 0: return true;
      case 1: return d.class !== null;
      case 2: return d.species !== null;
      case 3: {
        if (d.attributeMethod === 'standard') return d.standardHighAttr !== null && d.standardBumpAttr !== null;
        if (d.attributeMethod === 'random') return d.randomRolls !== null;
        return false;
      }
      case 4: return true;
      case 5: return selectedSkillCount(d) >= 7;
      case 6: return true;
      case 7: return d.name.trim().length > 0 && d.traits.length >= 2;
      case 8: return true;
      default: return false;
    }
  }, []);

  const reset = useCallback(() => {
    setDraft(createDraft());
    setStep(0);
  }, []);

  const buildCharacter = useCallback((d: WizardDraft): Character => buildCharacterFromWizard(d), []);

  return {
    draft,
    step,
    updateDraft,
    setDraft,
    goNext,
    goBack,
    goTo,
    canProceed,
    reset,
    buildCharacter,
    totalSteps: TOTAL_STEPS,
  };
}
