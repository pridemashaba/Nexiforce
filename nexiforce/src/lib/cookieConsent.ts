export type CookieCategory = "necessary" | "analytics" | "marketing" | "preferences";

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  timestamp: number;
  version: number;
}

export const COOKIE_STORAGE_KEY = "nexiforce_cookie_consent";
export const COOKIE_CONSENT_VERSION = 1;
export const CONSENT_DENIED_KEY = "nexiforce_cookie_consent_denied";

export const DEFAULT_CONSENT: CookieConsent = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
  timestamp: 0,
  version: COOKIE_CONSENT_VERSION,
};

export const CATEGORY_LABELS: Record<CookieCategory, { title: string; description: string; optional: boolean }> = {
  necessary: {
    title: "Strictly Necessary Cookies",
    description:
      "These cookies are essential for the website to function and cannot be switched off. They are usually set in response to actions you make, such as setting your privacy preferences, logging in, or filling in forms.",
    optional: false,
  },
  analytics: {
    title: "Analytics Cookies",
    description:
      "These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us know which pages are the most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and anonymous.",
    optional: true,
  },
  marketing: {
    title: "Marketing Cookies",
    description:
      "These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites. They do not store personal information directly, but are based on uniquely identifying your browser and internet device.",
    optional: true,
  },
  preferences: {
    title: "Preferences Cookies",
    description:
      "These cookies enable the website to provide enhanced functionality and personalisation, such as remembering your language preference or region. If you do not allow these cookies, some or all of these services may not function properly.",
    optional: true,
  },
};

export function loadConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (!parsed || parsed.version !== COOKIE_CONSENT_VERSION) return null;
    return {
      ...DEFAULT_CONSENT,
      ...parsed,
      timestamp: parsed.timestamp ?? Date.now(),
    } as CookieConsent;
  } catch {
    return null;
  }
}

export function saveConsent(consent: CookieConsent): void {
  if (typeof window === "undefined") return;
  const toSave: CookieConsent = {
    ...consent,
    version: COOKIE_CONSENT_VERSION,
    timestamp: Date.now(),
  };
  try {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // localStorage unavailable or quota exceeded; consent not persisted
  }
}

export function clearConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(COOKIE_STORAGE_KEY);
    window.localStorage.removeItem(CONSENT_DENIED_KEY);
  } catch {
    // ignore
  }
}

export function hasConsented(): boolean {
  return loadConsent() !== null;
}

export function isCategoryEnabled(consent: CookieConsent | null, category: CookieCategory): boolean {
  if (!consent) return false;
  if (category === "necessary") return true;
  return consent[category] === true;
}
