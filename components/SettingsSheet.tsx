import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { LocationSettings } from './LocationSettings';
import { NotificationPreferences } from './NotificationPreferences';
import type { Coordinates } from '../hooks/useLocation';

type SettingsTab = 'location' | 'notifications';

interface SettingsSheetProps {
  currentCoords: Coordinates;
  onLocationSave: (coords: Coordinates) => void;
  trigger: React.ReactNode;
}

export function SettingsSheet({ currentCoords, onLocationSave, trigger }: SettingsSheetProps) {
  const [tab, setTab] = useState<SettingsTab>('location');

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />

        <Dialog.Content
          className="fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl bg-white shadow-xl focus:outline-none"
          aria-describedby="settings-desc"
        >
          <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-stone-200" />

          <div className="px-5 pt-4 pb-2 flex items-center justify-between">
            <Dialog.Title className="text-base font-semibold text-stone-900">
              Settings
            </Dialog.Title>
            <Dialog.Close
              className="rounded p-1 text-stone-400 hover:text-stone-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              aria-label="Close settings"
            >
              ✕
            </Dialog.Close>
          </div>

          <p id="settings-desc" className="sr-only">
            Location and notification preferences for FirstFrost.
          </p>

          <div className="flex border-b border-stone-100 px-5">
            {(['location', 'notifications'] as SettingsTab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`mr-6 pb-2 text-sm font-medium capitalize transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                  tab === t
                    ? 'border-b-2 border-emerald-600 text-emerald-700'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="px-5 py-4 max-h-[60vh] overflow-y-auto">
            {tab === 'location' ? (
              <LocationSettings
                currentCoords={currentCoords}
                onSave={coords => {
                  onLocationSave(coords);
                }}
              />
            ) : (
              <NotificationPreferences />
            )}
          </div>

          <div className="h-safe-area-inset-bottom" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
