import { createContext, useContext } from "react";
import type { OptionalCategory } from "../lib/cookieConsent";

export interface CookieConsentValue {
  /** False until the stored choice has been read in the browser. */
  isReady: boolean;
  hasChosen: boolean;
  isEnabled: (category: OptionalCategory) => boolean;
  choose: (choice: Record<OptionalCategory, boolean>) => void;
  isSettingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
}

export const CookieConsentContext = createContext<CookieConsentValue | null>(null);

export function useCookieConsent() {
  const value = useContext(CookieConsentContext);
  if (!value) throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  return value;
}
