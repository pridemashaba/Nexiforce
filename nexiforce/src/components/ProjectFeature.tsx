import { Check, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

/** "summary" is the home page version; "full" is the case study on Our Work. */
type Props = { project: Project; variant?: "summary" | "full"; /** Puts the screenshots on the right at desktop widths. */ flip?: boolean };

export default function ProjectFeature({ project, variant = "summary", flip = false }: Props) {
  const full = variant === "full";
  const { images } = project;

  const screenshots = (
    <div className={`relative pb-10 pr-6 sm:pb-12 sm:pr-14 ${flip ? "lg:order-last" : ""}`}>
      <div className="overflow-hidden rounded-card border border-line bg-white shadow-card">
        <div className="flex h-9 items-center gap-1.5 border-b border-line px-4" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-line" />)}
          <span className="ml-3 truncate text-xs font-semibold text-ink-soft">{project.urlLabel}</span>
        </div>
        <img
          src={images.desktopSmall}
          srcSet={`${images.desktopSmall} 720w, ${images.desktopLarge} 1280w`}
          sizes="(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 92vw"
          width={1280}
          height={724}
          loading="lazy"
          decoding="async"
          alt={`${project.client} website home page on a desktop screen`}
          className="h-auto w-full"
        />
      </div>
      <img
        src={images.mobile}
        width={390}
        height={844}
        loading="lazy"
        decoding="async"
        alt={`${project.client} website home page on a phone`}
        className="absolute bottom-0 right-0 h-auto w-[23%] rounded-[0.9rem] border-4 border-ink bg-ink shadow-float"
      />
    </div>
  );

  return (
    <article>
      <div className={`grid items-center gap-x-14 gap-y-8 ${full ? (flip ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]") : "lg:grid-cols-[1.25fr_1fr]"}`}>
        {screenshots}
        <div>
          <p className="font-bold text-brand">{project.client}</p>
          <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-[1.75rem]">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-ink-soft">{project.summary}</p>
          <dl className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
            {[
              ["Sector", project.sector],
              ["Services", project.services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="inline-link">{s.label}</Link>
              ))],
              ["Built with", project.technology.join(", ")],
            ].map(([term, detail]) => (
              <div key={term as string} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                <dt className="text-ink-soft">{term}</dt>
                <dd className="font-semibold">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit live website <ExternalLink size={17} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {!full && <Link to="/work" className="text-link min-h-[44px]">See all our work</Link>}
          </div>
        </div>
      </div>

      {full && (
        <div className="mt-14 grid gap-x-14 gap-y-10 border-t border-line pt-10 lg:grid-cols-2">
          <div>
            <h4 className="text-h3">What the website needed to do</h4>
            <p className="mt-3 leading-relaxed text-ink-soft">{project.brief}</p>
          </div>
          <div>
            <h4 className="text-h3">What is on the live site</h4>
            <ul className="mt-3 space-y-2.5">
              {project.delivered.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
                  <Check size={18} strokeWidth={2.5} className="mt-1 shrink-0 text-brand" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}
