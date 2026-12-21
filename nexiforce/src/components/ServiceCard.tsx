import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

/** Sits in a grid with 1px gaps over a line-coloured background, which draws the rules between cards. */
export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group relative flex flex-col bg-white p-6 transition-colors hover:bg-brand-50 focus-within:bg-brand-50 lg:p-7">
      <div className="flex items-center gap-3.5 sm:block">
        <Icon size={30} strokeWidth={1.75} className="shrink-0 text-brand" aria-hidden="true" />
        <h3 className="text-h3 sm:mt-5">{service.title}</h3>
      </div>
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">{service.summary}</p>
      <p className="mb-5 mt-2.5 sm:mb-6 sm:mt-3 text-[0.9375rem] font-semibold leading-relaxed">{service.benefit}</p>
      {/* The link covers the whole card, so the card is one large target with one tab stop. */}
      <Link
        to={`/services/${service.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 text-[0.9375rem] font-bold text-brand after:absolute after:inset-0"
      >
        <span>Learn More<span className="sr-only"> about {service.title}</span></span>
        <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
