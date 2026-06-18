import type { Character, RosterEntry } from '../types/character';

const ROSTER_KEY = 'terra-null-roster';
const ACTIVE_KEY = 'terra-null-active';
const CHAR_PREFIX = 'terra-null-char-';
const LEGACY_KEY = 'terra-null-character';

export function loadRoster(): RosterEntry[] {
  const raw = localStorage.getItem(ROSTER_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as RosterEntry[];
  } catch {
    return [];
  }
}

export function saveRoster(roster: RosterEntry[]): void {
  localStorage.setItem(ROSTER_KEY, JSON.stringify(roster));
}

export function getActiveId(): string | null {
  return localStorage.getItem(ACTIVE_KEY);
}

export function setActiveId(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id);
}

export function saveCharacter(character: Character): void {
  localStorage.setItem(CHAR_PREFIX + character.id, JSON.stringify(character));
  const roster = loadRoster();
  const idx = roster.findIndex((e) => e.id === character.id);
  const entry: RosterEntry = {
    id: character.id,
    name: character.name,
    class: character.class,
    level: character.level,
  };
  if (idx >= 0) {
    roster[idx] = entry;
  } else {
    roster.push(entry);
  }
  saveRoster(roster);
}

function migrateCharacterData(raw: Character): Character {
  const char = { ...raw };
  let migrated = false;

  if ((char.species as string) === 'Mantid') {
    char.species = "K'thresh";
    migrated = true;
  }
  if (!Array.isArray(char.traits)) {
    char.traits = [];
    migrated = true;
  }
  if (char.background === undefined) {
    char.background = '';
    migrated = true;
  }

  if (migrated) saveCharacter(char);
  return char;
}

export function loadCharacterById(id: string): Character | null {
  const raw = localStorage.getItem(CHAR_PREFIX + id);
  if (!raw) return null;
  try {
    return migrateCharacterData(JSON.parse(raw) as Character);
  } catch {
    return null;
  }
}

export function deleteCharacterData(id: string): void {
  localStorage.removeItem(CHAR_PREFIX + id);
  saveRoster(loadRoster().filter((e) => e.id !== id));
}

export function clearAllCharacters(): void {
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(CHAR_PREFIX)) keysToRemove.push(key);
  }
  for (const key of keysToRemove) {
    localStorage.removeItem(key);
  }
  localStorage.removeItem(ROSTER_KEY);
  localStorage.removeItem(ACTIVE_KEY);
  localStorage.removeItem(LEGACY_KEY);
}

export function migrateFromLegacy(): Character | null {
  const raw = localStorage.getItem(LEGACY_KEY);
  if (!raw) return null;
  try {
    const char = migrateCharacterData(JSON.parse(raw) as Character);
    saveCharacter(char);
    setActiveId(char.id);
    localStorage.removeItem(LEGACY_KEY);
    return char;
  } catch {
    localStorage.removeItem(LEGACY_KEY);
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
        if (!char.id || char.name === undefined || !char.species || !char.class) {
          reject(new Error('Invalid character file'));
          return;
        }
        resolve(migrateCharacterData(char));
      } catch {
        reject(new Error('Failed to parse character file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
