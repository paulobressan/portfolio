export type Lang = "en" | "pt" | "es";

export type Track = "founder" | "engineer";

export type EntryId =
  | "kindweek"
  | "replyos"
  | "on-fire"
  | "tapper"
  | "batatais-food"
  | "cardano-warriors"
  | "iog"
  | "txpipe"
  | "luizalabs"
  | "citel"
  | "marispan";

export type StatKey = "orders" | "customers" | "installs" | "businesses";

export interface Stat {
  key: StatKey;
  value: number;
}

export interface Link {
  label: string;
  url: string;
}

/**
 * Dates are "YYYY" when only the year is known, "YYYY-MM" or "YYYY-MM-DD"
 * when there is more precision. No `end` means ongoing.
 */
export interface CareerEntry {
  id: EntryId;
  track: Track;
  company: string;
  start: string;
  end?: string;
  url?: string;
  links?: Link[];
  technologies: string[];
  /** Path to the company logo in public/. Every founder entry has one. */
  logo?: string;
  /** Tile color behind a logo that is drawn in white. */
  logoBg?: string;
  /** Public usage numbers, founder track only. */
  stats?: Stat[];
}

export interface Talk {
  id: "uemg" | "ifsuldeminas" | "company-week" | "blockchain";
  url: string;
}

export interface Course {
  id: "mba" | "systems" | "technical";
  institution: string;
  startYear: number;
  endYear: number;
}

export type SkillGroup = "code" | "infrastructure" | "blockchain" | "data";
