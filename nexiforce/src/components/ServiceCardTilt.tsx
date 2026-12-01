import { useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import type { Service } from "../data/services";
import { site } from "../data/site";

interface ServiceCardTiltProps {
  service: Service;
  index: number;
}

export default function ServiceCardTilt({ service, index }: ServiceCardTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateY = (mouseX / (rect.width / 2)) * 8;
    const rotateX = -(mouseY / (rect.height / 2)) * 8;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const Icon = service.icon;

  const serviceMessage = encodeURIComponent(
    `Hello NEXIFORCE! I am interested in your ${service.title} service. Please provide me with more information.`
  );

  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${serviceMessage}`;

  return (
    <div
      ref={cardRef}
      className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:shadow-2xl hover:border-brand/50 hover:bg-navy/5"
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${isHovered ? 1.02 : 1})`,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
    >
      <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors duration-300">
          <Icon size={24} />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">
          0{index + 1}
        </p>
        <h3 className="mt-2 text-xl font-bold text-navy group-hover:text-brand transition-colors duration-300">{service.title}</h3>
        <p className="mt-3 text-slate-600 leading-relaxed">{service.summary}</p>
        <ul className="mt-5 space-y-2" style={{ transform: "translateZ(10px)" }}>
          {service.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 text-brand shrink-0" size={16} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-green-600 transition touch-target"
          aria-label={`Chat on WhatsApp about ${service.title}`}
        >
          <MessageCircle size={14} /> Chat on WhatsApp
        </a>
      </div>

      <div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand/10 via-transparent to-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ transform: "translateZ(-10px)" }}
      />

      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand to-brand-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ transform: "translateZ(-5px)" }}
      />

      <div
        className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ transform: "translateZ(-20px)" }}
      />
    </div>
  );
}
