import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import { usePageMeta } from "../hooks/usePageMeta";

const approach = [
  { step: "01", title: "Listen", body: "We start by understanding your business, your customers, and the problem you want to solve." },
  { step: "02", title: "Build", body: "We deliver focused solutions using practical technology, with clear milestones along the way." },
  { step: "03", title: "Support", body: "We stay involved after launch maintaining, improving, and adapting as your needs change." },
];

export default function About() {
  usePageMeta(
    "About Us — Nexiforce",
    "Nexiforce is a South African technology company focused on helping businesses improve their digital systems."
  );

  return (
    <>
      <section className="bg-navy">
        <div className="container-wide py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">About Us</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-white max-w-4xl">
            A small, growing technology company with a clear focus.
          </h1>
          <p className="mt-5 max-w-3xl text-slate-300 leading-relaxed">
            Nexiforce is a South African technology and digital solutions company helping
            businesses improve their digital systems from websites and applications to
            design and data.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-wide py-16 grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our mission" title="Help businesses build reliable digital systems." />
            <p className="mt-4 text-slate-600 leading-relaxed">
              Our mission is to make dependable technology accessible to smaller businesses
              not just large enterprises. We focus on systems that are practical, maintainable,
              and aligned with how your business actually operates.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Our commitment" title="Quality, reliability, and practical solutions." />
            <ul className="mt-4 space-y-3 text-slate-600">
              <li><strong className="text-navy">Quality</strong> — we care about the details that keep a system stable over time.</li>
              <li><strong className="text-navy">Reliability</strong> — clear communication, realistic timelines, and honest scope.</li>
              <li><strong className="text-navy">Practicality</strong> — solutions sized for your business, not oversized for a brochure.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-grey">
        <div className="container-wide py-16">
          <SectionHeading eyebrow="Our approach" title="How we work with clients" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {approach.map((a) => (
              <div key={a.step} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm font-bold text-brand">{a.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-navy">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/contact" className="text-sm font-semibold text-brand hover:underline">
              Start a conversation →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}