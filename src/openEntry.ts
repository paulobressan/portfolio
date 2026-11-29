import { career } from "./data/career";

/** Brings a career entry into view, opens its details and moves focus to it. Section ids are ignored. */
export function openEntry(id: string) {
  if (!career.some((item) => item.id === id)) return;
  const entry = document.getElementById(id);
  if (!entry) return;
  const details = entry.querySelector("details");
  if (details) details.open = true;
  entry.scrollIntoView();
  if (entry.tabIndex === -1) entry.focus({ preventScroll: true });
}
