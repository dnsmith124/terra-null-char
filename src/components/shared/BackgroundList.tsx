import { BACKGROUNDS } from '../../data/backgrounds';
import { getSkillName } from '../../data/skills';

interface BackgroundListProps {
  selected: string;
  onSelect: (name: string) => void;
  showClear?: boolean;
}

export function BackgroundList({ selected, onSelect, showClear = false }: BackgroundListProps) {
  return (
    <div className="space-y-2">
      {showClear && selected && (
        <button
          type="button"
          onClick={() => onSelect('')}
          className="text-xs text-crt-text-dim underline"
        >
          Clear selection
        </button>
      )}
      {BACKGROUNDS.map((bg) => {
        const active = bg.name === selected;
        return (
          <button
            key={bg.id}
            type="button"
            onClick={() => onSelect(bg.name)}
            className={`w-full text-left px-3 py-2 border transition-colors ${
              active ? 'border-crt-amber bg-crt-panel-light' : 'border-crt-border active:bg-crt-panel-light'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm text-crt-amber-bright font-bold">{bg.name}</span>
              <span className="text-[10px] uppercase px-1.5 py-0.5 bg-crt-amber/10 text-crt-amber rounded">
                {getSkillName(bg.skillId)}
              </span>
              {active && showClear === false && (
                <span className="text-xs text-crt-green ml-auto">&#10003;</span>
              )}
            </div>
            <p className="text-xs text-crt-text-dim mt-1">{bg.description}</p>
            <p className="text-xs text-crt-text-dim mt-1 italic">{bg.narrativeHook}</p>
          </button>
        );
      })}
    </div>
  );
}
