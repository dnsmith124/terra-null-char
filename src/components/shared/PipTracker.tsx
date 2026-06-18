interface PipTrackerProps {
  label: string;
  current: number;
  max: number;
  onChange: (value: number) => void;
  color?: 'amber' | 'green' | 'red';
}

const COLOR_MAP = {
  amber: { filled: 'bg-crt-amber', empty: 'bg-crt-border', text: 'text-crt-amber' },
  green: { filled: 'bg-crt-green', empty: 'bg-crt-border', text: 'text-crt-green' },
  red: { filled: 'bg-crt-red', empty: 'bg-crt-border', text: 'text-crt-red' },
};

export function PipTracker({ label, current, max, onChange, color = 'amber' }: PipTrackerProps) {
  const colors = COLOR_MAP[color];

  return (
    <div className="flex items-center gap-2">
      <span className={`text-xs uppercase tracking-wider ${colors.text} w-16 shrink-0`}>{label}</span>
      <button
        type="button"
        onClick={() => onChange(Math.max(0, current - 1))}
        className="w-7 h-7 flex items-center justify-center border border-crt-border text-crt-text-dim active:bg-crt-panel-light"
      >
        -
      </button>
      <div className="flex gap-1 flex-wrap flex-1 min-h-[20px]">
        {Array.from({ length: max }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i < current ? i : i + 1)}
            className={`w-5 h-5 rounded-sm transition-colors ${
              i < current ? colors.filled : colors.empty
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, current + 1))}
        className="w-7 h-7 flex items-center justify-center border border-crt-border text-crt-text-dim active:bg-crt-panel-light"
      >
        +
      </button>
      <span className={`text-xs ${colors.text} w-10 text-right`}>
        {current}/{max}
      </span>
    </div>
  );
}
