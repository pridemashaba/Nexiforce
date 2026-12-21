"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  type CookieCategory,
  type CookieConsent,
  DEFAULT_CONSENT,
  clearConsent,
  isCategoryEnabled,
  loadConsent,
  saveConsent,
} from "../lib/cookieConsent";

interface CookieConsentContextValue {
  consent: CookieConsent;
  hasConsented: boolean;
  isReady: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  updateCategory: (category: CookieCategory, enabled: boolean) => void;
  savePreferences: () => void;
  isEnabled: (category: CookieCategory) => boolean;
  reset: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsent>(DEFAULT_CONSENT);
  const [isReady, setIsReady] = useState(false);
  const [hasConsentedState, setHasConsentedState] = useState(false);

  useEffect(() => {
    const stored = loadConsent();
    setConsent(stored ?? DEFAULT_CONSENT);
    setHasConsentedState(!!stored);
    setIsReady(true);
  }, []);

  const acceptAll = () => {
    const next: CookieConsent = {
      ...DEFAULT_CONSENT,
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
      timestamp: Date.now(),
      version: 1,
    };
    setConsent(next);
    setHasConsentedState(true);
    saveConsent(next);
  };

  const rejectOptional = () => {
    const next: CookieConsent = {
      ...DEFAULT_CONSENT,
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: Date.now(),
      version: 1,
    };
    setConsent(next);
    setHasConsentedState(true);
    saveConsent(next);
  };

  const updateCategory = (category: CookieCategory, enabled: boolean) => {
    setConsent((prev) => ({ ...prev, [category]: enabled }));
  };

  const savePreferences = () => {
    setHasConsentedState(true);
    void saveConsent(consent);
  };

  const isEnabled = (category: CookieCategory) => isCategoryEnabled(consent, category);

  const reset = () => {
    setConsent(DEFAULT_CONSENT);
    setHasConsentedState(false);
    clearConsent();
  };

  const value: CookieConsentContextValue = {
    consent,
    hasConsented: hasConsentedState,
    isReady,
    acceptAll,
    rejectOptional,
    updateCategory,
    savePreferences,
    isEnabled,
    reset,
  };

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  return ctx;
}
