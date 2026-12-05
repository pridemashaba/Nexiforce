import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import { usePageMeta } from "../hooks/usePageMeta";
import { site } from "../data/site";

export default function PrivacyPolicy() {
  usePageMeta(
    "Privacy Policy — Nexiforce",
    "Nexiforce privacy policy: how we collect, use, and protect your personal information in accordance with POPIA."
  );

  return (
    <article className="bg-white">
      <section className="bg-navy py-16 md:py-20">
        <div className="container-wide">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">Legal</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-white">Privacy Policy</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            How Nexiforce collects, uses, and protects your personal information.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-slate-700 leading-relaxed">
            <p className="text-sm text-slate-500 mb-8">
              Last updated: {new Date().toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            <SectionHeading eyebrow="Introduction" title="Who we are" />
            <p className="mb-6">
              Nexiforce is a South African technology and digital solutions company. This privacy policy explains how we
              collect, use, disclose, and protect personal information when you visit our website or contact us. We are
              committed to protecting your privacy in line with the South African Protection of Personal Information Act,
              2013 (POPIA).
            </p>

            <SectionHeading eyebrow="Information we collect" title="What we collect" />
            <p className="mb-6">
              We collect only the information you voluntarily provide to us. This may include:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
              <li>Name</li>
              <li>Business or organisation name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Service of interest</li>
              <li>Project description or enquiry details</li>
            </ul>
            <p className="mb-6">
              We do not knowingly collect sensitive personal information as defined by POPIA (such as religious or
              philosophical beliefs, race, health information, or criminal history) through our website. If you provide
              such information in a message, you do so voluntarily.
            </p>

            <SectionHeading eyebrow="Purpose" title="Why we collect information" />
            <p className="mb-6">
              We collect personal information to:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
              <li>Respond to your enquiries and provide quotes for our services</li>
              <li>Communicate with you about your project</li>
              <li>Improve our website and services</li>
              <li>Meet legal and regulatory obligations</li>
            </ul>

            <SectionHeading eyebrow="Contact form" title="Formspree contact form" />
            <p className="mb-6">
              Our contact form is powered by Formspree. When you submit the form, your name, email, phone, business
              name, service selection, and message are sent to Formspree and delivered to us by email. Formspree processes
              this data on our behalf. You can read Formspree&rsquo;s privacy policy at formspree.io. Submissions are used
              only to respond to your enquiry and are not used for marketing unless you ask us to.
            </p>

            <SectionHeading eyebrow="Third parties" title="Third-party service providers" />
            <p className="mb-6">
              We use the following third parties to operate the website:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
              <li>
                <strong>Formspree:</strong> contact form processing and email delivery.
              </li>
              <li>
                <strong>WhatsApp (wa.me):</strong> clicking a WhatsApp link opens a chat in WhatsApp. WhatsApp&rsquo;s own
                terms and privacy policy apply to that conversation.
              </li>
              <li>
                <strong>Google Fonts:</strong> fonts are loaded from Google&rsquo;s servers. Google may process
                technical data such as your IP address in accordance with its own privacy policy.
              </li>
              <li>
                <strong>Vercel:</strong> website hosting and delivery. Vercel may collect standard infrastructure logs
                (such as IP addresses) as part of operating the service.
              </li>
            </ul>
            <p className="mb-6">
              We do not sell your personal information to third parties and do not share it with marketers.
            </p>

            <SectionHeading eyebrow="Retention and security" title="Data retention and security" />
            <p className="mb-6">
              We retain contact form submissions only for as long as needed to respond to your enquiry and for reasonable
              record-keeping. We protect personal information with appropriate technical and organisational measures, but
              no method of transmission over the internet or electronic storage is 100% secure.
            </p>

            <SectionHeading eyebrow="Cookies" title="Cookies and similar technologies" />
            <p className="mb-6">
              We use cookies and similar technologies to operate the website, analyse traffic, and remember your
              preferences. You can manage your cookie choices using the Cookie Settings link in the footer or our banner.
              See our <Link to="/cookie-policy">Cookie Policy</Link> for full details.
            </p>

            <SectionHeading eyebrow="Your rights" title="Your rights under POPIA" />
            <p className="mb-6">
              Under POPIA, you may have the right to:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
              <li>Request access to personal information we hold about you</li>
              <li>Request correction or deletion of your personal information</li>
              <li>Object to the processing of your personal information</li>
              <li>Withdraw consent where processing is based on consent</li>
              <li>Complain to the Information Regulator</li>
            </ul>
            <p className="mb-6">
              To exercise any of these rights, or to ask a question about this policy, contact us using the details below.
            </p>

            <SectionHeading eyebrow="Complaints" title="Information Regulator" />
            <p className="mb-6">
              If you believe we have not handled your personal information in accordance with POPIA, you may submit a
              complaint to the Information Regulator (South Africa):
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm text-slate-600 mb-6">
              <li>Website: https://inforegulator.org.za</li>
              <li>Email: complaints@inforegulator.org.za</li>
              <li>Telephone: +27 (0)12 406 4818</li>
            </ul>

            <SectionHeading eyebrow="Contact us" title="Information Officer" />
            <p className="mb-6">
              Questions about this policy or requests under POPIA may be directed to our Information Officer via the
              general contact details below. We do not publish a separate registration number or dedicated Information
              Officer name; all privacy matters are handled through the channels listed here.
            </p>
            <div className="bg-grey rounded-xl p-5 mb-6">
              <p className="mb-2 text-sm font-semibold text-navy">Contact</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                <li>Email: {site.email}</li>
                <li>Phone: {site.phone}</li>
                <li>Location: {site.location}</li>
              </ul>
            </div>

            <p className="text-xs text-slate-500">
              This policy is provided for transparency purposes only and does not constitute legal advice. It does not
              guarantee legal compliance. You should consult a qualified legal practitioner regarding your obligations
              under POPIA.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </article>
  );
}
