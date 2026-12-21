import { Link } from "react-router-dom";
import LegalPage, { LegalContact, type LegalSection } from "../components/LegalPage";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        NEXIFORCE is a South African technology and digital solutions company. This policy explains how we collect, use and
        protect personal information when you visit this website or contact us. It is written with the Protection of
        Personal Information Act, 2013 (POPIA) in mind.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We collect the information you choose to give us through the contact form, by email, by phone or on WhatsApp. The form asks for:</p>
        <ul>
          <li>Your full name and email address</li>
          <li>Your business name and phone or WhatsApp number (optional)</li>
          <li>The service you need and a description of your project</li>
          <li>Your budget range and any additional information (optional)</li>
        </ul>
        <p>Please do not send sensitive personal information, such as health details or identity numbers, through the form.</p>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we collect it",
    body: (
      <ul>
        <li>To respond to your enquiry and prepare a quote</li>
        <li>To communicate with you about your project</li>
        <li>To meet legal and regulatory obligations</li>
      </ul>
    ),
  },
  {
    id: "service-providers",
    title: "Service providers",
    body: (
      <>
        <p>These companies help us operate the website and may process information outside South Africa:</p>
        <ul>
          <li><strong>Formspree</strong> receives contact form submissions and delivers them to us by email.</li>
          <li><strong>WhatsApp</strong> handles the conversation if you follow a WhatsApp link. Its own terms and privacy policy apply.</li>
          <li><strong>Vercel</strong> hosts the website and may keep standard infrastructure logs, such as IP addresses.</li>
        </ul>
        <p>We do not sell your personal information or share it with marketers.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Storage and security",
    body: (
      <p>
        We keep enquiries only for as long as we need them to respond and for reasonable record-keeping. We take
        reasonable steps to protect personal information, but no method of sending or storing data online is completely secure.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        This website has no analytics or advertising trackers. With your permission, it can save an unfinished enquiry in
        your browser. Read the <Link to="/cookie-policy" className="inline-link">Cookie Policy</Link> for details.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under POPIA, you may have the right to:</p>
        <ul>
          <li>Ask what personal information we hold about you</li>
          <li>Ask us to correct or delete it</li>
          <li>Object to how we process it</li>
          <li>Withdraw consent where we rely on it</li>
          <li>Complain to the Information Regulator</li>
        </ul>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us about privacy",
    body: <><p>Send questions and requests about your personal information to our Information Officer using these details:</p><LegalContact /></>,
  },
  {
    id: "information-regulator",
    title: "Information Regulator",
    body: (
      <>
        <p>If you are not satisfied with how we handled your information, you can complain to the Information Regulator (South Africa):</p>
        <ul className="break-words">
          <li>
            Website:{" "}
            <a className="inline-link" href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
              inforegulator.org.za<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>Complaints: <a className="inline-link" href="mailto:POPIAComplaints@inforegulator.org.za">POPIAComplaints@inforegulator.org.za</a></li>
          <li>Phone: <a className="inline-link" href="tel:+27100235200">010 023 5200</a></li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="How NEXIFORCE collects, uses and protects your personal information."
      updated={{ iso: "2026-12-21", label: "21 December 2026" }}
      sections={sections}
      note="This policy is provided for transparency. It is not legal advice and does not guarantee legal compliance."
    />
  );
}
