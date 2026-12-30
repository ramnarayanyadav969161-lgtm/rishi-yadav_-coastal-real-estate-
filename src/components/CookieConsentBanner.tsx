import React, { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';

interface CookieConsentBannerProps {
  forceOpen?: boolean;
  onCloseForceOpen?: () => void;
}

const STORAGE_KEY = 'rishi_yadav_cookie_consent';
const LEGACY_STORAGE_KEY = 'julian_mercer_cookie_consent';

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  forceOpen = false,
  onCloseForceOpen,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const existing =
        localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!existing) {
        const timer = window.setTimeout(() => setVisible(true), 450);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
    }
  }, [forceOpen]);

  const handleChoice = (choice: 'all' | 'essential') => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ preference: choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    if (onCloseForceOpen) onCloseForceOpen();
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 sm:bottom-5 z-50 px-3 pb-3 sm:px-6 pointer-events-none flex justify-center animate-fadeIn"
    >
      <div className="pointer-events-auto w-full max-w-2xl rounded-2xl sm:rounded-3xl bg-[#07152B]/96 backdrop-blur-xl text-white border border-[#F0C775]/40 shadow-[0_20px_60px_rgba(4,10,24,0.65)] p-4 sm:p-5 relative overflow-hidden">
        {/* Subtle gold top highlight line */}
        <div
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F0C775] to-transparent"
          aria-hidden="true"
        />

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Icon + Copy */}
          <div className="flex items-start gap-3 flex-1 min-w-0 pr-6 sm:pr-0">
            <div className="w-10 h-10 rounded-xl bg-[#F0C775]/15 border border-[#F0C775]/45 flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-5 h-5 text-[#F0C775]" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold text-white tracking-tight">
                  We Value Your Privacy
                </h3>
                <ShieldCheck className="w-3.5 h-3.5 text-[#F0C775] shrink-0" />
              </div>
              <p className="text-[11.5px] sm:text-xs text-white/78 leading-relaxed mt-1">
                We use cookies to remember your saved wishlist properties and deliver a seamless Santa Monica &amp; Barbara luxury browsing experience.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[11px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => handleChoice('all')}
              className="flex-1 sm:flex-none px-4 sm:px-5 py-2.5 rounded-full bg-[#F0C775] hover:bg-[#F5D48E] text-[#0A172B] text-[11px] sm:text-xs font-bold shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              Accept All Cookies
            </button>
          </div>
        </div>

        {/* Dismiss button */}
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          aria-label="Close cookie notice"
          className="absolute top-3 right-3 p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
