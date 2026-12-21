import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CheckList from "../components/CheckList";
import CTASection from "../components/CTASection";
import PageHeader from "../components/PageHeader";
import ProcessSteps from "../components/ProcessSteps";
import SectionHeading from "../components/SectionHeading";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <PageHeader
        current="Services"
        title="Digital services for small and growing businesses"
        lead="Eight services covering your website, applications, design, data and domain. Open any of them to see the problems it solves, what is included and what you receive."
      >
        <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
        <Link to="/services/digital-solutions" className="btn btn-on-dark">Not sure what you need?</Link>
      </PageHeader>

      <section className="container-page py-14 lg:py-20">
        <h2 className="sr-only">All services</h2>
        <div className="divide-y divide-line">
          {services.map(({ icon: Icon, ...s }) => (
            <article key={s.slug} id={s.slug} className="grid gap-x-14 gap-y-6 py-10 first:pt-0 last:pb-0 lg:grid-cols-[1.15fr_1fr] lg:py-12">
              <div>
                <Icon size={32} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-[1.625rem] font-bold leading-tight tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">{s.summary}</p>
                <p className="mt-3 font-semibold">{s.benefit}</p>
                <Link to={`/services/${s.slug}`} className="text-link mt-4 min-h-[44px]">
                  <span>Learn More<span className="sr-only"> about {s.title}</span></span> <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div className="lg:pt-12">
                <h4 className="font-bold">What is included</h4>
                <div className="mt-3 text-ink-soft"><CheckList items={s.included} /></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-section">
          <SectionHeading title="The same clear process for every service" />
          <div className="mt-12"><ProcessSteps /></div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
