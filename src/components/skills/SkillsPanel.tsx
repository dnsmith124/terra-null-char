import type { CharacterProps } from '../../hooks/useCharacterTypes';
import { CrtPanel } from '../shared/CrtPanel';
import { SKILLS, SKILL_CATEGORIES, SKILL_DIE_TIERS, type SkillCategory } from '../../data/skills';

const ATTR_LABELS: Record<string, string> = { str: 'STR', agl: 'AGL', mnd: 'MND', vig: 'VIG' };

export function SkillsPanel({ character, update }: CharacterProps) {
  const setSkillLevel = (skillId: string, level: number) => {
    update('skills', { ...character.skills, [skillId]: level });
  };

  return (
    <div className="p-3 space-y-3">
      {SKILL_CATEGORIES.map((category) => (
        <CrtPanel key={category} title={category}>
          <div className="space-y-1">
            {SKILLS.filter((s) => s.category === category).map((skill) => (
              <SkillRow
                key={skill.id}
                name={skill.name}
                attribute={ATTR_LABELS[skill.attribute]}
                attributeValue={character.attributes[skill.attribute]}
                level={character.skills[skill.id] ?? 0}
                onLevelChange={(l) => setSkillLevel(skill.id, l)}
                category={category}
              />
            ))}
          </div>
        </CrtPanel>
      ))}
    </div>
  );
}

interface SkillRowProps {
  name: string;
  attribute: string;
  attributeValue: number;
  level: number;
  onLevelChange: (level: number) => void;
  category: SkillCategory;
}

function SkillRow({ name, attribute, attributeValue, level, onLevelChange, category }: SkillRowProps) {
  const isWeapons = category === 'Weapons';
  const maxLevel = isWeapons ? 1 : 4;
  const dieTier = isWeapons ? null : SKILL_DIE_TIERS[level];

  return (
    <div className="flex items-center gap-2 py-1">
      <span className="text-sm text-crt-text flex-1 truncate">{name}</span>
      {!isWeapons && (
        <span className="text-xs text-crt-text-dim bg-crt-bg px-1 rounded shrink-0">
          {attribute} {attributeValue}
        </span>
      )}
      <div className="flex gap-1 shrink-0">
        {Array.from({ length: maxLevel }, (_, i) => i + 1).map((pip) => (
          <button
            key={pip}
            type="button"
            onClick={() => onLevelChange(level === pip ? pip - 1 : pip)}
            className={`w-5 h-5 rounded-sm border transition-colors ${
              pip <= level
                ? 'bg-crt-amber border-crt-amber'
                : 'bg-transparent border-crt-border'
            }`}
          />
        ))}
      </div>
      {!isWeapons && (
        <span className="text-xs text-crt-amber-dim w-7 text-right shrink-0">{dieTier}</span>
      )}
      {!isWeapons && (
        <span className="text-xs text-crt-text-dim w-8 text-right shrink-0">
          {level > 0 ? `${attributeValue}${dieTier}` : ''}
        </span>
      )}
    </div>
  );
}
