/* ═══════════════════════════════════════════════════════════════════
   PORTFOLIO DATA — the only file you need to edit to update content.

   Everything below is rendered by the inline script in index.html:

     identity + contact   wordmark, document title, hero kicker
                          (role · location), both availability
                          pills, the résumé button, the mailto link,
                          the footer meta line and the "Updated" stamp
     headline + lead      the hero. One word wrapped in *asterisks*
                          takes the accent colour
     approach             two beats, each a quote plus facts; a fact
                          whose body is an object animates as a counter
     experience           the sticky role cards (mark/logo, role, period,
                          blurb, stack chips) and their impact list —
                          `metric` is optional, and a row without one
                          renders as prose in the same text column
     projects             the Work section, including which animated
                          diagram a project gets via `visual`
     stack + relations    the layered pill topology and its hover wires

   Nothing here affects styling.

   TypeScript-friendly shape (see data.d.ts for the types).
   ═══════════════════════════════════════════════════════════════════ */

/** @type {import("./data").Portfolio} */
window.PORTFOLIO = {

  /* ── identity ───────────────────────────────────────────────── */
  name: "Gaurav Mehta",
  role: "Backend-Focused Software Engineer",
  location: "Gurugram, India",
  email: "mehta.gaurav086@gmail.com",
  resume: "/Gaurav_Mehta_Resume.pdf",
  availability: "Open to backend / platform roles ",
  updated: "September 2026",

  /* the hero headline — one word wrapped in *asterisks* gets the accent
     color. The parser tokenizes on /\*[^*]+\*|\S+/, so an accent can span
     several words and can carry punctuation: *hold on* is one token. */
  headline: "Systems that *hold* when everything retries.",
  lead: "I design APIs and data models, make them fast, and ship them to people who depend on them.",

  socials: [
    { label: "GitHub",   href: "https://github.com/gaurav-mehta19" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gaurav-mehta-286071247" },
    { label: "X",        href: "https://x.com/gauravmehta043" },
    { label: "LeetCode", href: "https://leetcode.com/u/unni19/" }
  ],

  /* ── approach: two beats, each a quote + two facts ───────────── */
  approach: [
    {
      quote: "“Correctness first, then latency. In that order.”",
      facts: [
        { label: "Optimizes for", body: "The retry. Every write idempotent, every reward grant keyed, every state transition explicit." },
        { label: "Measures", body: "Before and after, in production: 3 s → under 500 ms, 40% → 85% coverage." }
      ]
    },
    {
      quote: "“Three teams in twelve months. Each one shipped to real users.”",
      facts: [
        { label: "Tests written", body: { count: 1900, suffix: "", after: "Unit tests across backend and mobile, from a near-zero baseline." } },
        { label: "Coverage", body: { count: 85, suffix: "%", after: "Automated test coverage at Trading Studio, up from 40% when I arrived." } }
      ]
    }
  ],

  /* ── experience: newest first ────────────────────────────────── */
  experience: [
    {
      company: "Alcovia",
      mark: "AL",
      logo: "public/alcovia_life_logo.jpeg",
      role: "Software Engineer, Backend and Mobile",
      period: "Jun 2026 — Present",
      blurb: "Student mentoring app: React Native client, Node.js backend.",
      stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "React Native", "Expo", "Zod", "Jest"],
      impacts: [
        { metric: "220 → 91", body: "Re-architected a Node.js, Express and Prisma backend into a strict layered design, pulling raw database access out of 220 services into 91 typed repositories so a schema change stops breaking unrelated modules at runtime." },
        { metric: "0 drift", body: "Made the in-app currency and rewards ledger safe under concurrency — balance check and debit collapsed into one atomic transaction with row-level locking, plus a unique idempotency key per grant. No negative balances, no double credits on retry." },
        { metric: "54 → 1", body: "Traced API-wide slowdowns to connection-pool exhaustion from 54 background cron jobs. Moved all 54 onto one dedicated pool with an overlap guard so a slow job cannot restart before the previous run finishes." },
        { metric: "110", body: "Established one validated API contract across backend and mobile: Zod validation on 110 mutating endpoints so far (of 206, migrating incrementally) behind a single typed response envelope, consumed through a runtime-parsed client boundary in an app that previously cast unchecked JSON straight into UI." },
        { metric: "1,900", body: "Built the testing and type-safety foundation from near-zero — 1,900 unit tests with dependency-mocked repositories, gated in CI behind typecheck, lint and test on every pull request." }
      ]
    },
    {
      company: "Second Brain Labs",
      mark: "SB",
      logo: "public/second_brain_labs_logo.jpeg",
      logoInvert: true,
      role: "Full-Stack Intern",
      period: "Nov 2025 — Dec 2025",
      blurb: "AI outbound tooling for B2B sales teams.",
      stack: ["TypeScript", "Node.js", "Apify", "LLM APIs", "PostgreSQL"],
      impacts: [
        { body: "Built the campaign pipeline end to end: LinkedIn profiles pulled through Apify, normalized into Postgres, and turned into per-prospect outreach by an LLM, replacing one shared template." },
        { body: "Exposed it as REST APIs for campaign management and personalization so the ops team could run campaigns without an engineer." }
      ]
    },
    {
      company: "Trading Studio",
      mark: "TS",
      logo: "public/tradingstudio_logo.jpeg",
      role: "Software Engineering Intern",
      period: "Apr 2025 — Aug 2025",
      blurb: "Analytics platform for retail traders.",
      stack: ["Go", "Python", "TypeScript", "PostgreSQL", "Next.js", "Automated testing", "Data pipelines"],
      impacts: [
        { metric: "6×", body: "Optimized PostgreSQL queries and indexes; core analytics responses went from 3 s to under 500 ms." },
        { metric: "85%", body: "Built the automated testing framework that took coverage from 40% to 85% and cut production regressions." },
        { metric: "60+", body: "Shipped a self-service query platform for non-technical users and 60+ production features across the data pipeline." }
      ]
    }
  ],


  /* ── work: `visual` picks the animated diagram — "dag" | "ledger" ── */
  projects: [
    {
      name: "NextFlow",
      kind: "Execution engine",
      visual: "dag",
      story: "A Galaxy.ai-style workflow canvas, rebuilt around an executor where the graph runs itself.",
      problem: "Layer-by-layer runners stall every branch behind the slowest node, and a fan-out that re-joins runs the shared work twice.",
      approach: "Recursive execution on Trigger.dev where each node blocks only on its direct upstreams, with idempotency keys scoped per node.",
      architecture: "React Flow canvas → DAG compiler → Trigger.dev v4 tasks → a single SSE channel per workflow. Checkpointed waits, so delayed nodes consume zero compute.",
      impact: "Fast branches finish while slow siblings run. Exactly-once execution in diamond DAGs, and client polling gone entirely.",
      tech: ["Next.js 14", "TypeScript", "Trigger.dev v4", "React Flow", "PostgreSQL", "Prisma", "Clerk"],
      links: [
        { label: "Source", href: "https://github.com/gaurav-mehta19/nextflow", icon: "github" },
        { label: "Live (sign-in required)", href: "https://nextflow-topaz-xi.vercel.app", icon: "live" }
      ]
    },
    {
      name: "InstantPay",
      kind: "Payments",
      visual: "ledger",
      story: "Money moves once, however many times the provider asks.",
      problem: "Providers retry webhooks. Retries double-credit accounts, and floating-point balances drift a fraction of a rupee at a time.",
      approach: "HMAC signature verification behind an idempotency check, a transaction state machine that refuses invalid transitions, money stored as integers.",
      architecture: "Route → service → repository → adapter, in a Turborepo monorepo with GitHub Actions and Docker on every push.",
      impact: "A duplicate transaction cannot be written, balances reconcile exactly, and business logic stays testable without a database.",
      tech: ["TypeScript", "Node.js", "PostgreSQL", "Prisma", "Turborepo", "Docker"],
      links: [
        { label: "Source", href: "https://github.com/gaurav-mehta19/InstantPay",   icon: "github" },
        { label: "Live",   href: "https://instant-pay-user-app.vercel.app",        icon: "live" }
      ]
    }
  ],

  /* ── stack: layer order = the path a request travels ─────────── */
  stack: [
    { layer: "Languages",             items: ["TypeScript", "JavaScript", "Python", "Go", "C++", "SQL"] },
    { layer: "Frameworks & libraries", items: ["Node.js", "Express", "Hono", "React", "Next.js", "React Native (Expo)", "Prisma", "TanStack Query", "Zustand", "Zod", "Jest", "Tailwind CSS"] },
    { layer: "Tools & infrastructure", items: ["PostgreSQL", "Redis", "Docker", "AWS (EC2, S3)", "Cloudflare Workers", "Nginx", "Linux", "Turborepo", "Git", "GitHub Actions", "CI/CD"] },
    { layer: "Concepts",              items: ["REST API design", "System design", "Database indexing", "Concurrency control", "Message queues", "Rate limiting", "Caching", "Unit testing", "Data structures & algorithms"] },
    { layer: "AI & automation",       items: ["LLM integration", "Prompt engineering", "AI workflow design"] }
  ],

  /* which technologies connect to which — drawn on hover, symmetric */
  relations: {
    "TypeScript": ["JavaScript", "Node.js", "React", "Next.js", "React Native (Expo)", "Prisma", "Zod", "Jest", "Turborepo"],
    "JavaScript": ["Node.js", "React"],
    "Python": ["PostgreSQL", "Docker", "LLM integration"],
    "Go": ["Docker", "PostgreSQL"],
    "C++": ["Data structures & algorithms"],
    "SQL": ["PostgreSQL", "Database indexing"],
    "Node.js": ["Express", "Hono", "PostgreSQL", "Redis", "Docker", "REST API design", "LLM integration"],
    "Express": ["Nginx", "REST API design"],
    "Hono": ["Cloudflare Workers"],
    "React": ["Next.js", "Tailwind CSS", "React Native (Expo)", "TanStack Query", "Zustand"],
    "Next.js": ["Tailwind CSS", "Turborepo"],
    "React Native (Expo)": ["TanStack Query", "Zustand", "Zod"],
    "Prisma": ["PostgreSQL"],
    "TanStack Query": ["Caching", "REST API design"],
    "Zod": ["REST API design"],
    "Jest": ["Unit testing", "CI/CD"],
    "PostgreSQL": ["Redis", "Database indexing", "Concurrency control"],
    "Redis": ["Caching", "Rate limiting", "Message queues"],
    "Docker": ["GitHub Actions", "Linux", "AWS (EC2, S3)"],
    "AWS (EC2, S3)": ["Nginx", "Linux"],
    "Nginx": ["Linux", "Rate limiting"],
    "Turborepo": ["GitHub Actions"],
    "Git": ["GitHub Actions"],
    "GitHub Actions": ["CI/CD"],
    "System design": ["Message queues", "Caching", "Rate limiting"],
    "LLM integration": ["Prompt engineering", "AI workflow design"],
    "AI workflow design": ["Message queues"]
  }
};
