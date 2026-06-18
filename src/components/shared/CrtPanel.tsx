import { useState, type ReactNode } from 'react';

interface CrtPanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
  color?: 'amber' | 'green';
}

export function CrtPanel({ title, children, className = '', color = 'amber' }: CrtPanelProps) {
  const [expanded, setExpanded] = useState(true);
  const borderColor = color === 'green' ? 'border-crt-green-dim' : 'border-crt-border-light';
  const titleColor = color === 'green' ? 'text-crt-green crt-glow-green' : 'text-crt-amber crt-glow';

  return (
    <div className={`border ${borderColor} bg-crt-panel rounded-sm ${className}`}>
      {title && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className={`w-full flex items-center justify-between px-3 py-1.5 ${!expanded ? '' : `border-b ${borderColor}`} ${titleColor} text-xs uppercase tracking-widest text-left`}
        >
          <span>{title}</span>
          <span className="text-[10px]">{expanded ? '▼' : '▶'}</span>
        </button>
      )}
      {expanded && <div className="p-3">{children}</div>}
    </div>
  );
}
