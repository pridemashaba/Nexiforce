"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, BarChart3, Megaphone, SlidersHorizontal, X, CheckCircle2 } from "lucide-react";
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
          className="fixed inset-0 z-[1000] flex items-end justify-center pb-6 sm:pb-8 md:items-center md:justify-center md:pb-0 lg:static lg:h-full lg:w-full lg:flex lg:items-center lg:justify-center"
          aria-modal="true"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="fixed inset-0 bg-black/40 sm:backdrop-blur-sm lg:hidden" onClick={() => setShowBanner(false)} aria-hidden="true" />
          <div className="relative w-full sm:w-[92%] sm:max-w-md lg:w-auto lg:max-w-none lg:bg-transparent lg:shadow-none">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xl relative lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
              <button
                onClick={() => setShowBanner(false)}
                className="absolute right-4 top-4 p-2 rounded-md text-slate-400 hover:text-navy hover:bg-slate-100 transition touch-target"
                aria-label="Close cookie notice"
              >
                <X size={20} />
              </button>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 text-brand shrink-0" size={24} />
                <div>
                  <h2 className="text-lg font-bold text-navy">Cookie preferences</h2>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    We use cookies to make our site work, analyse traffic, and improve your experience. You can choose which
                    categories to allow. Necessary cookies are always on.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {Object.entries(CATEGORY_LABELS).map(([key, cat]) => {
                  const category = key as CookieCategory;
                  const enabled = isEnabled(category);
                  return (
                    <div
                      key={category}
                      className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50/50"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-navy">{cat.title}</span>
                          <span className="mt-1 text-xs text-slate-500 leading-relaxed">{cat.description}</span>
                        </div>
                        {cat.optional ? (
                          <button
                            onClick={() => toggleCategory(category)}
                            className="relative w-10 h-5 rounded-full border border-slate-300 bg-slate-200 transition focus:outline-none focus:ring-2 focus:ring-brand touch-target"
                            aria-checked={enabled}
                            aria-label={`${cat.title}: ${enabled ? "on" : "off"}`}
                          >
                            <span
                              className={`block h-3 w-3 rounded-full ${enabled ? "bg-brand" : "bg-white"} transition ${
                                enabled ? "translate-x-4" : "translate-x-1"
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
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={rejectOptionalAndClose}
                  className="flex-1 sm:w-auto rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-slate-50 transition"
                >
                  Reject Optional Cookies
                </button>
                <button
                  onClick={() => setOpenSettings(true)}
                  className="hidden sm:inline-block rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-slate-50 transition"
                >
                  Manage Preferences
                </button>
                <button
                  onClick={acceptAllAndClose}
                  className="flex-1 sm:w-auto rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition shadow-lg shadow-brand/25"
                >
                  Accept All Cookies
                </button>
              </div>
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
          <div
            className="fixed inset-0"
            onClick={() => setOpenSettings(false)}
            aria-hidden="true"
          />
          <div className="relative w-full sm:w-[92%] sm:max-w-2xl bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xl max-h-[90vh] flex flex-col">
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
                const Icon =
                  category === "necessary" ? ShieldCheck :
                  category === "analytics" ? BarChart3 :
                  category === "marketing" ? Megaphone :
                  SlidersHorizontal;
                return (
                  <div key={category} className="p-4 rounded-xl border border-slate-200 bg-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <Icon className={enabled ? "text-brand" : "text-slate-400"} size={20} />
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
