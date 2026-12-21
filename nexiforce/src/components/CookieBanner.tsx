import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useCookieConsent } from "../contexts/cookieConsentContext";

export default function CookieBanner() {
  const { isReady, hasChosen, choose, isSettingsOpen, openSettings } = useCookieConsent();
  if (!isReady) return null;

  return (
    <>
      {!hasChosen && (
        <section
          aria-label="Cookie notice"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-card border border-line bg-white p-4 shadow-float sm:inset-x-auto sm:left-6 sm:max-w-md sm:p-5"
        >
          <p className="text-sm leading-relaxed text-ink-soft">
            <strong className="text-ink">No tracking on this site.</strong> With your permission, we can save an unfinished
            enquiry in your browser.{" "}
            <Link to="/cookie-policy" className="inline-link">Cookie Policy</Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-3">
            <button type="button" onClick={() => choose({ preferences: true })} className="btn btn-primary !min-h-[44px] !px-3 !py-2 !text-sm">
              Accept
            </button>
            <button type="button" onClick={() => choose({ preferences: false })} className="btn btn-outline !min-h-[44px] !px-3 !py-2 !text-sm">
              Reject
            </button>
            <button type="button" onClick={openSettings} className="btn col-span-2 !min-h-[36px] !px-3 !py-1 !text-sm text-brand hover:underline sm:col-span-1">
              Settings
            </button>
          </div>
        </section>
      )}
      {isSettingsOpen && <CookieSettings />}
    </>
  );
}

/** A native modal dialog: the browser handles focus trapping, Escape and restoring focus. */
function CookieSettings() {
  const { isEnabled, choose, closeSettings } = useCookieConsent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [preferences, setPreferences] = useState(() => isEnabled("preferences"));

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={closeSettings}
      onClick={(e) => e.target === e.currentTarget && closeSettings()}
      aria-labelledby="cookie-settings-title"
      className="m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-card bg-white p-0 text-ink shadow-float backdrop:bg-navy/70"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookie-settings-title" className="text-2xl font-bold tracking-tight">Cookie settings</h2>
          <button
            type="button"
            onClick={closeSettings}
            aria-label="Close cookie settings"
            className="-mr-2 -mt-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-ink-soft hover:bg-mist hover:text-ink"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 divide-y divide-line border-y border-line">
          <div className="flex items-start justify-between gap-5 py-5">
            <div>
              <h3 className="font-bold">Necessary</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">Remembers the choice you make here, so we do not ask on every visit.</p>
            </div>
            <p className="shrink-0 text-sm font-bold text-ink-soft">Always on</p>
          </div>

          <label className="flex cursor-pointer items-start justify-between gap-5 py-5">
            <span>
              <span className="block font-bold">Preferences</span>
              <span id="preferences-help" className="mt-1 block text-sm leading-relaxed text-ink-soft">
                Saves an unfinished enquiry in this browser so you can come back to it. Turning this off deletes the saved copy.
              </span>
            </span>
            <span className="relative mt-0.5 h-7 w-12 shrink-0">
              <input
                type="checkbox"
                role="switch"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
                aria-label="Preferences"
                aria-describedby="preferences-help"
                className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-full bg-[#7E8CA2] transition-colors checked:bg-brand"
              />
              <span aria-hidden="true" className="pointer-events-none absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
            </span>
          </label>

          <div className="flex items-start justify-between gap-5 py-5">
            <div>
              <h3 className="font-bold">Analytics and marketing</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">This site has no analytics, advertising or tracking tools.</p>
            </div>
            <p className="shrink-0 text-sm font-bold text-ink-soft">Not used</p>
          </div>
        </div>

        <button type="button" onClick={() => choose({ preferences })} className="btn btn-primary mt-6 w-full">
          Save settings
        </button>
      </div>
    </dialog>
  );
}
