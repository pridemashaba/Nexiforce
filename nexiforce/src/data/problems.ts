export type Problem = { problem: string; solution: string; service: string; linkLabel: string };

export const problems: Problem[] = [
  {
    problem: "Customers look us up and find nothing.",
    solution: "A professional website that explains what you do and makes you easy to contact.",
    service: "website-development",
    linkLabel: "Website development",
  },
  {
    problem: "We have a website, but it looks dated and nobody finds it.",
    solution: "A redesign that works on phones, loads quickly and is structured so search engines can read it.",
    service: "website-development",
    linkLabel: "Website improvements",
  },
  {
    problem: "Our team retypes the same information all day.",
    solution: "A web or mobile application that handles the repetitive steps and keeps records in one place.",
    service: "app-development",
    linkLabel: "App development",
  },
  {
    problem: "Our customer list is full of duplicates and old details.",
    solution: "A database clean-up that removes duplicates, corrects errors and helps stop them coming back.",
    service: "database-cleaning",
    linkLabel: "Database cleaning",
  },
  {
    problem: "Our information is spread across spreadsheets and old systems.",
    solution: "One well-structured database, with your records moved across and checked.",
    service: "database-migration",
    linkLabel: "Database migration",
  },
  {
    problem: "People find our system confusing to use.",
    solution: "Interface design based on what your customers and staff are trying to get done.",
    service: "ui-ux-design",
    linkLabel: "UI/UX design",
  },
];
