import {useEffect, useState} from 'react';

interface PrivacyNoticeProps {
  onOpenPrivacy: () => void;
}

const CONSENT_STORAGE_KEY = 'gk_privacy_consent_v1';

export function PrivacyNotice({onOpenPrivacy}: PrivacyNoticeProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleAccept = (mode: 'essential' | 'all') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, mode);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-3 right-3 left-3 z-30 mx-auto max-w-4xl rounded border border-white/15 bg-[#0B1120]/95 px-4 py-3 text-xs text-slate-200 shadow-lg backdrop-blur sm:bottom-4"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="leading-relaxed">
          This site uses essential browser storage to remember your preferences and support
          analytics-ready navigation.{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="cursor-pointer font-medium text-[#C89B3C] underline underline-offset-2 hover:text-[#DFB963]"
          >
            Read Privacy Policy
          </button>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleAccept('essential')}
            className="cursor-pointer rounded border border-white/20 px-3 py-1.5 font-medium text-slate-200 transition-colors hover:border-white/40"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleAccept('all')}
            className="cursor-pointer rounded bg-[#C89B3C] px-3 py-1.5 font-semibold text-[#0F172A] transition-colors hover:bg-[#DFB963]"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
