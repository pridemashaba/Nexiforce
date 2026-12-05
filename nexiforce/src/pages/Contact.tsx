import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import WhatsAppButton from "../components/WhatsAppButton";
import { services } from "../data/services";
import { site } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  description: string;
};

const initial: FormState = {
  name: "", business: "", email: "", phone: "", service: "", description: "",
};

type SubmitStatus = "idle" | "success" | "error";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkjrlaqb";

const sanitize = (value: string): string => value.trim().replace(/<[^>]*>/g, "");

export default function Contact() {
  usePageMeta(
    "Contact — Nexiforce",
    "Get in touch with Nexiforce for a quote or to discuss your project."
  );

  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypotFilled, setHoneypotFilled] = useState(false);

  useEffect(() => {
    const input = honeypotRef.current;
    if (!input) return;
    const onInput = () => setHoneypotFilled(input.value.length > 0);
    input.addEventListener("input", onInput);
    return () => input.removeEventListener("input", onInput);
  }, []);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: sanitize(value) }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email.";
    if (!form.service) next.service = "Please choose a service.";
    if (!form.description.trim() || form.description.trim().length < 10)
      next.description = "Please describe your project (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypotFilled) {
      // Honeypot filled: likely a bot. Silently ignore without revealing protection.
      setForm(initial);
      setErrors({});
      setSubmitStatus("idle");
      setSubmitError(null);
      return;
    }
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitStatus("idle");

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("business", form.business);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    formData.append("service", form.service);
    formData.append("Message", form.description);
    formData.append("replyto", form.email);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitStatus("success");
        setForm(initial);
        setErrors({});
        formRef.current?.reset();
      } else {
        setSubmitStatus("error");
        setSubmitError("Failed to send your message. Please try again or contact us via WhatsApp.");
      }
    } catch {
      setSubmitStatus("error");
      setSubmitError("Network error. Please check your connection or contact us via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(initial);
    setErrors({});
    setSubmitStatus("idle");
    setSubmitError(null);
    formRef.current?.reset();
  };

  return (
    <>
      <section className="bg-navy">
        <div className="container-wide py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-light">Contact</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-white">Let's talk about your project.</h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            Fill in the form and we will get back to you. Prefer a quick conversation? Use WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-wide py-16 grid gap-10 md:grid-cols-[1fr,380px]">
          <div>
            {submitStatus === "success" ? (
              <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                  <CheckCircle2 size={18} /> Message sent
                </div>
                <p className="mt-2 text-sm text-emerald-800">
                  Thank you for your enquiry. We have received your message and will get back to you shortly.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
                  >
                    Submit another enquiry
                  </button>
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                      `Hello NEXIFORCE! I just submitted an enquiry form on your website. Name: ${form.name}. Email: ${form.email}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-5 py-3 text-sm font-semibold text-white hover:bg-green-600 transition"
                  >
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            ) : (submitStatus === "error" ? (
              <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
                <div className="flex items-center gap-2 text-red-700 font-semibold">
                  <AlertCircle size={18} /> Submission failed
                </div>
                <p className="mt-2 text-sm text-red-800">{submitError}</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition"
                  >
                    Try again
                  </button>
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                      `Hello NEXIFORCE! I tried to submit an enquiry form on your website but it failed. Name: ${form.name}. Email: ${form.email}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-5 py-3 text-sm font-semibold text-white hover:bg-green-600 transition"
                  >
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
                <SectionHeading eyebrow="Enquiry form" title="Tell us what you need" />

                <p className="mt-2 text-xs text-slate-500">
                  We only use your details to respond to your enquiry. We do not sell or share your information with
                  marketers. Read our <Link to="/privacy-policy" className="text-brand hover:underline">Privacy Policy</Link>.
                </p>

                {/* Honeypot field: hidden from users, filled by bots */}
                <div className="block">
                  <span className="mb-1 block text-sm font-medium text-navy">Leave this field empty</span>
                  <input
                    id="hp-field"
                    ref={honeypotRef}
                    name="hp"
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute -mt-px left-0 w-px h-px border-0 p-0 -space-x-px opacity-0 outline-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name *" error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputCls(errors.name)}
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Business name">
                    <input
                      value={form.business}
                      onChange={(e) => update("business", e.target.value)}
                      className={inputCls()}
                      autoComplete="organization"
                    />
                  </Field>
                  <Field label="Email *" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls(errors.email)}
                      autoComplete="email"
                    />
                  </Field>
                  <Field label="Phone number">
                    <input
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={inputCls()}
                      autoComplete="tel"
                    />
                  </Field>
                </div>

                <Field label="Service required *" error={errors.service}>
                  <select
                    value={form.service}
                    onChange={(e) => update("service", e.target.value)}
                    className={inputCls(errors.service)}
                    disabled={isSubmitting}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Project description *" error={errors.description}>
                  <textarea
                    rows={5}
                    value={form.description}
                    onChange={(e) => update("description", e.target.value)}
                    className={inputCls(errors.description)}
                    disabled={isSubmitting}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={isSubmitting || honeypotFilled}
                  className="mt-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 transition disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending…" : "Submit"}
                </button>
              </form>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">Direct contact</h3>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex items-center gap-2"><Mail size={16} className="text-brand" /> {site.email}</li>
                <li className="flex items-center gap-2"><Phone size={16} className="text-brand" /> {site.phone}</li>
                <li className="flex items-center gap-2"><MapPin size={16} className="text-brand" /> {site.location}</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">WhatsApp</h3>
              <p className="mt-2 text-sm text-slate-600">
                Quickest way to reach us on WhatsApp.
              </p>
              <div className="mt-3"><WhatsAppButton /></div>
            </div>

            <div className="rounded-xl bg-grey p-5 text-sm text-slate-600 flex gap-2">
              <AlertCircle size={16} className="text-brand shrink-0 mt-0.5" />
              Contact Nexiforce using the details above.
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-navy">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

const inputCls = (error?: string) =>
  `w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand ${
    error ? "border-red-400" : "border-slate-300"
  }`;
