import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type Props = {
  title: string;
  lead: string;
  /** Pages between Home and this one. */
  parents?: { label: string; to: string }[];
  current: string;
  children?: ReactNode;
};

export default function PageHeader({ title, lead, parents = [], current, children }: Props) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="container-page pb-14 pt-8 md:pb-20 md:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-slate-300">
            {[{ label: "Home", to: "/" }, ...parents].map((p) => (
              <li key={p.to} className="flex items-center gap-2">
                <Link to={p.to} className="inline-flex min-h-[32px] items-center underline-offset-4 hover:text-white hover:underline">{p.label}</Link>
                <ChevronRight size={14} aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="font-semibold text-white">{current}</li>
          </ol>
        </nav>
        <h1 className="mt-8 max-w-4xl text-h1 md:mt-12">{title}</h1>
        <p className="mt-5 max-w-measure text-lead text-slate-300">{lead}</p>
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}
