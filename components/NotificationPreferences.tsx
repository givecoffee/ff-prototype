import { useState } from 'react';
import type { FrostState } from '../types/frost';

interface AlertPreference {
  state: FrostState;
  label: string;
  description: string;
  enabled: boolean;
}

const DEFAULT_PREFS: AlertPreference[] = [
  {
    state: 'watch',
    label: 'Frost watch',
    description: 'Conditions may develop within 48 hours.',
    enabled: false,
  },
  {
    state: 'advisory',
    label: 'Frost advisory',
    description: 'Frost is likely. Sensitive plants at risk.',
    enabled: true,
  },
  {
    state: 'warning',
    label: 'Frost warning',
    description: 'Sub-freezing temps expected. Act tonight.',
    enabled: true,
  },
  {
    state: 'hard-frost',
    label: 'Hard frost alert',
    description: 'Temperatures at or below 28°F. Critical.',
    enabled: true,
  },
];

const STORAGE_KEY = 'firstfrost_notif_prefs';

function loadPrefs(): AlertPreference[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AlertPreference[];
  } catch { /* ignore */ }
  return DEFAULT_PREFS;
}

export function NotificationPreferences() {
  const [prefs, setPrefs] = useState<AlertPreference[]>(loadPrefs);

  function toggle(state: FrostState) {
    setPrefs(prev => {
      const next = prev.map(p =>
        p.state === state ? { ...p, enabled: !p.enabled } : p
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  return (
    <div className="space-y-3 p-1">
      <p className="text-sm text-stone-500">
        Choose which frost states trigger the in-app alert banner.
      </p>
      <ul className="space-y-2" role="list">
        {prefs.map(pref => (
          <li key={pref.state} className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-stone-800">{pref.label}</p>
              <p className="text-xs text-stone-500">{pref.description}</p>
            </div>
            <button
              role="switch"
              aria-checked={pref.enabled}
              aria-label={`Toggle ${pref.label}`}
              onClick={() => toggle(pref.state)}
              className={`mt-0.5 relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                pref.enabled ? 'bg-emerald-600' : 'bg-stone-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                  pref.enabled ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
