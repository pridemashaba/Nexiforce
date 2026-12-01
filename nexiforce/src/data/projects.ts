export type Project = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  status: "live" | "placeholder";
  url?: string;
};

export const projects: Project[] = [
  {
    slug: "renmat-trading",
    title: "Renmat Trading",
    tag: "Business Website",
    description:
      "A professional online presence for Renmat Trading, focused on clarity and accessibility for customers.",
    status: "live",
    url: "https://renmattrading.co.za/",
  },
  {
    slug: "coming-soon",
    title: "More projects coming soon",
    tag: "Placeholder",
    description:
      "We are currently working with additional clients. New project features will be added here as they go live.",
    status: "placeholder",
  },
];