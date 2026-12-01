import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const isPlaceholder = project.status === "placeholder";
  const isLive = project.status === "live" && project.url;

  return (
    <article
      className={`rounded-xl border p-4 sm:p-6 ${
        isPlaceholder
          ? "border-dashed border-slate-300 bg-grey"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand">
        {project.tag}
      </span>
      {isLive ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 block text-lg sm:text-xl font-semibold text-brand hover:underline transition"
        >
          {project.title} ↗
        </a>
      ) : (
        <h3 className="mt-3 text-lg sm:text-xl font-semibold text-navy">{project.title}</h3>
      )}
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{project.description}</p>
    </article>
  );
}
