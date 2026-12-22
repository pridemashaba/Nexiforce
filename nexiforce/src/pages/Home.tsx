import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CTASection from "../components/CTASection";
import Hero from "../components/Hero";
import ProcessSteps from "../components/ProcessSteps";
import ProjectFeature from "../components/ProjectFeature";
import SectionHeading from "../components/SectionHeading";
import ServiceGrid from "../components/ServiceGrid";
import { problems } from "../data/problems";
import { projects } from "../data/projects";
import { reasons } from "../data/reasons";
import { services } from "../data/services";
import { site, whatsAppUrl } from "../data/site";

const proof: { title: string; body: ReactNode }[] = [
  {
    title: "Live client work",
    body: (
      <>
        Visit the websites we built for{" "}
        <a href={projects[0].url} target="_blank" rel="noopener noreferrer" className="inline-link">
          Renmat Trading<span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        and{" "}
        <a href={projects[1].url} target="_blank" rel="noopener noreferrer" className="inline-link">
          N.M. EnviroShield Consulting<span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </>
    ),
  },
  {
    title: "Current technology",
    body: "We build with React, TypeScript and Tailwind CSS, the same tools behind this website.",
  },
  {
    title: "Direct contact",
    body: (
      <>
        Reach us on{" "}
        <a href={whatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-link">
          WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>
        , by email or on <a href={site.phoneHref} className="inline-link whitespace-nowrap">{site.phone}</a>.
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-labelledby="proof-title" className="border-b border-line bg-mist">
        <h2 id="proof-title" className="sr-only">See for yourself</h2>
        <div className="container-page grid gap-x-12 gap-y-7 py-10 md:grid-cols-3 lg:py-12">
          {proof.map((p) => (
            <div key={p.title}>
              <h3 className="text-h3">{p.title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-section">
        <SectionHeading
          title="What we can do for your business"
          subtitle="Choose one service or combine several. Each page explains what is included in plain language."
        />
        <div className="mt-10 lg:mt-12">
          <ServiceGrid services={services} />
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page grid gap-x-16 gap-y-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
          <SectionHeading
            className="lg:sticky lg:top-28 lg:self-start"
            title="Problems we help businesses solve"
            subtitle="You do not need to know the technical answer. If one of these sounds familiar, that is enough to start."
          />
          <ul className="divide-y divide-line border-y border-line">
            {problems.map((p) => (
              <li key={p.problem} className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-2">
                <h3 className="text-xl font-bold leading-snug tracking-tight">{p.problem}</h3>
                <div>
                  <p className="leading-relaxed text-ink-soft">{p.solution}</p>
                  <Link to={`/services/${p.service}`} className="text-link mt-2 min-h-[32px] text-[0.9375rem]">
                    {p.linkLabel} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-section">
        <SectionHeading title="Featured project" subtitle={`One of ${projects.length} live client websites.`} />
        <div className="mt-10">
          <ProjectFeature project={projects[0]} />
        </div>
      </section>

      <section className="on-dark bg-navy">
        <div className="container-page py-section">
          <SectionHeading
            onDark
            title="How a project works"
            subtitle="Six stages from first conversation to ongoing support, so you always know what happens next."
          />
          <div className="mt-12">
            <ProcessSteps onDark />
          </div>
        </div>
      </section>

      <section className="container-page py-section">
        <SectionHeading title="Why choose NEXIFORCE" />
        <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <dt className="flex items-center gap-3 text-h3">
                <Icon size={24} strokeWidth={1.75} className="shrink-0 text-brand" aria-hidden="true" /> {title}
              </dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CTASection />
    </>
  );
}
