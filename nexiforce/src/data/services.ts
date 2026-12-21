import {
  ArrowRightLeft, Database, Globe, Layers, Link2, Palette, PenTool, Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  /** One sentence for cards. */
  summary: string;
  /** What the business gets out of it, for cards. */
  benefit: string;
  /** Page heading and introduction. */
  headline: string;
  intro: string;
  problems: string[];
  included: string[];
  benefits: string[];
  deliverables: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  meta: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development & Maintenance",
    icon: Globe,
    summary: "Business websites that look professional, work on every phone and stay up to date.",
    benefit: "Customers can find you, understand you and contact you.",
    headline: "Websites that explain your business and bring in enquiries",
    intro:
      "We design, build and maintain websites for South African businesses. That can be a first website, a replacement for one that has aged, or regular care for a site you already have.",
    problems: [
      "Your business has no website, so customers cannot check who you are",
      "Your current site is slow, outdated or hard to use on a phone",
      "Visitors arrive but do not get in touch",
      "Nobody is looking after updates and small fixes",
    ],
    included: [
      "Business websites and landing pages",
      "Responsive layouts for phones, tablets and desktops",
      "Updates and improvements to existing websites",
      "Website performance optimisation",
      "Ongoing maintenance and support",
    ],
    benefits: [
      "A credible first impression when someone looks you up",
      "Clear routes to call, message or request a quote",
      "Pages that are quick to open on mobile data",
      "One contact for changes after launch",
    ],
    deliverables: [
      "Page layouts for your review",
      "The finished, tested website",
      "Page titles and descriptions for search engines",
      "A working enquiry form or contact route",
      "A handover walkthrough",
    ],
    process: [
      "Agree the pages you need and what each one should achieve",
      "Design the layout and collect your text, images and logo",
      "Build the site, then test it across screen sizes",
      "Launch on your domain and hand over",
    ],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "It depends on the number of pages, the features you need and whether your content is ready. Send us a short description and we will quote on your actual requirements.",
      },
      {
        q: "Can you improve the website I already have?",
        a: "Yes. We look at how it was built first, then recommend either improving it or rebuilding it, and explain the reason.",
      },
      {
        q: "Will my website appear on Google?",
        a: "We build pages so that search engines can read and index them. Nobody can guarantee a particular ranking, because that depends on competition, content and time.",
      },
    ],
    related: ["ui-ux-design", "domain-services", "graphic-design"],
    meta: {
      title: "Website Development South Africa | NEXIFORCE",
      description:
        "Website development and maintenance for South African small businesses. Responsive business websites, redesigns, performance fixes and ongoing support.",
    },
  },
  {
    slug: "app-development",
    title: "App Development & Maintenance",
    icon: Smartphone,
    summary: "Web and mobile applications built around the way your business works.",
    benefit: "Less manual admin and fewer mistakes.",
    headline: "Applications that take the manual work off your team",
    intro:
      "When spreadsheets, paper forms and message threads stop coping, a custom application can take over. We build and maintain web and mobile applications for specific business tasks.",
    problems: [
      "Staff capture the same information more than once",
      "Requests, bookings or orders get lost between messages",
      "Off-the-shelf software does not fit your process",
      "An existing application has bugs and no one to maintain it",
    ],
    included: [
      "Web applications",
      "Mobile applications",
      "Improvements to existing applications",
      "Bug fixes and ongoing maintenance",
    ],
    benefits: [
      "Repetitive steps handled by the system",
      "Records kept in one place",
      "Staff see only the information they need",
      "Room to add features as the business grows",
    ],
    deliverables: [
      "A written description of features and user roles",
      "Screen designs or a clickable prototype",
      "The tested application",
      "Guidance for the people who will use it",
    ],
    process: [
      "Map how the task is done today and where it goes wrong",
      "Decide the smallest useful first version",
      "Build in stages that you can try yourself",
      "Test, release and plan the next improvements",
    ],
    faqs: [
      {
        q: "Do I need a mobile app or a web application?",
        a: "Many business tools work well as a web application, which opens in a browser on any device. A mobile app makes sense when you need phone features or app store distribution. We help you choose before you spend on either.",
      },
      {
        q: "Can we start small?",
        a: "Yes, and we usually recommend it. A focused first version shows what is useful before you invest in more features.",
      },
      {
        q: "Can you take over an application someone else built?",
        a: "Often, yes. We need access to the source code and hosting so that we can review its condition before committing to the work.",
      },
    ],
    related: ["ui-ux-design", "database-migration", "digital-solutions"],
    meta: {
      title: "App Development South Africa | NEXIFORCE",
      description:
        "Web and mobile app development for South African businesses. Custom applications, improvements to existing apps, bug fixes and ongoing maintenance.",
    },
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: Palette,
    summary: "Website and app screens that people understand without being shown how.",
    benefit: "Customers finish what they came to do.",
    headline: "Interfaces your customers understand the first time",
    intro:
      "UI design is how a website or app looks. UX design is how easily people can use it. We work on both, for new products and for ones that already exist.",
    problems: [
      "Customers phone to ask how your website or system works",
      "People start a form or an order and do not finish",
      "Your screens look inconsistent from one page to the next",
      "You want to see an idea before paying to build it",
    ],
    included: [
      "User interface design",
      "User experience improvements",
      "Wireframes and prototypes",
      "Website and application interface design",
    ],
    benefits: [
      "Fewer support questions about how things work",
      "Problems found on a prototype, where they are cheap to fix",
      "A consistent look across every screen",
      "Clear instructions for whoever builds it",
    ],
    deliverables: [
      "Wireframes showing structure and flow",
      "Finished screen designs for phone and desktop",
      "A clickable prototype where it helps",
      "Colours, type and components defined for reuse",
    ],
    process: [
      "Understand who uses the product and what they need to do",
      "Sketch the structure as simple wireframes",
      "Design the finished screens and review them with you",
      "Hand the designs over for development, by us or your own team",
    ],
    faqs: [
      {
        q: "Can you design something that another developer will build?",
        a: "Yes. We can hand over the designs with the measurements, colours and assets a developer needs.",
      },
      {
        q: "Do you redesign existing systems?",
        a: "Yes. We review the current screens, list what gets in people's way and start with the changes that matter most.",
      },
      {
        q: "What is a wireframe?",
        a: "A simple outline of a page without colours or images. It lets us agree on the structure before spending time on the finished look.",
      },
    ],
    related: ["website-development", "app-development", "graphic-design"],
    meta: {
      title: "UI/UX Design Services | NEXIFORCE",
      description:
        "UI/UX design for websites and applications: wireframes, prototypes and interface design that help South African businesses give customers a clearer experience.",
    },
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    icon: PenTool,
    summary: "Logos, company profiles, flyers and social graphics that belong together.",
    benefit: "Your business looks established wherever people see it.",
    headline: "A brand that looks the same everywhere it appears",
    intro:
      "We design the material your customers see: your logo, business cards, company profile, posters and social media graphics, for print and for screen.",
    problems: [
      "You have no logo, or one that does not suit the business any more",
      "Your flyers, social posts and documents all look different",
      "You need a company profile to send to clients or attach to tenders",
      "Your logo prints badly because the original files are missing",
    ],
    included: [
      "Business logos and branding",
      "Marketing posters and promotional flyers",
      "Social media graphics",
      "Business cards",
      "Company profiles",
      "Digital marketing graphics",
    ],
    benefits: [
      "Material that customers recognise as yours",
      "Files ready for printers and for social media",
      "Professional documents to put in front of clients",
      "A consistent look for others to follow",
    ],
    deliverables: [
      "Design concepts for your feedback",
      "Final artwork in the formats you need",
      "Print-ready and web-ready versions",
      "Colour and font details for later use",
    ],
    process: [
      "Discuss the business, the audience and where the design will be used",
      "Present a design direction",
      "Refine it with your feedback",
      "Supply the final files",
    ],
    faqs: [
      {
        q: "Which file formats will I receive?",
        a: "We agree this at the start, based on how you will use the design. Print and web usually need different files.",
      },
      {
        q: "Can you work with the logo I already have?",
        a: "Yes. We can design new material around it, or tidy it up if the original files are poor quality.",
      },
      {
        q: "Do you print as well?",
        a: "We supply print-ready artwork. Ask us if you need help arranging the printing.",
      },
    ],
    related: ["ui-ux-design", "website-development", "digital-solutions"],
    meta: {
      title: "Graphic Design for Small Businesses | NEXIFORCE",
      description:
        "Logos, branding, company profiles, business cards, flyers and social media graphics for South African small businesses and startups.",
    },
  },
  {
    slug: "database-cleaning",
    title: "Database Cleaning & Maintenance",
    icon: Database,
    summary: "Duplicates removed, errors corrected and records you can rely on again.",
    benefit: "Decisions and messages based on correct information.",
    headline: "Business records you can trust again",
    intro:
      "Customer lists, stock records and spreadsheets collect errors over time. We find them, agree with you how to correct them and help keep the data in good condition.",
    problems: [
      "The same customer appears several times",
      "Phone numbers, emails or addresses are missing or wrong",
      "Reports do not match what you know to be true",
      "Your system has become slow as the data has grown",
    ],
    included: [
      "Duplicate record identification",
      "Data quality checks",
      "Data validation",
      "Database maintenance",
      "Database performance optimisation",
    ],
    benefits: [
      "Less time spent checking which record is right",
      "Messages that reach the right customer",
      "Reports you can base decisions on",
      "Rules that catch bad data as it is entered",
    ],
    deliverables: [
      "A summary of the problems found",
      "Cleaning rules for your approval",
      "The cleaned data",
      "A record of what was changed",
      "Recommendations for keeping it clean",
    ],
    process: [
      "Review a sample and list the types of error",
      "Agree the rules, such as which duplicate to keep",
      "Clean a copy of the data and check the result with you",
      "Apply the changes and set up maintenance if you want it",
    ],
    faqs: [
      {
        q: "Is our original data safe?",
        a: "We work on a copy first and ask you to confirm the result before the live data is changed.",
      },
      {
        q: "Our data is in Excel, not a database. Can you still help?",
        a: "Yes. Spreadsheets can be cleaned in the same way, and we can advise whether it is time to move to a database.",
      },
      {
        q: "How do you handle personal information?",
        a: "We only need the data required for the work. Before you share any, we agree how it will be transferred, who can see it and when our copy is deleted.",
      },
    ],
    related: ["database-migration", "app-development", "digital-solutions"],
    meta: {
      title: "Database Cleaning & Maintenance | NEXIFORCE",
      description:
        "Database management for growing businesses: remove duplicates, correct errors, validate records and keep your business data accurate and fast.",
    },
  },
  {
    slug: "database-migration",
    title: "Database Restructuring & Migration",
    icon: ArrowRightLeft,
    summary: "Move from old systems and scattered files to one well-organised database.",
    benefit: "A sound base for new systems and reporting.",
    headline: "Move your data to a better structure without losing track of it",
    intro:
      "We reorganise databases that have outgrown their original design, and move information from one system to another with checks before and after.",
    problems: [
      "You are changing systems and need your records to come with you",
      "Information lives in several files that do not agree",
      "Adding a new feature or report has become difficult",
      "The database was never designed for the volume it now holds",
    ],
    included: [
      "Database structure improvements",
      "Migration between systems",
      "Database optimisation",
      "Data integrity checks",
    ],
    benefits: [
      "One place to look for each piece of information",
      "Faster searches and reports",
      "New systems start with complete records",
      "A structure that can take on more as you grow",
    ],
    deliverables: [
      "A plan showing where each piece of data will go",
      "A trial migration for you to check",
      "The completed migration",
      "Before-and-after record checks",
      "Documentation of the new structure",
    ],
    process: [
      "Review the current data and where it needs to go",
      "Design the new structure and map the old fields to it",
      "Run a trial migration and check the records together",
      "Back up, migrate and confirm the result",
    ],
    faqs: [
      {
        q: "Will our systems be offline during the migration?",
        a: "Some migrations need a short pause so that no new records are missed. We plan the timing with you beforehand.",
      },
      {
        q: "What happens if something goes wrong?",
        a: "We take a backup before starting and run a trial first, so there is a known point to return to.",
      },
      {
        q: "Should we clean the data before moving it?",
        a: "Usually, yes. Moving errors into a new system makes them harder to find later, so we often combine the two.",
      },
    ],
    related: ["database-cleaning", "app-development", "digital-solutions"],
    meta: {
      title: "Database Migration & Restructuring | NEXIFORCE",
      description:
        "Database restructuring and migration for South African businesses. Move from spreadsheets and old systems to one organised database, with integrity checks.",
    },
  },
  {
    slug: "domain-services",
    title: "Domain Registration & Domain Management",
    icon: Link2,
    summary: "Your web address chosen, registered, connected and renewed on time.",
    benefit: "You keep control of your name online.",
    headline: "Your web address, registered and looked after",
    intro:
      "A domain is your address on the internet, such as yourbusiness.co.za. We help you choose and register one, connect it to your website and email, and keep track of renewals.",
    problems: [
      "You are not sure which domain name to choose or where to buy it",
      "Your domain was registered by someone you can no longer reach",
      "Your website or email stopped working after a settings change",
      "You worry about missing a renewal and losing the name",
    ],
    included: [
      "Domain name advice and availability checks",
      "Registration of .co.za and other domains",
      "DNS set-up for your website and email",
      "Transfers between providers",
      "Renewal tracking",
    ],
    benefits: [
      "An address that matches your business name",
      "Email addresses on your own domain",
      "Clear records of who controls the domain",
      "Someone to ask when the settings need to change",
    ],
    deliverables: [
      "A shortlist of available names",
      "The registered or transferred domain",
      "Working website and email settings",
      "A record of login, ownership and renewal details",
    ],
    process: [
      "Check your current domain, or the names you would like",
      "Confirm the registration details with you",
      "Register or transfer, then connect website and email",
      "Test the set-up and record the renewal date",
    ],
    faqs: [
      {
        q: "Should I choose .co.za or .com?",
        a: "If your customers are mainly in South Africa, .co.za is familiar and shows that you are local. Some businesses register both to protect the name.",
      },
      {
        q: "Can I move a domain I already own?",
        a: "Usually, yes. You need access to the account or email address it was registered with. We guide you through the steps.",
      },
      {
        q: "Is a domain the same as a website?",
        a: "No. The domain is the address and the website is what people see when they get there. You need both, and we can help with each.",
      },
    ],
    related: ["website-development", "digital-solutions", "graphic-design"],
    meta: {
      title: "Domain Registration & Management | NEXIFORCE",
      description:
        "Domain services for South African businesses: .co.za registration, transfers, DNS set-up for websites and email, and renewal management.",
    },
  },
  {
    slug: "digital-solutions",
    title: "Other Digital Solutions",
    icon: Layers,
    summary: "Have a problem that does not fit a category? Tell us what is going wrong.",
    benefit: "Advice on the right next step before you spend.",
    headline: "Not sure what you need? Start with the problem",
    intro:
      "Not every business problem arrives with a label. Describe what is slowing you down and we will tell you whether technology can help, and what a sensible first step looks like.",
    problems: [
      "You know something is inefficient but not what would fix it",
      "Your tools do not share information with each other",
      "You have had conflicting technical advice",
      "Your project touches several services at once",
    ],
    included: [
      "Custom digital solutions",
      "Technology consulting",
      "Projects that combine several services",
      "Other enquiries",
    ],
    benefits: [
      "A clear explanation of your options",
      "Advice sized to your business and budget",
      "One contact for a project with several parts",
    ],
    deliverables: [
      "A summary of the problem as we understand it",
      "Recommended options with their trade-offs",
      "A quote for the option you choose",
    ],
    process: [
      "Tell us what is happening today",
      "We ask questions until the problem is clear",
      "We recommend an option, including when that is to change nothing",
      "If you go ahead, we plan and deliver the work",
    ],
    faqs: [
      {
        q: "What if you cannot help?",
        a: "We will say so. If the work falls outside what we do well, it is better for both of us to know early.",
      },
      {
        q: "Do I need a technical brief?",
        a: "No. A few sentences about what you do and what is going wrong are enough to start.",
      },
    ],
    related: ["app-development", "website-development", "database-cleaning"],
    meta: {
      title: "Digital Solutions for Businesses | NEXIFORCE",
      description:
        "Custom digital solutions and technology consulting for South African small businesses, startups and growing companies. Start with the problem.",
    },
  },
];

export const getService = (slug: string | undefined) => services.find((s) => s.slug === slug);
