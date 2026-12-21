export type EnquiryForm = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  budget: string;
  additional: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryForm, string>>;

export const emptyEnquiry: EnquiryForm = {
  name: "", business: "", email: "", phone: "", service: "", description: "", budget: "", additional: "",
};

export const limits: Record<keyof EnquiryForm, number> = {
  name: 100, business: 120, email: 254, phone: 30, service: 100, description: 4000, budget: 40, additional: 2000,
};

export const budgetRanges = [
  "Under R5 000",
  "R5 000 to R15 000",
  "R15 000 to R50 000",
  "R50 000 to R100 000",
  "Over R100 000",
  "Not sure yet",
];

/** Trims the ends only. Run on submit, never while someone is typing. */
export const cleanEnquiry = (form: EnquiryForm): EnquiryForm => {
  const cleaned = { ...form };
  for (const key of Object.keys(cleaned) as (keyof EnquiryForm)[]) {
    cleaned[key] = cleaned[key].trim().slice(0, limits[key]);
  }
  return cleaned;
};

export function validateEnquiry(input: EnquiryForm): EnquiryErrors {
  const form = cleanEnquiry(input);
  const errors: EnquiryErrors = {};

  if (!form.name) errors.name = "Enter your full name.";

  if (!form.email) errors.email = "Enter your email address so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email))
    errors.email = "Enter an email address in the format name@example.co.za.";

  if (form.phone) {
    const digits = form.phone.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(form.phone) || digits.length < 9 || digits.length > 15)
      errors.phone = "Enter a phone number with at least 9 digits, such as 066 123 4567, or leave it empty.";
  }

  if (!form.service) errors.service = "Choose the service you need. If you are not sure, choose Other Digital Solutions.";

  if (form.description.length < 10) errors.description = "Tell us a little about your project, in at least 10 characters.";

  return errors;
}

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkjrlaqb";

/** Field names match the ones already used in the Formspree inbox; budget and additional are new. */
export function toFormData(input: EnquiryForm, honeypot: string): FormData {
  const form = cleanEnquiry(input);
  const data = new FormData();
  data.append("name", form.name);
  data.append("business", form.business);
  data.append("email", form.email);
  data.append("phone", form.phone);
  data.append("service", form.service);
  data.append("Message", form.description);
  data.append("budget", form.budget);
  data.append("additional", form.additional);
  data.append("_subject", `Website enquiry: ${form.service}`);
  // Formspree discards any submission where this field has a value.
  data.append("_gotcha", honeypot);
  return data;
}

export type SubmitResult = { ok: true } | { ok: false; message: string };

export async function submitEnquiry(form: EnquiryForm, honeypot: string): Promise<SubmitResult> {
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: toFormData(form, honeypot),
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(20_000),
    });
    if (response.ok) return { ok: true };
    if (response.status === 429)
      return { ok: false, message: "Too many messages were sent in a short time. Wait a minute, then send again." };
    if (response.status === 422)
      return { ok: false, message: "The form service did not accept one of your answers. Check your email address, then send again." };
    return { ok: false, message: "The form service could not accept your message. Send it again, or contact us on WhatsApp." };
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError")
      return { ok: false, message: "Sending took too long. Check your connection and send again, or contact us on WhatsApp." };
    return { ok: false, message: "We could not reach the form service. Check your connection and send again, or contact us on WhatsApp." };
  }
}
