import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import ServiceCardTilt from "../components/ServiceCardTilt";
import { services } from "../data/services";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Services() {
  usePageMeta(
    "Services — Nexiforce",
    "Websites, apps, UI/UX design, graphic design, and database services from Nexiforce."
  );

  return (
    <>
      <section className="bg-navy">
        <div className="container-wide py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">Services</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Everything you need to build and maintain your digital presence.
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            Six focused services covering the day-to-day digital needs of small and growing businesses.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-wide py-16 space-y-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCardTilt key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-grey">
        <div className="container-wide py-14 flex flex-col md:flex-row items-center justify-between gap-4">
          <SectionHeading title="Not sure which service you need?" subtitle="Tell us about your business and we will recommend a practical starting point." />
          <Link
            to="/contact"
            className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
          >
            Get a Quote
          </Link>
        </div>
      </div>

      <CTASection />
    </>
  );
}