import { projects } from "../data/projects";
import { services } from "../data/services";
import { site } from "../data/site";

export type PageMeta = {
  title: string;
  description: string;
  /** Path used for the canonical URL. Null keeps the page out of search results. */
  canonical: string | null;
};

const staticPages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "NEXIFORCE | Digital Solutions for Growing Businesses",
    description:
      "Websites, apps, design and database services for South African small businesses, startups and growing companies. Tell us what you need and get a quote.",
  },
  "/services": {
    title: "Digital Services for Businesses | NEXIFORCE",
    description:
      "Website and app development, UI/UX and graphic design, database cleaning and migration, and domain services for South African businesses.",
  },
  "/about": {
    title: "About Us | NEXIFORCE",
    description:
      "NEXIFORCE is a South African technology and digital solutions company. Read about our mission, vision, values and how we work with growing businesses.",
  },
  "/work": {
    title: "Our Work | NEXIFORCE",
    description:
      "Live client websites by NEXIFORCE for Renmat Trading and N.M. EnviroShield Consulting, with what was delivered and links to visit them.",
  },
  "/contact": {
    title: "Get a Quote | Contact NEXIFORCE",
    description:
      "Request a quote for a website, app, design or database project. Send an enquiry, chat on WhatsApp, call or email NEXIFORCE in South Africa.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | NEXIFORCE",
    description: "What personal information NEXIFORCE collects through this website, why, who processes it and how to contact us about it.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | NEXIFORCE",
    description: "What the NEXIFORCE website stores in your browser, what it does not use, and how to change your preferences.",
  },
};

export const routes = [...Object.keys(staticPages), ...services.map((s) => `/services/${s.slug}`)];

/** "/services/" and "/services" are the same page. */
export const normalisePath = (path: string) => path.replace(/\/+$/, "") || "/";

export function getPageMeta(pathname: string): PageMeta {
  const path = normalisePath(pathname);
  const page = staticPages[path] ?? services.find((s) => `/services/${s.slug}` === path)?.meta;
  if (page) return { ...page, canonical: path };
  return {
    title: "Page not found | NEXIFORCE",
    description: "The page you are looking for does not exist or has moved.",
    canonical: null,
  };
}

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

const organisationId = `${site.url}/#organization`;

/** Structured data. Only facts that also appear on the site. */
export function getStructuredData(pathname: string): object | null {
  const path = normalisePath(pathname);
  const crumbs = (items: [string, string][]) => ({
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, to], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(to),
    })),
  });

  const service = services.find((s) => `/services/${s.slug}` === path);
  let graph: object[] | null = null;

  if (path === "/") {
    graph = [
      {
        "@type": "Organization",
        "@id": organisationId,
        name: site.name,
        url: absoluteUrl("/"),
        logo: `${site.url}/logo-mark.png`,
        slogan: site.tagline,
        description: getPageMeta("/").description,
        email: site.email,
        telephone: site.phone,
        areaServed: { "@type": "Country", name: "South Africa" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.phone,
          email: site.email,
          areaServed: "ZA",
          availableLanguage: "English",
        },
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: absoluteUrl("/"),
        inLanguage: "en-ZA",
        publisher: { "@id": organisationId },
      },
    ];
  } else if (service) {
    graph = [
      {
        "@type": "Service",
        name: service.title,
        description: service.intro,
        url: absoluteUrl(path),
        areaServed: { "@type": "Country", name: "South Africa" },
        provider: { "@type": "Organization", "@id": organisationId, name: site.name, url: absoluteUrl("/") },
      },
      crumbs([["Home", "/"], ["Services", "/services"], [service.title, path]]),
    ];
  } else if (path === "/work") {
    graph = [
      {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.client, url: p.url })),
      },
      crumbs([["Home", "/"], ["Our Work", path]]),
    ];
  } else if (staticPages[path]) {
    graph = [crumbs([["Home", "/"], [staticPages[path].title.split(" | ")[0], path]])];
  }

  return graph && { "@context": "https://schema.org", "@graph": graph };
}
