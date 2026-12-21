import { Plus } from "lucide-react";

export default function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.q} className="group">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-h3 hover:text-brand [&::-webkit-details-marker]:hidden">
            {faq.q}
            <Plus size={22} aria-hidden="true" className="shrink-0 text-brand transition-transform group-open:rotate-45" />
          </summary>
          <p className="max-w-measure pb-6 leading-relaxed text-ink-soft">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
