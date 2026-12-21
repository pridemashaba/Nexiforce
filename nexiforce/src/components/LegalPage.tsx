import type { ReactNode } from "react";
import { site } from "../data/site";
import PageHeader from "./PageHeader";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = { title: string; lead: string; updated: { iso: string; label: string }; sections: LegalSection[]; note: string };

export default function LegalPage({ title, lead, updated, sections, note }: Props) {
  return (
    <>
      <PageHeader title={title} lead={lead} current={title} />
      <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:py-20">
        <nav aria-labelledby="on-this-page" className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="on-this-page" className="font-bold">On this page</h2>
          <ul className="mt-3 border-l-2 border-line">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block py-1.5 pl-4 text-[0.9375rem] text-ink-soft underline-offset-4 hover:text-brand hover:underline">{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-measure">
          <p className="text-ink-soft">Last updated: <time dateTime={updated.iso}>{updated.label}</time></p>
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="mt-10 space-y-4 leading-relaxed text-ink-soft [&_a]:break-words [&_li]:pl-1 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              <h2 id={s.id} className="text-2xl font-bold tracking-tight text-ink">{s.title}</h2>
              {s.body}
            </section>
          ))}
          <p className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">{note}</p>
        </div>
      </div>
    </>
  );
}

export function LegalContact() {
  return (
    <ul>
      <li>Email: <a className="inline-link" href={`mailto:${site.email}`}>{site.email}</a></li>
      <li>Phone: <a className="inline-link" href={site.phoneHref}>{site.phone}</a></li>
      <li>Location: {site.location}</li>
    </ul>
  );
}
