import desktopLarge from "../assets/work/renmat-desktop-1280.webp";
import desktopSmall from "../assets/work/renmat-desktop-720.webp";
import mobile from "../assets/work/renmat-mobile.webp";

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
];
