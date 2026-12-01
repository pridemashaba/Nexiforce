import { Link } from "react-router-dom";
import { CheckCircle2, ShieldCheck, Users, TrendingUp } from "lucide-react";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { services } from "../data/services";
import { projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";

const pillars = [
  { icon: CheckCircle2, title: "Practical", body: "Solutions that solve real business problems, not technology for its own sake." },
  { icon: ShieldCheck, title: "Reliable", body: "Stable systems and clear communication throughout every project." },
  { icon: Users, title: "Accessible", body: "Straightforward language and support tailored to smaller teams." },
  { icon: TrendingUp, title: "Growth-focused", body: "Built to scale as your business grows." },
];

export default function Home() {
  usePageMeta(
    "NEXIFORCE | Digital Solutions",
    "NEXIFORCE provides professional digital solutions for South African businesses, including software development, database management, UI/UX design and graphic design."
  );

  return (
    <>
      <Hero />

      {/* Services overview */}
      <section className="bg-white">
        <div className="container-wide py-20">
          <SectionHeading
            eyebrow="What we do"
            title="Services built around your business"
            subtitle="Six focused service areas covering the digital needs of small and growing companies."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <div className="mt-10">
            <Link to="/services" className="text-sm font-semibold text-brand hover:underline">
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-grey">
        <div className="container-wide py-20">
          <SectionHeading eyebrow="Why Nexiforce" title="A technology partner you can rely on" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-white p-6">
                <Icon className="text-brand" size={24} />
                <h3 className="mt-3 text-base font-semibold text-navy">{title}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="bg-white">
        <div className="container-wide py-20">
          <SectionHeading eyebrow="Our work" title="Featured projects" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-2">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
          <div className="mt-10">
            <Link to="/work" className="text-sm font-semibold text-brand hover:underline">
              View all work →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}