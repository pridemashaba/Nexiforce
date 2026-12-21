import { Link } from "react-router-dom";
import CTASection from "../components/CTASection";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import { reasons } from "../data/reasons";

const values = [
  { title: "Quality", body: "We care about the details that keep a system stable long after launch." },
  { title: "Reliability", body: "Clear communication, realistic timelines and an honest scope." },
  { title: "Practicality", body: "Solutions sized for your business, not for a brochure." },
  { title: "Accessibility", body: "Straightforward language, and technology that smaller teams can use and maintain." },
];

const approach = [
  { title: "Listen", body: "We start by understanding your business, your customers and the problem you want to solve." },
  { title: "Build", body: "We deliver focused solutions using practical technology, with clear milestones along the way." },
  { title: "Support", body: "We stay available after launch to maintain, improve and adapt the work as your needs change." },
];

const audiences = [
  { title: "Small businesses", body: "You need to look professional online and spend less time on admin." },
  { title: "Startups", body: "You have an idea to test and want a sensible first version, not an oversized one." },
  { title: "Growing companies", body: "Your spreadsheets, systems or website no longer keep up with the work." },
];

export default function About() {
  return (
    <>
      <PageHeader
        current="About Us"
        title="A South African technology company focused on growing businesses"
        lead="NEXIFORCE helps businesses improve their digital systems, from websites and applications to design, data and domains. We are a small, growing company ourselves, so we understand why every project has to earn its cost."
      />

      <section className="container-page grid gap-x-16 gap-y-12 py-section lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-brand">Our mission</h2>
          <p className="mt-3 text-[1.625rem] font-bold leading-snug tracking-tight">
            To make dependable technology accessible to smaller businesses, not just large enterprises.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            We focus on systems that are practical, maintainable and matched to the way your business actually operates.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-brand">Our vision</h2>
          <p className="mt-3 text-[1.625rem] font-bold leading-snug tracking-tight">
            South African businesses of every size using technology with confidence to grow.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            We want technology to be something a business owner relies on, not something they worry about.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page grid gap-x-16 gap-y-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
          <SectionHeading title="What we value" />
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-brand pt-4">
                <dt className="text-h3">{v.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-section">
        <SectionHeading title="Who we work with" />
        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title}>
              <h3 className="text-xl font-bold tracking-tight">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="on-dark bg-navy text-white">
        <div className="container-page py-section">
          <SectionHeading
            onDark
            title="Our approach to technology"
            subtitle="Technology is only useful when it fits the business. The conversation comes first and the tools come second."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {approach.map((a, i) => (
              <li key={a.title} className="border-t-2 border-navy-600 pt-5">
                <h3 className="flex gap-3 text-xl font-bold"><span className="text-cyan">{i + 1}</span>{a.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page grid gap-x-16 gap-y-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
        <div>
          <SectionHeading title="Why customers work with us" />
          <Link to="/work" className="btn btn-outline mt-7">See our work</Link>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {reasons.map((r) => (
            <div key={r.title} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[15rem_1fr]">
              <dt className="font-bold">{r.title}</dt>
              <dd className="leading-relaxed text-ink-soft">{r.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CTASection />
    </>
  );
}
