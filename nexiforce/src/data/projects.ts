import desktopLarge from "../assets/work/renmat-desktop-1280.webp";
import desktopSmall from "../assets/work/renmat-desktop-720.webp";
import mobile from "../assets/work/renmat-mobile.webp";
import nmDesktopLarge from "../assets/work/nmenviroshield-desktop-1280.webp";
import nmDesktopSmall from "../assets/work/nmenviroshield-desktop-720.webp";
import nmMobile from "../assets/work/nmenviroshield-mobile.webp";

export type Project = {
  slug: string;
  client: string;
  title: string;
  sector: string;
  summary: string;
  brief: string;
  delivered: string[];
  services: { label: string; slug: string }[];
  /** Only list technology that can be confirmed from the live site. */
  technology: string[];
  url: string;
  urlLabel: string;
  images: { desktopLarge: string; desktopSmall: string; mobile: string };
};

export const projects: Project[] = [
  {
    slug: "renmat-trading",
    client: "Renmat Trading (Pty) Ltd",
    title: "A business website for a South African supplier",
    sector: "Supply and trading",
    summary:
      "Renmat Trading supplies stationery, office supplies, catering products, protective equipment and tools to corporate and government clients. The website sets out what they supply and gives buyers a direct way to request a quote.",
    brief:
      "Procurement teams need to see quickly whether a supplier carries what they need. The site organises a wide product range into clear categories and keeps a quote request within reach on every page.",
    delivered: [
      "Product range organised into categories a buyer can scan",
      "Request a Quote button in the main navigation",
      "Dedicated pages for the company, its products and its operations",
      "Layouts for phones and desktop screens",
      "Direct phone, email and WhatsApp contact",
    ],
    services: [{ label: "Website development", slug: "website-development" }],
    technology: ["React", "Tailwind CSS", "Vercel hosting"],
    url: "https://renmattrading.co.za/",
    urlLabel: "renmattrading.co.za",
    images: { desktopLarge, desktopSmall, mobile },
  },
  {
    slug: "nm-enviroshield",
    client: "N.M. EnviroShield Consulting (Pty) Ltd",
    title: "A consulting website built around three service divisions",
    sector: "Health, safety and environmental consulting",
    summary:
      "N.M. EnviroShield Consulting provides occupational health and safety, environmental health, and training services to organisations. The website explains each division and lets clients request a quote online.",
    brief:
      "Clients range from mining and construction to healthcare and government, and each needs to see quickly whether the firm covers their sector and service. The site gives every division and sector a clear place, and collects the details a consultant needs before quoting.",
    delivered: [
      "A dedicated page for each of the three service divisions",
      "An industries page covering the sectors the firm serves",
      "An online quote request form that asks for the service, industry, location and preferred contact method",
      "Pages on the firm's approach and how clients engage with it",
      "Layouts for phones and desktop screens",
    ],
    services: [{ label: "Website development", slug: "website-development" }],
    technology: ["Next.js", "Tailwind CSS", "Vercel hosting"],
    url: "https://www.nmenviroshield.co.za/",
    urlLabel: "nmenviroshield.co.za",
    images: { desktopLarge: nmDesktopLarge, desktopSmall: nmDesktopSmall, mobile: nmMobile },
  },
];
