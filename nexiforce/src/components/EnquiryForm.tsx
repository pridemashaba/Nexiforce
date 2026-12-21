import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useCookieConsent } from "../contexts/cookieConsentContext";
import { getService, services } from "../data/services";
import {
  budgetRanges, emptyEnquiry, limits, submitEnquiry, validateEnquiry, type EnquiryErrors, type EnquiryForm as Form,
} from "../lib/enquiry";
import { clearDraft, loadDraft, saveDraft } from "../lib/enquiryDraft";
import WhatsAppLink from "./WhatsAppLink";

type Status = { type: "idle" } | { type: "sending" } | { type: "sent"; name: string; service: string } | { type: "failed"; message: string };

const fieldOrder: (keyof Form)[] = ["name", "business", "email", "phone", "service", "description", "budget", "additional"];

export default function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const { isReady, isEnabled } = useCookieConsent();
  const canSaveDraft = isEnabled("preferences");

  const [form, setForm] = useState<Form>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [restored, setRestored] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);
  const hasLoadedDraft = useRef(false);

  // A service page links here with ?service=slug. Read after hydration, because the prerendered page has no query.
  const requestedService = getService(searchParams.get("service") ?? undefined)?.title;
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- see above
    if (requestedService) setForm((f) => ({ ...f, service: requestedService }));
  }, [requestedService]);

  useEffect(() => {
    if (!isReady || hasLoadedDraft.current) return;
    hasLoadedDraft.current = true;
    const draft = canSaveDraft ? loadDraft() : null;
    if (!draft) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser storage is only readable after hydration
    setForm((f) => ({ ...draft, service: requestedService ?? draft.service, name: f.name || draft.name }));
    setRestored(true);
  }, [isReady, canSaveDraft, requestedService]);

  useEffect(() => {
    if (status.type === "sent") sentRef.current?.focus();
  }, [status.type]);

  const update = (key: keyof Form, value: string) => {
    const next = { ...form, [key]: value };
    setForm(next);
    // Once a field has an error, re-check it as it is corrected.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: validateEnquiry(next)[key] }));
    if (canSaveDraft) saveDraft(next);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.type === "sending") return;

    const found = validateEnquiry(form);
    setErrors(found);
    const firstInvalid = fieldOrder.find((key) => found[key]);
    if (firstInvalid) {
      setStatus({ type: "idle" });
      formRef.current?.querySelector<HTMLElement>(`#enquiry-${firstInvalid}`)?.focus();
      return;
    }

    setStatus({ type: "sending" });
    const result = await submitEnquiry(form, honeypotRef.current?.value ?? "");
    if (result.ok) {
      setStatus({ type: "sent", name: form.name.trim(), service: form.service });
      setForm(emptyEnquiry);
      setRestored(false);
      clearDraft();
    } else {
      // The answers stay in the form so nothing has to be typed again.
      setStatus({ type: "failed", message: result.message });
    }
  };

  if (status.type === "sent") {
    return (
      <div role="status" className="rounded-card border border-line bg-mist p-6 sm:p-8">
        <CheckCircle2 size={36} className="text-whatsapp" aria-hidden="true" />
        <h2 ref={sentRef} tabIndex={-1} className="mt-4 text-h2 outline-none">Thank you, your enquiry has been sent</h2>
        <p className="mt-3 max-w-measure leading-relaxed text-ink-soft">
          We have your message about {status.service} and will reply by email. If you would like to add something now, send
          us a WhatsApp message.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink message={`Hello NEXIFORCE! I just submitted an enquiry on your website about ${status.service}. My name is ${status.name}.`} />
          <button type="button" onClick={() => setStatus({ type: "idle" })} className="btn btn-outline">Send another enquiry</button>
        </div>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const sending = status.type === "sending";

  const fieldProps = (key: keyof Form, hasHint = false) => ({
    id: `enquiry-${key}`,
    name: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) => update(key, e.target.value),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": [hasHint && `enquiry-${key}-hint`, errors[key] && `enquiry-${key}-error`].filter(Boolean).join(" ") || undefined,
    className: "field",
  });
  const textProps = (key: keyof Form, hasHint = false) => ({ ...fieldProps(key, hasHint), maxLength: limits[key] });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="enquiry-title" className="relative">
      <h2 id="enquiry-title" className="text-h2">Tell us what you need</h2>
      <p className="mt-3 text-ink-soft">Fields marked optional can be left empty. Everything else helps us prepare your quote.</p>

      {restored && (
        <p className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-control bg-brand-50 px-4 py-3 text-[0.9375rem]">
          We restored your unfinished enquiry.
          <button
            type="button"
            className="min-h-[32px] font-bold text-brand underline underline-offset-2"
            onClick={() => { setForm(emptyEnquiry); setErrors({}); setRestored(false); clearDraft(); }}
          >
            Clear and start again
          </button>
        </p>
      )}

      {/* Spam trap: people never see it, bots tend to fill it in. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input ref={honeypotRef} id="enquiry-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" required {...textProps("name")} />
        </Field>
        <Field id="business" label="Business name" optional>
          <input type="text" autoComplete="organization" {...textProps("business")} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" required {...textProps("email")} />
        </Field>
        <Field id="phone" label="Phone or WhatsApp number" optional error={errors.phone}>
          <input type="tel" autoComplete="tel" {...textProps("phone")} />
        </Field>
        <Field id="service" label="Service required" error={errors.service}>
          <select required {...fieldProps("service")}>
            <option value="">Choose a service</option>
            {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
          </select>
        </Field>
        <Field id="budget" label="Budget range" optional>
          <select {...fieldProps("budget")}>
            <option value="">Prefer not to say</option>
            {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </Field>
        <Field id="description" label="Project description" error={errors.description} hint="What does your business do, and what would you like to improve?" wide>
          <textarea rows={6} required {...textProps("description", true)} />
        </Field>
        <Field id="additional" label="Additional information" optional hint="For example a deadline, your current website or systems you already use." wide>
          <textarea rows={3} {...textProps("additional", true)} />
        </Field>
      </div>

      <div role="alert" className="mt-6 empty:hidden">
        {status.type === "failed" && (
          <div className="rounded-control border border-danger/40 bg-[#FEF3F2] p-4">
            <p className="flex gap-2.5 font-bold text-danger">
              <AlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" /> Your enquiry was not sent
            </p>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed">{status.message} Your answers are still in the form.</p>
          </div>
        )}
        {status.type !== "failed" && errorCount > 0 && (
          <p className="flex gap-2.5 font-semibold text-danger">
            <AlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
            {errorCount === 1 ? "1 field needs your attention." : `${errorCount} fields need your attention.`}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" aria-disabled={sending} className="btn btn-primary aria-disabled:cursor-wait aria-disabled:opacity-80 sm:min-w-[13rem]">
          {sending ? <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending your enquiry</> : "Send enquiry"}
        </button>
        {status.type === "failed" && (
          <WhatsAppLink message={`Hello NEXIFORCE! I tried to send an enquiry on your website. My name is ${form.name.trim()} and I need help with ${form.service}.`} />
        )}
      </div>
      <p className="mt-5 max-w-measure text-sm leading-relaxed text-ink-soft">
        We use your details only to respond to your enquiry. Read the{" "}
        <Link to="/privacy-policy" className="inline-link">Privacy Policy</Link>.
      </p>
    </form>
  );
}

type FieldProps = { id: keyof Form; label: string; optional?: boolean; hint?: string; error?: string; wide?: boolean; children: ReactNode };

function Field({ id, label, optional, hint, error, wide, children }: FieldProps) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`enquiry-${id}`} className="mb-2 block font-bold">
        {label} {optional && <span className="font-medium text-ink-soft">(optional)</span>}
      </label>
      {hint && <p id={`enquiry-${id}-hint`} className="-mt-1 mb-2 text-[0.9375rem] text-ink-soft">{hint}</p>}
      {children}
      {error && (
        <p id={`enquiry-${id}-error`} className="mt-2 flex gap-2 text-[0.9375rem] font-semibold text-danger">
          <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}
