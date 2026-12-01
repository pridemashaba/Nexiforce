import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="bg-navy">
      <div className="container-wide py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Ready to grow with the right technology partner?
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-slate-300">
          Tell us about your business and we will recommend a practical next step.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
          >
            Get a Quote
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}