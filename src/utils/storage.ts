import type { Character } from '../types/character';

const STORAGE_KEY = 'terra-null-character';

export function saveCharacter(character: Character): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(character));
}

export function loadCharacter(): Character | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Character;
  } catch {
    return null;
  }
}

export function exportCharacter(character: Character): void {
  const blob = new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${character.name || 'character'}.terra-null.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importCharacter(file: File): Promise<Character> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const char = JSON.parse(reader.result as string) as Character;
        if (!char.id || !char.name === undefined || !char.species || !char.class) {
          reject(new Error('Invalid character file'));
          return;
        }
        resolve(char);
      } catch {
        reject(new Error('Failed to parse character file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
