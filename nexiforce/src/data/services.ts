import {
  Globe, Smartphone, Palette, PenTool, Database, ArrowRightLeft, HelpCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development & Maintenance",
    icon: Globe,
    summary: "Fast, responsive business websites that stay reliable long after launch.",
    bullets: [
      "Business websites",
      "Responsive website development",
      "Website updates and improvements",
      "Website performance optimisation",
      "Ongoing maintenance and support",
    ],
  },
  {
    slug: "app-development",
    title: "App Development & Maintenance",
    icon: Smartphone,
    summary: "Web and mobile applications built to solve real business problems.",
    bullets: [
      "Web applications",
      "Mobile applications",
      "Application improvements",
      "Bug fixes and ongoing maintenance",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: Palette,
    summary: "Interfaces that are clear, usable, and aligned with your brand.",
    bullets: [
      "User interface design",
      "User experience improvements",
      "Wireframes and prototypes",
      "Website and application interface design",
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    icon: PenTool,
    summary: "Consistent visual identity across print and digital.",
    bullets: [
      "Business logos and branding",
      "Marketing posters and promotional flyers",
      "Social media graphics",
      "Business cards",
      "Company profiles",
      "Digital marketing graphics",
    ],
  },
  {
    slug: "database-cleaning",
    title: "Database Cleaning & Maintenance",
    icon: Database,
    summary: "Cleaner, more reliable data so your systems work as they should.",
    bullets: [
      "Duplicate record identification",
      "Data quality checks",
      "Data validation",
      "Database maintenance",
      "Database performance optimisation",
    ],
  },
  {
    slug: "database-migration",
    title: "Database Restructuring & Migration",
    icon: ArrowRightLeft,
    summary: "Structural improvements and safe migrations between systems.",
    bullets: [
      "Database structure improvements",
      "Database migration between systems",
      "Database optimisation",
      "Data integrity checks",
    ],
  },
  {
    slug: "other",
    title: "Other",
    icon: HelpCircle,
    summary: "Any other digital solution not listed above.",
    bullets: [
      "Custom digital solutions",
      "Technology consulting",
      "Other enquiries",
    ],
  },
];