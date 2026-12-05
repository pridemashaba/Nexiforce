import { Link } from "react-router-dom";
import { navLinks, site } from "../data/site";
import Logo from "./Logo";
import CookieSettingsLink from "./CookieSettingsLink";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-wide py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Logo />
          </div>
          <p className="mt-3 text-sm">{site.tagline}</p>
          <p className="mt-4 text-sm text-slate-400">
            Technology and digital solutions for growing businesses in South Africa.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Navigate</h4>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm hover:text-white">{l.label}</Link>
              </li>
            ))}
            <li className="mt-3">
              <Link to="/privacy-policy" className="text-sm text-slate-400 hover:text-white">Privacy Policy</Link>
            </li>
            <li className="mt-1">
              <Link to="/cookie-policy" className="text-sm text-slate-400 hover:text-white">Cookie Policy</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Email: {site.email}</li>
            <li>Phone: {site.phone}</li>
            <li>Location: {site.location}</li>
          </ul>
          <div className="mt-5 flex items-center gap-1">
            <CookieSettingsLink />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-wide py-5 text-xs text-slate-400 text-center">
          © {new Date().getFullYear()} NexiForce. All rights reserved.
        </p>
      </div>
    </footer>
  );
}