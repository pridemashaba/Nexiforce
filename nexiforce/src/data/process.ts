export type ProcessStep = { title: string; body: string; expect: string };

export const processSteps: ProcessStep[] = [
  {
    title: "Discovery and consultation",
    body: "We talk through your business, your customers and the problem you want solved.",
    expect: "A conversation in plain language, with no technical preparation needed.",
  },
  {
    title: "Requirements and planning",
    body: "We agree what will be built, what will not, and what we need from you.",
    expect: "A written scope and quote to approve before work starts.",
  },
  {
    title: "Design and development",
    body: "We design and build in stages, so you can steer the work early.",
    expect: "Progress you can look at and comment on along the way.",
  },
  {
    title: "Testing and quality assurance",
    body: "We check the work on real screen sizes, follow every link and test every form.",
    expect: "A review round with you before anything goes live.",
  },
  {
    title: "Launch and handover",
    body: "We put the finished work live and show you how to use it.",
    expect: "A walkthrough, plus the access details you need.",
  },
  {
    title: "Ongoing support",
    body: "We can stay on to maintain, fix and improve what we built.",
    expect: "Support agreed to suit how much help you want.",
  },
];
