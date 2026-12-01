import { MessageCircle } from "lucide-react";
import { site } from "../data/site";

const defaultMessage = encodeURIComponent(
  "Hello NEXIFORCE! I visited your website and would like to enquire about your digital solutions. Please assist me with more information about your services."
);

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${defaultMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-3 text-sm font-semibold text-white hover:bg-green-600 transition touch-target"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={18} />
      Chat on WhatsApp
    </a>
  );
}