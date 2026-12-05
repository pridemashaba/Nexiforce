"use client";

import { SlidersHorizontal } from "lucide-react";
import { useCookieConsent } from "../contexts/CookieConsentContext";

export default function CookieSettingsLink() {
  const { isReady } = useCookieConsent();

  if (!isReady) return null;

  const openSettings = () => {
    const event = new CustomEvent("nexiforce:open-cookie-settings", { bubbles: true, composed: true });
    window.dispatchEvent(event);
  };

  return (
    <button
      onClick={openSettings}
      className="text-xs sm:text-sm text-slate-400 hover:text-white underline underline-offset-2 transition"
      aria-label="Manage cookie preferences"
    >
      <SlidersHorizontal size={12} className="mr-1" /> Cookie settings
    </button>
  );
}
