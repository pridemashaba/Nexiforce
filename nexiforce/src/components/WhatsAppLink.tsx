import { MessageCircle } from "lucide-react";
import { whatsAppUrl } from "../data/site";

type Props = { message?: string; variant?: "solid" | "on-dark"; className?: string };

export default function WhatsAppLink({ message, variant = "solid", className = "" }: Props) {
  return (
    <a
      href={whatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variant === "solid" ? "btn-whatsapp" : "btn-on-dark"} ${className}`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      Chat on WhatsApp
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
