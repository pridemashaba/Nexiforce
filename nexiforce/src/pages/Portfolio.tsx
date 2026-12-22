import { Link } from "react-router-dom";
import CTASection from "../components/CTASection";
import PageHeader from "../components/PageHeader";
import ProjectFeature from "../components/ProjectFeature";
import { projects } from "../data/projects";

export default function Portfolio() {
  return (
    <>
      <PageHeader
        current="Our Work"
        title="Work you can visit and judge for yourself"
        lead="We only show projects that are live. Open the website, try it on your phone and see how it holds up."
      />

      <section className="container-page py-section">
        <h2 className="sr-only">Client projects</h2>
        <div className="divide-y divide-line [&>*+*]:pt-20 [&>*]:pb-20 [&>*:last-child]:pb-0">
          {projects.map((p, i) => <ProjectFeature key={p.slug} project={p} variant="full" flip={i % 2 === 1} />)}
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page grid items-center gap-x-16 gap-y-7 py-section lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-measure">
            <h2 className="text-h2">Want to see something closer to your own project?</h2>
            <p className="mt-4 text-lead text-ink-soft">
              We are building our client base and add projects as they go live. Tell us what you have in mind and we will
              explain how we would approach it before you commit to anything.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link to="/contact" className="btn btn-primary">Discuss your project</Link>
            <Link to="/services" className="btn btn-outline">Explore Our Services</Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
