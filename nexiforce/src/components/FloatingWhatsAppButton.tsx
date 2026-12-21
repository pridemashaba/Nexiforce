import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useCookieConsent } from "../contexts/cookieConsentContext";
import { whatsAppUrl } from "../data/site";

/**
 * Waits until the cookie notice is answered, so the two never overlap, and stays
 * off the contact page, where it would cover the form beside a WhatsApp button.
 */
export default function FloatingWhatsAppButton() {
  const { isReady, hasChosen } = useCookieConsent();
  const { pathname } = useLocation();
  if (!isReady || !hasChosen || pathname.startsWith("/contact")) return null;

  return (
    <aside aria-label="Quick contact">
      <a
        href={whatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-float transition-colors hover:bg-whatsapp-dark"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>
    </aside>
  );
}
