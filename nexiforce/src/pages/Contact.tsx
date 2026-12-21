import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import PageHeader from "../components/PageHeader";
import WhatsAppLink from "../components/WhatsAppLink";
import { site } from "../data/site";

const nextSteps = [
  "We read your enquiry and reply with any questions.",
  "We agree what you need and what it should achieve.",
  "You receive a written scope and quote to consider.",
];

export default function Contact() {
  return (
    <>
      <PageHeader
        current="Contact"
        title="Get a quote for your project"
        lead="Tell us about your business and what you want to improve. A few sentences are enough, and you do not need any technical terms."
      />

      <div className="container-page grid gap-x-16 gap-y-14 py-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:py-20">
        <EnquiryForm />

        <aside aria-label="Other ways to contact us" className="space-y-10">
          <section>
            <h2 className="text-xl font-bold tracking-tight">Prefer to talk?</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">Send a WhatsApp message, call or email us directly.</p>
            <WhatsAppLink className="mt-5 w-full" />
            <ul className="mt-5 divide-y divide-line border-y border-line">
              <li>
                <a href={site.phoneHref} className="flex min-h-[56px] items-center gap-3 font-semibold hover:text-brand">
                  <Phone size={19} className="shrink-0 text-brand" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex min-h-[56px] items-center gap-3 font-semibold hover:text-brand">
                  <Mail size={19} className="shrink-0 text-brand" aria-hidden="true" /> {site.email}
                </a>
              </li>
              <li className="flex min-h-[56px] items-center gap-3 font-semibold">
                <MapPin size={19} className="shrink-0 text-brand" aria-hidden="true" /> {site.location}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight">What happens next</h2>
            <ol className="mt-4 space-y-4">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span className="font-bold text-brand">{i + 1}</span> {step}
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </>
  );
}
