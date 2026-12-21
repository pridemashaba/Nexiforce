import LegalPage, { LegalContact, type LegalSection } from "../components/LegalPage";
import { useCookieConsent } from "../contexts/cookieConsentContext";

const stored = [
  {
    name: "Your cookie choice",
    category: "Necessary, always on",
    detail: "Records whether you accepted or rejected optional storage, so that we do not ask on every visit.",
    key: "nexiforce_cookie_consent",
  },
  {
    name: "Your unfinished enquiry",
    category: "Preferences, only with your permission",
    detail:
      "Keeps the answers you have typed in the contact form, in this browser only, so you can finish later. It is deleted when you send the enquiry, clear the form or turn Preferences off.",
    key: "nexiforce_enquiry_draft",
  },
];

function SettingsButton() {
  const { openSettings } = useCookieConsent();
  return <button type="button" onClick={openSettings} className="btn btn-primary">Open cookie settings</button>;
}

const sections: LegalSection[] = [
  {
    id: "about-cookies",
    title: "What cookies are",
    body: (
      <p>
        Cookies are small text files that a website places on your device. Websites can also save information in your
        browser&rsquo;s local storage, which works in a similar way. This website uses local storage and does not set
        cookies of its own. We use the word &ldquo;cookies&rdquo; for both.
      </p>
    ),
  },
  {
    id: "what-we-store",
    title: "What we store",
    body: (
      <dl className="divide-y divide-line border-y border-line">
        {stored.map((item) => (
          <div key={item.key} className="py-5">
            <dt className="font-bold text-ink">{item.name}</dt>
            <dd className="mt-1 text-[0.9375rem] font-semibold">{item.category}</dd>
            <dd className="mt-2">{item.detail}</dd>
            <dd className="mt-2 break-words text-sm">Stored as: {item.key}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "not-used",
    title: "What we do not use",
    body: (
      <p>
        We do not use analytics, advertising pixels or marketing trackers. If that changes, we will update this policy and
        ask for your permission before any optional tool is loaded.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <>
        <p>These services are contacted only when you choose to use them, and their own terms apply:</p>
        <ul>
          <li><strong>Formspree</strong> receives your answers when you send the contact form.</li>
          <li><strong>WhatsApp</strong> opens when you follow a WhatsApp link.</li>
        </ul>
      </>
    ),
  },
  {
    id: "manage",
    title: "Change your preferences",
    body: (
      <>
        <p>You can change your choice at any time here, or through the <strong>Cookie settings</strong> link at the bottom of every page.</p>
        <SettingsButton />
        <p>You can also clear this website&rsquo;s stored data in your browser settings. We will then ask for your choice again.</p>
      </>
    ),
  },
  { id: "questions", title: "Questions", body: <><p>Contact us about this policy using these details:</p><LegalContact /></> },
];

export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie Policy"
      lead="What this website stores in your browser, what it does not use, and how to change your preferences."
      updated={{ iso: "2026-12-21", label: "21 December 2026" }}
      sections={sections}
      note="This policy is provided for transparency. It is not legal advice and does not guarantee legal compliance."
    />
  );
}
