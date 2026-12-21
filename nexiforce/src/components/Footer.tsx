import { Link } from "react-router-dom";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useCookieConsent } from "../contexts/cookieConsentContext";
import { services } from "../data/services";
import { navLinks, site, whatsAppUrl } from "../data/site";
import Logo from "./Logo";

const linkClass = "inline-flex min-h-[36px] items-center gap-2.5 text-[0.9375rem] text-slate-300 hover:text-white hover:underline underline-offset-4";

export default function Footer() {
  const { openSettings } = useCookieConsent();
  return (
    <footer className="on-dark bg-navy text-slate-300">
      <div className="container-page grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.5fr_0.8fr_1.3fr]">
        <div>
          <Logo className="h-11" />
          <p className="mt-5 font-bold text-white">{site.tagline}</p>
          <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed">
            Technology and digital solutions for small businesses, startups and growing companies in South Africa.
          </p>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="font-bold text-white">Services</h2>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`} className={linkClass}>{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="font-bold text-white">Company</h2>
          <ul className="mt-3">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-bold text-white">Contact</h2>
          <ul className="mt-3">
            <li>
              <a href={whatsAppUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <MessageCircle size={17} aria-hidden="true" /> WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li><a href={site.phoneHref} className={linkClass}><Phone size={17} aria-hidden="true" /> {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className={linkClass}><Mail size={17} aria-hidden="true" /> {site.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-x-8 gap-y-2 py-5 pr-24 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li><Link to="/privacy-policy" className={`${linkClass} !text-sm`}>Privacy Policy</Link></li>
            <li><Link to="/cookie-policy" className={`${linkClass} !text-sm`}>Cookie Policy</Link></li>
            <li><button type="button" onClick={openSettings} className={`${linkClass} !text-sm`}>Cookie settings</button></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
