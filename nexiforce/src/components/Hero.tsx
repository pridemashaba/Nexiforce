import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
      />
      <div className="relative container-wide py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">
            Technology. Business. Growth.
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
            Digital Solutions for Growing Businesses.
          </h1>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-3xl">
            Nexiforce is a South African technology and digital solutions company helping
            small businesses, startups, and growing companies build reliable digital systems.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
            >
              Get a Quote <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-xs text-slate-300">Websites</p>
                <p className="mt-1 text-2xl font-bold text-white">Built</p>
              </div>
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-xs text-slate-300">Apps</p>
                <p className="mt-1 text-2xl font-bold text-white">Maintained</p>
              </div>
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-xs text-slate-300">Design</p>
                <p className="mt-1 text-2xl font-bold text-white">Clear</p>
              </div>
              <div className="rounded-lg bg-white/10 p-4">
                <p className="text-xs text-slate-300">Data</p>
                <p className="mt-1 text-2xl font-bold text-white">Clean</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}