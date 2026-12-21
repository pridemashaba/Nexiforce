import { emptyEnquiry, type EnquiryForm } from "./enquiry";

export const DRAFT_STORAGE_KEY = "nexiforce_enquiry_draft";

export function loadDraft(): EnquiryForm | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(DRAFT_STORAGE_KEY) ?? "null") as Record<string, unknown> | null;
    if (!parsed) return null;
    const draft = { ...emptyEnquiry };
    for (const key of Object.keys(draft) as (keyof EnquiryForm)[]) {
      const value = parsed[key];
      if (typeof value === "string") draft[key] = value;
    }
    return draft;
  } catch {
    return null;
  }
}

export function saveDraft(form: EnquiryForm): void {
  try {
    if (Object.values(form).every((value) => value === "")) window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    else window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
  } catch {
    // Storage is blocked or full. The form still works without a draft.
  }
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Nothing was stored.
  }
}
