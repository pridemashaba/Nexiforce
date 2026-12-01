import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Portfolio() {
  usePageMeta(
    "Our Work — Nexiforce",
    "Selected projects and case studies from Nexiforce."
  );

  return (
    <>
      <section className="bg-navy">
        <div className="container-wide py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">Our Work</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Projects and partnerships.
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            A selection of work we have delivered. Additional projects will be added as they go live.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-wide py-16">
          <SectionHeading eyebrow="Featured" title="Recent work" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-2">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
          <div className="mt-10">
            <Link to="/contact" className="text-sm font-semibold text-brand hover:underline">
              Discuss your project with us →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}