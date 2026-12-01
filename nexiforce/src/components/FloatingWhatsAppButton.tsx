import { MessageCircle } from "lucide-react";
import { site } from "../data/site";

const defaultMessage = encodeURIComponent(
  "Hello NEXIFORCE! I visited your website and would like to enquire about your digital solutions. Please assist me with more information about your services."
);

export default function FloatingWhatsAppButton() {
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${defaultMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-600 transition-all duration-200 touch-target"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
