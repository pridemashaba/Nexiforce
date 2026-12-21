# Website audit and transformation, December 2026

The audit covers the live site and code as they were on 21 December 2026, before the rebuild. "Reproduced" means the
problem was seen in a browser or an HTTP response, not only in the code.

The site is Vite + React + Tailwind, not Next.js. The stack was kept. Prerendering at build time provides the search and
speed benefits without a migration.

## Findings

| Priority | Problem found | Business impact | What was done | Main files |
| --- | --- | --- | --- | --- |
| Critical | The contact form removed spaces while typing: "John Smith" became "JohnSmith" (reproduced) | Enquiries arrived unreadable, and visitors may have given up | Text is cleaned only on sending; a test covers it | `lib/enquiry.ts`, `components/EnquiryForm.tsx` |
| Critical | Canonical and sharing URLs pointed to `your-domain.co.za` (reproduced) | Told Google the real site was elsewhere | Each page has its own correct canonical URL | `lib/pageMeta.ts`, `scripts/prerender.mjs` |
| High | Every address returned the same empty HTML and head tags; no sitemap or robots.txt (reproduced) | Weak search visibility and link previews | 15 prerendered pages with their own metadata, structured data, sitemap and robots.txt | `scripts/prerender.mjs` |
| High | "Try again" after a failed submission erased the whole form | Lost leads | Answers stay in the form | `components/EnquiryForm.tsx` |
| High | "Leave this field empty" was visible on the form (reproduced) | Confusing and unprofessional | Hidden spam trap using Formspree's own field | `components/EnquiryForm.tsx` |
| High | "Learn more" went to the top of the services page, not to the service | Dead end in the main journey | A page for every service; old `#service` links work | `pages/ServiceDetail.tsx`, `components/RouteEffects.tsx` |
| High | The cookie notice described analytics the site does not have, and its switches controlled nothing | Misleading to visitors | Accurate text; the one optional setting works | `components/CookieBanner.tsx`, `lib/cookieConsent.ts` |
| High | Home page weighed 3.7 MB because the logo and favicon were 1.9 MB each (reproduced) | Costly on mobile data | About 0.16 MB on a phone | `src/assets/`, `public/` |
| High | "More projects coming soon" placeholder | Made the company look inactive | One real project, shown properly | `data/projects.ts` |
| Medium | Domain services missing; the text said "six services" and listed seven | Lost enquiries, inconsistent message | Eight services, consistently described | `data/services.ts` |
| Medium | Unknown addresses returned 200 instead of 404 (reproduced) | Search engines can index error pages | Real 404 page and status | `vercel.json` |
| Medium | Privacy and cookie policies always showed today's date and outdated regulator contacts | Undermines trust | Fixed dates; contacts checked on the regulator's website | `pages/PrivacyPolicy.tsx`, `pages/CookiePolicy.tsx` |
| Medium | 4 dependency advisories (1 critical, 1 high) | Security exposure | React Router 7 and Vite 7; 0 advisories | `package.json` |
| Medium | Security policy was report-only, so it blocked nothing | No protection from injected scripts | Enforced and stricter | `vercel.json` |
| Medium | Low contrast, skipped heading levels, untrapped dialogs, 10px text | Hard to use for some customers | 0 automated WCAG A/AA violations | Throughout |
| Low | No lint command, tests or strict type checks | Bugs reach customers | All three added, with `npm run check` | `tests/`, `package.json` |

## Lighthouse

Lab results from one run per page. The new build was measured on a local server using the production security headers,
so measure again after deployment.

| Page (mobile) | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Previous home page, live | 96 | 95 | 100 | 92 |
| New home page | 100 | 100 | 100 | 100 |
| New services page | 100 | 100 | 100 | 100 |
| New website development page | 100 | 100 | 100 | 100 |
| New contact page | 100 | 100 | 100 | 100 |
| New work page | 100 | 100 | 100 | 100 |
