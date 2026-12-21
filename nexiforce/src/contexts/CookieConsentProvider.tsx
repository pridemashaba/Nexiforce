import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { CONSENT_VERSION, loadConsent, saveConsent, type CookieConsent, type OptionalCategory } from "../lib/cookieConsent";
import { clearDraft } from "../lib/enquiryDraft";
import { CookieConsentContext, type CookieConsentValue } from "./cookieConsentContext";

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  // Undefined until storage has been read, so prerendered HTML and the first client render match.
  const [consent, setConsent] = useState<CookieConsent | null | undefined>(undefined);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser storage is only readable after hydration
    setConsent(loadConsent());
  }, []);

  const choose = useCallback((choice: Record<OptionalCategory, boolean>) => {
    const next: CookieConsent = { ...choice, timestamp: Date.now(), version: CONSENT_VERSION };
    saveConsent(next);
    if (!next.preferences) clearDraft();
    setConsent(next);
    setIsSettingsOpen(false);
  }, []);

  const value = useMemo<CookieConsentValue>(
    () => ({
      isReady: consent !== undefined,
      hasChosen: Boolean(consent),
      isEnabled: (category) => consent?.[category] === true,
      choose,
      isSettingsOpen,
      openSettings: () => setIsSettingsOpen(true),
      closeSettings: () => setIsSettingsOpen(false),
    }),
    [consent, choose, isSettingsOpen]
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}
