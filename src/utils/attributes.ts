import type { AttributeKey } from '../data/skills';

export function computeStandardAttributes(
  high: AttributeKey | null,
  bump: AttributeKey | null,
): Record<AttributeKey, number> {
  const attrs: Record<AttributeKey, number> = { str: 1, agl: 1, mnd: 1, vig: 1 };
  if (high) attrs[high] = 2;
  if (bump) attrs[bump] += 1;
  return attrs;
}

export function computeRandomAttributes(rolls: [number, number]): Record<AttributeKey, number> {
  const attrs: Record<AttributeKey, number> = { str: 1, agl: 1, mnd: 1, vig: 1 };
  const map: AttributeKey[] = ['str', 'agl', 'mnd', 'vig'];
  for (const roll of rolls) {
    attrs[map[roll - 1]] += 1;
  }
  return attrs;
}
