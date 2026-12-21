/**
 * This site has one optional use of browser storage: remembering an unfinished
 * enquiry. It has no analytics or marketing tools. If one is added, add its
 * category here, list it on the Cookie Policy page, raise CONSENT_VERSION so
 * visitors are asked again, and load the tool only when isEnabled() is true.
 */
export type OptionalCategory = "preferences";

export interface CookieConsent {
  preferences: boolean;
  timestamp: number;
  version: number;
}

export const CONSENT_STORAGE_KEY = "nexiforce_cookie_consent";
export const CONSENT_VERSION = 2;

export function loadConsent(): CookieConsent | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? "null") as Partial<CookieConsent> | null;
    if (!parsed || parsed.version !== CONSENT_VERSION) return null;
    return { preferences: parsed.preferences === true, timestamp: parsed.timestamp ?? 0, version: CONSENT_VERSION };
  } catch {
    return null;
  }
}

export function saveConsent(consent: CookieConsent): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Storage is blocked or full. The choice still applies until the page is closed.
  }
}
