/* Types for data.js — optional, purely for editor autocomplete.
   Rename data.js to data.ts and it type-checks as-is. */

export type Social = { label: string; href: string };

export type CounterBody = { count: number; suffix?: string; after: string };
export type Fact = { label: string; body: string | CounterBody };
export type Beat = { quote: string; facts: Fact[] };

/** `metric` is optional: omit it and the row renders as prose only,
    still aligned to the shared text column. */
export type Impact = { metric?: string; body: string };
export type Experience = {
  company: string;
  mark: string;          // two letters for the drawn monogram — fallback when `logo` is absent
  logo?: string;         // path to a square logo; rendered monochrome, falls back to `mark`
  logoInvert?: boolean;  // set for light-on-dark logos so they match the others' visual weight
  role: string;
  period: string;
  blurb?: string;        // one line of context under the role/period, before the chips
  stack: string[];
  impacts: Impact[];
};

export type ProjectLink = { label: string; href: string; icon: "github" | "live" };
export type Project = {
  name: string;
  kind: string;
  visual: "dag" | "ledger";
  story: string;
  problem: string;
  approach: string;
  architecture: string;
  impact: string;
  tech: string[];
  links: ProjectLink[];
};

export type StackLayer = { layer: string; items: string[] };

export type Portfolio = {
  name: string;
  role: string;
  location: string;
  email: string;
  resume: string;
  availability: string;
  updated: string;
  headline: string;      // wrap one word in *asterisks* for the accent colour
  lead: string;
  socials: Social[];
  approach: Beat[];
  experience: Experience[];
  projects: Project[];
  stack: StackLayer[];
  relations: Record<string, string[]>;
};

declare global {
  interface Window { PORTFOLIO: Portfolio }
}
