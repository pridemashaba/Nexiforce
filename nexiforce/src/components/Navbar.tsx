import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/site";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const close = () => setOpen(false);

  const toggleMenu = () => setOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-white/10">
      <nav className="container-wide flex items-center justify-between px-0 py-3 sm:py-4">
        <Link to="/" onClick={close} aria-label="Nexiforce home">
          <Logo />
        </Link>

        <ul className="hidden md:flex items-center gap-6 sm:gap-8">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? "text-white" : "text-slate-300 hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            to="/contact"
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition"
          >
            Get a Quote
          </Link>
        </div>

        <button
          onClick={toggleMenu}
          className="md:hidden text-white p-2 -ml-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMounted && open && (
        <div id="mobile-menu" className="md:hidden border-t border-white/10 bg-navy px-4 pb-6 sm:px-6">
          <ul className="flex flex-col gap-1 pt-3">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={close}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-3 text-base font-medium ${
                      isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link
                to="/contact"
                onClick={close}
                className="block rounded-lg bg-brand px-4 py-3 text-center text-base font-semibold text-white"
              >
                Get a Quote
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}