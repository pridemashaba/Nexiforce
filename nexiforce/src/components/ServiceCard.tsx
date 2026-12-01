import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 sm:p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg min-h-[200px]">
      <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg bg-blue-50 text-brand">
        <Icon size={20} className="sm:size-5" />
      </div>
      <h3 className="mt-3 sm:mt-4 text-base sm:text-lg font-semibold text-navy">{service.title}</h3>
      <p className="mt-1 sm:mt-2 text-sm text-slate-600 leading-relaxed">{service.summary}</p>
      <Link
        to={`/services#${service.slug}`}
        className="mt-3 sm:mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-blue-700 touch-target"
      >
        Learn more <ArrowRight size={14} className="sm:size-4" />
      </Link>
    </article>
  );
}