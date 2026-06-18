export type TabId = 'combat' | 'gear' | 'skills' | 'abilities';

interface Tab {
  id: TabId;
  label: string;
}

const TABS: Tab[] = [
  { id: 'combat', label: 'COMBAT' },
  { id: 'gear', label: 'GEAR' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'abilities', label: 'ABILITIES' },
];

interface TabBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <nav className="flex border-t-2 border-crt-border bg-crt-bg shrink-0">
      {TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 py-3 text-xs tracking-widest transition-colors ${
              isActive
                ? 'text-crt-amber border-t-2 border-crt-amber -mt-[2px] crt-glow bg-crt-panel'
                : 'text-crt-text-dim active:bg-crt-panel-light'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
