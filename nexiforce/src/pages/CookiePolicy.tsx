import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import { usePageMeta } from "../hooks/usePageMeta";
import { site } from "../data/site";

export default function CookiePolicy() {
  usePageMeta(
    "Cookie Policy — Nexiforce",
    "Nexiforce cookie policy: what cookies we use, why, and how to manage your preferences."
  );

  return (
    <article className="bg-white">
      <section className="bg-navy py-16 md:py-20">
        <div className="container-wide">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">Legal</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-white">Cookie Policy</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            What cookies we use, why we use them, and how to manage your preferences.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-slate-700 leading-relaxed">
            <p className="text-sm text-slate-500 mb-8">
              Last updated: {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            <SectionHeading eyebrow="Introduction" title="What are cookies" />
            <p className="mb-6">
              Cookies are small text files placed on your device when you visit a website. They help the site work,
              remember your preferences, and provide analytics. This policy explains the categories of cookies used on the
              Nexiforce website and how you can control them.
            </p>

            <SectionHeading eyebrow="Consent" title="Your cookie choices" />
            <p className="mb-6">
              When you first visit our site, a cookie consent banner lets you accept all cookies, reject optional cookies,
              or manage your preferences. Your choice is saved and remembered across visits. You can change your
              preferences at any time using the <strong>Cookie settings</strong> link in the footer.
            </p>
            <p className="mb-6">
              Strictly necessary cookies are always active because the site cannot function without them. Optional
              categories &mdash; analytics, marketing, and preferences &mdash; are only used if you give consent. No
              optional tracking scripts are loaded before you consent.
            </p>

            <SectionHeading eyebrow="Cookie categories" title="Cookies we use" />
            <table className="w-full mb-6 border-collapse border border-slate-200 text-sm text-slate-600">
              <thead>
                <tr className="bg-slate-50 text-navy font-semibold">
                  <th className="border border-slate-200 p-3 text-left">Category</th>
                  <th className="border border-slate-200 p-3 text-left">Purpose</th>
                  <th className="border border-slate-200 p-3 text-left">Required?</th>
                  <th className="border border-slate-200 p-3 text-left">Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="border border-slate-200 p-3 font-medium text-navy">Strictly Necessary</td>
                  <td className="border border-slate-200 p-3">Enables core site functionality such as navigation, form
                    handling, and cookie-consent preferences.</td>
                  <td className="border border-slate-200 p-3">Always on</td>
                  <td className="border border-slate-200 p-3">Session/consent cookies</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="border border-slate-200 p-3 font-medium text-navy">Analytics</td>
                  <td className="border border-slate-200 p-3">Helps us understand how visitors use the site so we can
                    improve it. Data is aggregated and anonymous.</td>
                  <td className="border border-slate-200 p-3">Optional</td>
                  <td className="border border-slate-200 p-3">None currently active</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="border border-slate-200 p-3 font-medium text-navy">Marketing</td>
                  <td className="border border-slate-200 p-3">Used to show relevant advertising and measure campaign
                    effectiveness.</td>
                  <td className="border border-slate-200 p-3">Optional</td>
                  <td className="border border-slate-200 p-3">None currently active</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="border border-slate-200 p-3 font-medium text-navy">Preferences</td>
                  <td className="border border-slate-200 p-3">Remembers your settings such as language or region.</td>
                  <td className="border border-slate-200 p-3">Optional</td>
                  <td className="border border-slate-200 p-3">None currently active</td>
                </tr>
              </tbody>
            </table>

            <SectionHeading eyebrow="Third-party services" title="Third-party cookies and services" />
            <p className="mb-6">
              The following third-party services may set cookies or process technical data when you use our site:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
              <li>
                <strong>Google Fonts:</strong> loads the Inter typeface. Google may process technical data such as your
                IP address in line with Google&rsquo;s privacy policy.
              </li>
              <li>
                <strong>Formspree:</strong> processes contact-form submissions (not cookies set on your browser).
              </li>
              <li>
                <strong>WhatsApp (wa.me):</strong> opening a WhatsApp chat is subject to WhatsApp&rsquo;s own terms.
              </li>
            </ul>
            <p className="mb-6">
              We do not load Google Analytics, advertising pixels, or marketing trackers, and we do not introduce tracking
              scripts that are not required to run the website.
            </p>

            <SectionHeading eyebrow="Managing cookies" title="How to manage your preferences" />
            <p className="mb-6">
              You can accept or reject optional cookie categories through our consent banner, or at any time through the
              <strong>Cookie settings</strong> link in the footer. Your preference is stored in your browser and
              remembered across visits.
            </p>
            <p className="mb-6">
              You may also delete or block cookies through your browser settings. Blocking strictly necessary cookies may
              prevent the website from working correctly.
            </p>

            <SectionHeading eyebrow="Contact" title="Questions" />
            <p className="mb-6">
              Questions about this Cookie Policy may be directed to us using the details below:
            </p>
            <div className="bg-grey rounded-xl p-5 mb-6">
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                <li>Email: {site.email}</li>
                <li>Phone: {site.phone}</li>
                <li>Location: {site.location}</li>
              </ul>
            </div>

            <p className="text-xs text-slate-500">
              This policy is provided for transparency purposes only and does not constitute legal advice. It does not
              guarantee legal compliance.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </article>
  );
}
