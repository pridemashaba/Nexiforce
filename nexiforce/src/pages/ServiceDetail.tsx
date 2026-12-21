import { Link, useParams } from "react-router-dom";
import CheckList from "../components/CheckList";
import CTASection from "../components/CTASection";
import FaqList from "../components/FaqList";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ServiceGrid from "../components/ServiceGrid";
import WhatsAppLink from "../components/WhatsAppLink";
import { getService } from "../data/services";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const service = getService(useParams().slug);
  if (!service) return <NotFound />;

  const related = service.related.flatMap((slug) => getService(slug) ?? []);

  return (
    <>
      <PageHeader
        current={service.title}
        parents={[{ label: "Services", to: "/services" }]}
        title={service.headline}
        lead={service.intro}
      >
        <Link to={`/contact?service=${service.slug}`} className="btn btn-primary">Get a Quote</Link>
        <WhatsAppLink
          variant="on-dark"
          message={`Hello NEXIFORCE! I am interested in your ${service.title} service. Please provide me with more information.`}
        />
      </PageHeader>

      <section className="container-page grid gap-x-16 gap-y-14 py-section lg:grid-cols-2">
        <div>
          <h2 className="text-h2">Is this what you are dealing with?</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {service.problems.map((p) => <li key={p} className="py-4 text-lg leading-snug">{p}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-h2">What you gain</h2>
          <div className="mt-6 text-lg"><CheckList items={service.benefits} /></div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page grid gap-x-16 gap-y-12 py-section lg:grid-cols-2">
          <div>
            <h2 className="text-h2">What is included</h2>
            <div className="mt-6"><CheckList items={service.included} /></div>
          </div>
          <div>
            <h2 className="text-h2">What you typically receive</h2>
            <div className="mt-6"><CheckList items={service.deliverables} /></div>
            <p className="mt-5 text-[0.9375rem] text-ink-soft">Your quote confirms the exact scope for your project.</p>
          </div>
        </div>
      </section>

      <section className="container-page py-section">
        <SectionHeading title="How we do it" />
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, i) => (
            <li key={step} className="border-t-2 border-brand pt-4">
              <span className="text-h3 text-brand">{i + 1}</span>
              <p className="mt-1.5 font-semibold leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page grid gap-x-16 gap-y-8 pb-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
        <SectionHeading title="Common questions" />
        <FaqList faqs={service.faqs} />
      </section>

      <section className="bg-mist">
        <div className="container-page py-section">
          <SectionHeading title="Often combined with" />
          <div className="mt-8"><ServiceGrid services={related} columns={3} /></div>
        </div>
      </section>

      <CTASection service={service} />
    </>
  );
}
