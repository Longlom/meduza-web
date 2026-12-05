/**
 * One-time marker for the "Request sent" arrival on the ticket page. The booking flow writes the new
 * reference just before it navigates; the ticket reads it once and clears it. Same tab only
 * (sessionStorage), no personal data, nothing in the URL. Storage errors (private mode) are swallowed.
 */
const KEY = "mz-just-sent";

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function store(): Store | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

export function markJustSent(reference: string, s: Store | null = store()): void {
  try {
    s?.setItem(KEY, reference);
  } catch {
    /* private mode or quota: skip the arrival */
  }
}

/** True once if `reference` was just sent from this tab; the marker is cleared when it matches. */
export function takeJustSent(reference: string, s: Store | null = store()): boolean {
  try {
    if (!s || s.getItem(KEY) !== reference) return false;
    s.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}
