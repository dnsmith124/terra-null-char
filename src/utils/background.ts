import type { Character } from '../types/character';
import type { BackgroundDef } from '../data/backgrounds';
import { BACKGROUNDS } from '../data/backgrounds';

const BACKGROUND_BLOCK_RE = /\n?\n?--- Background: [^\n]+ ---\n[\s\S]*?(?=\n\n--- Background: |$)/g;

export function formatBackgroundNotes(bgDef: BackgroundDef): string {
  return `--- Background: ${bgDef.name} ---\n${bgDef.narrativeHook}`;
}

export function stripBackgroundNotes(notes: string): string {
  return notes.replace(BACKGROUND_BLOCK_RE, '').trim();
}

export function swapBackgroundSkills(
  skills: Record<string, number>,
  prevBackgroundName: string,
  nextBackgroundName: string,
): Record<string, number> {
  const next = { ...skills };
  const prevBg = BACKGROUNDS.find((b) => b.name === prevBackgroundName);
  const nextBg = BACKGROUNDS.find((b) => b.name === nextBackgroundName);

  if (prevBg && next[prevBg.skillId] === 1) {
    next[prevBg.skillId] = 0;
  }
  if (nextBg && (next[nextBg.skillId] ?? 0) === 0) {
    next[nextBg.skillId] = 1;
  }
  return next;
}

export function applyBackgroundChange(
  char: Character,
  bgDef: BackgroundDef | null,
): Pick<Character, 'background' | 'skills' | 'notes'> {
  const prevName = char.background;
  const nextName = bgDef?.name ?? '';

  if (prevName === nextName) {
    return { background: char.background, skills: char.skills, notes: char.notes };
  }

  const skills = swapBackgroundSkills(char.skills, prevName, nextName);
  let notes = stripBackgroundNotes(char.notes);
  if (bgDef) {
    notes = notes ? `${notes}\n\n${formatBackgroundNotes(bgDef)}` : formatBackgroundNotes(bgDef);
  }

  return { background: nextName, skills, notes };
}
