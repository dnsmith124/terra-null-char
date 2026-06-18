import type { TraitCategory } from '../types/character';

export interface TraitDef {
  id: string;
  name: string;
  category: TraitCategory;
  description: string;
}

export const TRAIT_BONUS_DICE: Record<number, number> = {
  1: 1,
  2: 1,
  3: 2,
  4: 2,
  5: 3,
};

export const TRAIT_CATEGORIES: TraitCategory[] = ['Positive', 'Negative', 'Neutral'];

export const ADJACENT_CATEGORIES: Record<TraitCategory, TraitCategory[]> = {
  Positive: ['Neutral'],
  Negative: ['Neutral'],
  Neutral: ['Positive', 'Negative'],
};

export const TRAITS: TraitDef[] = [
  // Positive
  { id: 'kind-hearted', name: 'Kind-hearted', category: 'Positive', description: 'Always willing to help others and show compassion.' },
  { id: 'generous', name: 'Generous', category: 'Positive', description: 'Willing to share resources and help others without expecting anything in return.' },
  { id: 'loyal', name: 'Loyal', category: 'Positive', description: 'Faithful and devoted to friends, family, and causes.' },
  { id: 'honest', name: 'Honest', category: 'Positive', description: 'Always tells the truth and maintains integrity.' },
  { id: 'empathetic', name: 'Empathetic', category: 'Positive', description: 'Able to understand and share the feelings of others.' },
  { id: 'patient', name: 'Patient', category: 'Positive', description: 'Able to wait calmly and endure difficult situations without frustration.' },
  { id: 'optimistic', name: 'Optimistic', category: 'Positive', description: 'Always sees the positive side of things and expects good outcomes.' },
  { id: 'resourceful', name: 'Resourceful', category: 'Positive', description: 'Finds quick and clever ways to overcome difficulties.' },
  { id: 'dependable', name: 'Dependable', category: 'Positive', description: 'Can be relied upon to fulfill responsibilities and promises.' },
  { id: 'resilient', name: 'Resilient', category: 'Positive', description: 'Able to recover quickly from setbacks and maintain a positive attitude.' },
  { id: 'courageous', name: 'Courageous', category: 'Positive', description: 'Shows bravery and strength in the face of adversity.' },
  { id: 'considerate', name: 'Considerate', category: 'Positive', description: "Always mindful of others' needs and feelings, acting with kindness." },

  // Negative
  { id: 'greedy', name: 'Greedy', category: 'Negative', description: 'Always wanting more than one needs, often at the expense of others.' },
  { id: 'selfish', name: 'Selfish', category: 'Negative', description: "Concerned primarily with one's own needs and desires, often ignoring others." },
  { id: 'craven', name: 'Craven', category: 'Negative', description: 'Lacks courage and avoids taking risks or facing danger.' },
  { id: 'deceitful', name: 'Deceitful', category: 'Negative', description: 'Frequently lies and manipulates others for personal gain.' },
  { id: 'arrogant', name: 'Arrogant', category: 'Negative', description: 'Has an inflated sense of self-importance and looks down on others.' },
  { id: 'impatient', name: 'Impatient', category: 'Negative', description: 'Easily frustrated by delays or difficulties, often leading to rash actions.' },
  { id: 'vindictive', name: 'Vindictive', category: 'Negative', description: 'Holds grudges and seeks revenge for perceived wrongs.' },
  { id: 'stubborn', name: 'Stubborn', category: 'Negative', description: 'Unwilling to change opinions or adapt to new situations, often to their detriment.' },
  { id: 'petty', name: 'Petty', category: 'Negative', description: 'Concerned with trivial matters and inclined to hold grudges over insignificant issues.' },
  { id: 'jealous', name: 'Jealous', category: 'Negative', description: "Resentful of others' achievements or possessions, leading to feelings of envy." },
  { id: 'miserly', name: 'Miserly', category: 'Negative', description: 'Reluctant to spend money or share resources, often excessively frugal.' },
  { id: 'gossipy', name: 'Gossipy', category: 'Negative', description: 'Frequently engages in spreading rumors or talking about others behind their backs.' },
  { id: 'manipulative', name: 'Manipulative', category: 'Negative', description: 'Skilled at influencing others for personal gain, often using deceitful or underhanded tactics.' },

  // Neutral
  { id: 'pragmatic', name: 'Pragmatic', category: 'Neutral', description: 'Focused on practical solutions rather than ideals or emotions.' },
  { id: 'cautious', name: 'Cautious', category: 'Neutral', description: 'Tend to think things through, sometimes to a fault, and avoid unnecessary risk.' },
  { id: 'blunt', name: 'Blunt', category: 'Neutral', description: 'Usually speak plainly and directly, regardless of how you might be received.' },
  { id: 'ambitious', name: 'Ambitious', category: 'Neutral', description: 'Driven to achieve success and status, no matter the cost.' },
  { id: 'proud', name: 'Proud', category: 'Neutral', description: 'Places great value in your personal achievements and identity.' },
  { id: 'oblivious', name: 'Oblivious', category: 'Neutral', description: 'Frequently unaware of what others are thinking or feeling, though not out of malice.' },
  { id: 'private', name: 'Private', category: 'Neutral', description: 'Keeps thoughts and emotions guarded and values personal space and autonomy.' },
  { id: 'detached', name: 'Detached', category: 'Neutral', description: 'Keeps emotional distance from situations and people.' },
  { id: 'fastidious', name: 'Fastidious', category: 'Neutral', description: 'Pays close attention to detail, often to the point of obsession.' },
  { id: 'calculating', name: 'Calculating', category: 'Neutral', description: 'Thinks carefully and strategically, often several steps ahead.' },
  { id: 'idealistic', name: 'Idealistic', category: 'Neutral', description: 'Strongly believes in certain principles or ideas of how things should be.' },
  { id: 'skeptical', name: 'Skeptical', category: 'Neutral', description: "Tends to not take things at face value; constantly questions others' motives and claims." },
  { id: 'reckless', name: 'Reckless', category: 'Neutral', description: 'Tends to act quickly without fully understanding the full consequences.' },
];
