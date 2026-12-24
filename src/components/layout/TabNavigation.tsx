import type { TabId } from '../../types';

const TABS: { id: TabId; label: string; review?: boolean }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'timeseries', label: 'Trendy' },
  { id: 'profiles', label: 'Profile i Metodologia' },
  { id: 'review', label: 'Fejki roku 2026', review: true },
  { id: 'names', label: 'Komu najczęściej prostowano informacje', review: true },
];

interface Props {
  active: TabId;
  onChange: (tab: TabId) => void;
  showReview: boolean;
}

export default function TabNavigation({ active, onChange, showReview }: Props) {
  return (
    <nav className="border-b border-slate-200 bg-white sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex overflow-x-auto">
        {TABS.filter((tab) => !tab.review || showReview).map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-4 sm:px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              active === tab.id
                ? 'border-accent text-primary'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
