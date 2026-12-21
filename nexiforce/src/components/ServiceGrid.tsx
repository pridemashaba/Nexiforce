import type { Service } from "../data/services";
import ServiceCard from "./ServiceCard";

export default function ServiceGrid({ services, columns = 4 }: { services: Service[]; columns?: 3 | 4 }) {
  return (
    <div
      className={`grid gap-px overflow-hidden rounded-card border border-line bg-line ${
        columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
      }`}
    >
      {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
    </div>
  );
}
