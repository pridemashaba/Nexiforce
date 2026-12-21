# NEXIFORCE website

The website at https://www.nexiforce.co.za/, built with React, TypeScript, Vite and Tailwind CSS and hosted on Vercel.

Every page is prerendered to static HTML at build time, then hydrated by React in the browser.

## Commands

Requires Node 20.19 or later.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check, build and prerender into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run lint` | Run ESLint |
| `npm test` | Test the enquiry logic and the built pages (build first) |
| `npm run check` | Lint, build and test. Run this before deploying |

## Where to change things

| To change | Edit |
| --- | --- |
| Email, phone, WhatsApp number, navigation | `src/data/site.ts` |
| Services: text, FAQs, page titles | `src/data/services.ts` |
| Portfolio projects | `src/data/projects.ts` and `src/assets/work/` |
| Process, problems, reasons to choose us | `src/data/process.ts`, `problems.ts`, `reasons.ts` |
| Titles and descriptions of the other pages | `src/lib/pageMeta.ts` |
| Colours, type, spacing, shadows | `tailwind.config.js` |
| Buttons, form fields, links | `src/index.css` |
| Form rules, budget ranges, Formspree address | `src/lib/enquiry.ts` |
| Security headers and caching | `vercel.json` |

A new service in `services.ts` gets its page, sitemap entry and links automatically. For any other new page, add a
route in `src/App.tsx` and an entry in `src/lib/pageMeta.ts`. In both cases, update the page count in `tests/build.test.mjs`.

## Things to know

- **Security policy.** `vercel.json` blocks scripts, styles and connections from other domains. To add a tool such as
  analytics, allow its domain there, and follow the note in `src/lib/cookieConsent.ts` so it loads only with consent.
- **No inline styles.** The policy also blocks `style="..."` in prerendered HTML. Use classes. A test checks this.
- **Unknown addresses** return `404.html` with a 404 status, so `vercel.json` has no catch-all rewrite.
- **Policy pages** carry a fixed "last updated" date. Change it when the text changes.
