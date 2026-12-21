import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";

type Props = { title?: string; body?: string; service?: { slug: string; title: string } };

export default function CTASection({
  title = "Ready to move your business forward?",
  body = "Let's discuss your business needs and find the right digital solution.",
  service,
}: Props) {
  return (
    <section className="on-dark bg-brand text-white">
      <div className="container-page flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-measure">
          <h2 className="text-h2">{title}</h2>
          <p className="mt-3 text-lead">{body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link to={service ? `/contact?service=${service.slug}` : "/contact"} className="btn btn-light">
            Get a Quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <WhatsAppLink
            variant="on-dark"
            message={
              service &&
              `Hello NEXIFORCE! I am interested in your ${service.title} service. Please provide me with more information.`
            }
          />
        </div>
      </div>
    </section>
  );
}
