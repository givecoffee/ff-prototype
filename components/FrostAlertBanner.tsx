import { useState, useEffect } from 'react';
import type { FrostState } from '../types/frost';

interface FrostAlertBannerProps {
  frostState: FrostState;
  tempF: number;
}

const ALERT_STATES: FrostState[] = ['advisory', 'warning', 'hard-frost'];
const SESSION_KEY = 'firstfrost_banner_dismissed';

const BANNER_CONFIG: Record<string, { bg: string; text: string; label: string }> = {
  advisory: {
    bg: 'bg-amber-100 border-amber-300',
    text: 'text-amber-900',
    label: 'Frost Advisory',
  },
  warning: {
    bg: 'bg-orange-100 border-orange-400',
    text: 'text-orange-900',
    label: 'Frost Warning',
  },
  'hard-frost': {
    bg: 'bg-red-100 border-red-500',
    text: 'text-red-900',
    label: 'Hard Frost Alert',
  },
};

export function FrostAlertBanner({ frostState, tempF }: FrostAlertBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const wasDismissed = sessionStorage.getItem(SESSION_KEY) === frostState;
    setDismissed(wasDismissed);
  }, [frostState]);

  if (!ALERT_STATES.includes(frostState) || dismissed) return null;

  const config = BANNER_CONFIG[frostState];

  function handleDismiss() {
    sessionStorage.setItem(SESSION_KEY, frostState);
    setDismissed(true);
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`w-full border-b px-4 py-3 flex items-center justify-between ${config.bg} ${config.text}`}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold">{config.label}</span>
        <span className="text-sm">
          Current temp {tempF}°F — protect sensitive plants.
        </span>
      </div>
      <button
        onClick={handleDismiss}
        aria-label="Dismiss frost alert"
        className="ml-4 text-lg leading-none opacity-70 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current rounded"
      >
        ✕
      </button>
    </div>
  );
}
