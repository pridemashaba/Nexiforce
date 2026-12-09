"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal, X, CheckCircle2 } from "lucide-react";
import { useCookieConsent } from "../contexts/CookieConsentContext";
import { CATEGORY_LABELS, type CookieCategory } from "../lib/cookieConsent";

export default function CookieBanner() {
  const { hasConsented, isReady, acceptAll, rejectOptional, updateCategory, savePreferences, isEnabled } =
    useCookieConsent();
  const [openSettings, setOpenSettings] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  const acceptAllAndClose = () => {
    acceptAll();
    setShowBanner(false);
  };

  const rejectOptionalAndClose = () => {
    rejectOptional();
    setShowBanner(false);
  };

  useEffect(() => {
    if (isReady && !hasConsented) {
      setShowBanner(true);
    }

    const onOpenSettings = () => setOpenSettings(true);
    window.addEventListener("nexiforce:open-cookie-settings", onOpenSettings);
    return () => window.removeEventListener("nexiforce:open-cookie-settings", onOpenSettings);
  }, [isReady, hasConsented]);

  if (!isReady || (!showBanner && !openSettings)) return null;

  const toggleCategory = (category: CookieCategory) => {
    updateCategory(category, !isEnabled(category));
  };

  return (
    <>
      {showBanner && (
        <div
          className="fixed z-[1000] left-1/2 -translate-x-1/2 bottom-5 md:bottom-8 w-full max-w-[1320px] px-4 sm:px-6 [padding-bottom:max(4px,env(safe-area-inset-bottom))]"
          aria-modal="true"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl p-4 sm:p-5 flex flex-wrap items-center gap-2 sm:gap-4">
            {/* Heading + brand */}
            <div className="flex flex-col items-start gap-1 shrink-0">
              <h3 className="text-[10px] sm:text-xs font-bold text-navy leading-tight">Your Privacy Matters</h3>
              <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-brand">NEXIFORCE</span>
            </div>

            {/* Description */}
            <p className="flex-1 min-w-0 text-[10px] sm:text-xs text-slate-600 leading-relaxed">
              We use cookies to improve your browsing experience, analyse website traffic and understand how visitors
              use our website.
            </p>

            {/* Button row */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={acceptAllAndClose}
                className="whitespace-nowrap min-w-[88px] rounded-xl bg-brand px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-white hover:bg-blue-600 transition shadow-lg shadow-brand/25 touch-target"
              >
                Accept All
              </button>
              <button
                onClick={rejectOptionalAndClose}
                className="whitespace-nowrap min-w-[88px] rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-navy hover:bg-slate-50 transition touch-target"
              >
                Reject Optional
              </button>
              <button
                onClick={() => setOpenSettings(true)}
                className="whitespace-nowrap min-w-[88px] rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-navy hover:bg-slate-50 transition touch-target"
              >
                Cookie Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {openSettings && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 sm:p-6"
          aria-modal="true"
          role="dialog"
          aria-label="Cookie settings"
        >
          <div className="fixed inset-0" onClick={() => setOpenSettings(false)} aria-hidden="true" />
          <div className="relative w-full max-w-2xl sm:w-[92%] bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-navy">Manage cookie preferences</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Choose which optional cookie categories to allow. Necessary cookies are always on.
                </p>
              </div>
              <button
                onClick={() => setOpenSettings(false)}
                className="p-2 rounded-md text-slate-400 hover:text-navy hover:bg-slate-100 transition touch-target"
                aria-label="Close cookie settings"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex-1 overflow-y-auto space-y-4 pb-2">
              {Object.entries(CATEGORY_LABELS).map(([key, cat]) => {
                const category = key as CookieCategory;
                const enabled = isEnabled(category);
                return (
                  <div key={category} className="p-4 rounded-xl border border-slate-200 bg-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <SlidersHorizontal className={enabled ? "text-brand" : "text-slate-400"} size={20} />
                            <span className="text-sm font-semibold text-navy">{cat.title}</span>
                          </div>
                          <p className="mt-1 text-sm text-slate-500 leading-relaxed">{cat.description}</p>
                        </div>
                        {cat.optional ? (
                          <button
                            onClick={() => toggleCategory(category)}
                            className="relative w-12 h-6 rounded-full border border-slate-300 bg-slate-200 transition focus:outline-none focus:ring-2 focus:ring-brand touch-target"
                            aria-checked={enabled}
                            aria-label={`${cat.title}: ${enabled ? "on" : "off"}`}
                          >
                            <span
                              className={`block h-4 w-4 rounded-full ${enabled ? "bg-brand" : "bg-white"} transition ${
                                enabled ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50/50 px-2 py-0.5 rounded">
                            <CheckCircle2 size={12} /> Always on
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={() => {
                  savePreferences();
                  setOpenSettings(false);
                }}
                className="flex-1 sm:w-auto rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-slate-50 transition"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  acceptAll();
                  setOpenSettings(false);
                }}
                className="flex-1 sm:w-auto rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition shadow-lg shadow-brand/25"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
