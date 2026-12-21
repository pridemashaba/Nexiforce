import lockup from "../assets/logo-lockup.webp";

/** The wordmark is white, so the logo is only for navy backgrounds. */
export default function Logo({ className = "h-9 sm:h-10" }: { className?: string }) {
  return <img src={lockup} alt="NEXIFORCE" width={393} height={88} className={`w-auto ${className}`} />;
}
