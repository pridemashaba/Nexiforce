import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/site";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    // The menu does not exist at desktop widths, so it must not stay open there.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="on-dark sticky top-0 z-50 border-b border-white/10 bg-navy">
      <nav aria-label="Main" className="container-page">
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          <Link to="/" onClick={close} aria-label="NEXIFORCE home" className="shrink-0">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `relative flex h-[4.5rem] items-center px-4 text-[0.9375rem] font-semibold transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-[3px] after:transition-colors ${
                      isActive ? "text-white after:bg-cyan" : "text-slate-300 after:bg-transparent hover:text-white"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link to="/contact" onClick={close} className="btn btn-primary hidden !min-h-[44px] !px-5 !py-2 sm:inline-flex">
              Get a Quote
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="-mr-2.5 flex h-12 w-12 items-center justify-center rounded-control text-white hover:bg-white/10 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-navy px-5 pb-6 pt-2 shadow-float sm:px-8 lg:hidden"
        >
          <ul>
            {navLinks.map((l) => (
              <li key={l.to} className="border-b border-white/10">
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  onClick={close}
                  className={({ isActive }) =>
                    `flex min-h-[56px] items-center gap-3 text-lg font-semibold ${isActive ? "text-white" : "text-slate-300"}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={close} className="btn btn-primary mt-6 w-full">
            Get a Quote
          </Link>
        </div>
      </nav>
    </header>
  );
}
