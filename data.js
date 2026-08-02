/* ═══════════════════════════════════════════════════════════════════
   PORTFOLIO DATA — the only file you need to edit to update content.
   index.html renders Experience, Work, Numbers, Stack and Contact
   from this object. Nothing here affects styling.

   TypeScript-friendly shape (see data.d.ts for the types).
   ═══════════════════════════════════════════════════════════════════ */

/** @type {import("./data").Portfolio} */
window.PORTFOLIO = {

  /* ── identity ───────────────────────────────────────────────── */
  name: "Gaurav Mehta",
  role: "Backend-Focused Software Engineer",
  location: "Gurugram, India",
  email: "mehta.gaurav086@gmail.com",
  phone: "+91 88907 71782",
  resume: "https://drive.google.com/file/d/1LB39c7noSA0I_xciXh3kc9XZPN507Vx7/view?usp=sharing",
  availability: "Open to full-time roles",
  updated: "2026 · 08 · 02",

  /* the hero headline — one word wrapped in * gets the accent colour */
  headline: "Systems that *hold* when everything retries.",
  lead: "I design APIs and data models, make them fast, and ship them to people who depend on them.",

  socials: [
    { label: "GitHub",   href: "https://github.com/gaurav-mehta19" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gaurav-mehta-286071247" },
    { label: "X",        href: "https://x.com/gauravmehta043" },
    { label: "LeetCode", href: "https://leetcode.com/u/unni19/" }
  ],

  /* ── approach: three beats, each a quote + two facts ─────────── */
  approach: [
    {
      quote: "“Correctness first. Then latency. The order is not negotiable.”",
      facts: [
        { label: "Optimises for", body: "The second attempt. Every write idempotent, every reward grant keyed, every state transition explicit." },
        { label: "Measures", body: "p95 under real traffic, not p50 on a laptop." }
      ]
    },
    {
      quote: "“Three teams — and the parts of all three that are still running.”",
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
      stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "React Native", "Expo", "Zod", "Jest"],
      impacts: [
        { metric: "91", body: "Re-architected a Node.js, Express and Prisma backend into a strict layered design, pulling raw database access out of 220 services into 91 typed repositories so a schema change stops breaking unrelated modules at runtime." },
        { metric: "0 drift", body: "Made the in-app currency and rewards ledger safe under concurrency — balance check and debit collapsed into one atomic transaction with row-level locking, plus a unique idempotency key per grant. No negative balances, no double credits on retry." },
        { metric: "54", body: "Traced API-wide slowdowns to connection-pool exhaustion from 54 background cron jobs. Moved them onto a dedicated pool and added guards so a slow job cannot restart before the previous run finishes." },
        { metric: "110/206", body: "Established one validated API contract across backend and mobile: Zod validation on 110 of 206 mutating endpoints behind a single typed response envelope, consumed through a runtime-parsed client boundary in an app that previously cast unchecked JSON straight into UI." },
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
      stack: ["TypeScript", "Node.js", "Apify", "LLM APIs", "PostgreSQL"],
      impacts: [
        { metric: "E2E", body: "Built an AI-driven campaign generation pipeline end to end — LinkedIn data pulled through Apify APIs, normalised, and fed into automated outreach." },
        { metric: "LLM", body: "Used LLMs to personalise outreach per prospect rather than sending from a template, lifting campaign quality." },
        { metric: "API", body: "Developed scalable REST APIs for campaign management and personalisation workflows, cutting manual effort across outreach and user lifecycle operations." }
      ]
    },
    {
      company: "Trading Studio",
      mark: "TS",
      logo: "public/tradingstudio_logo.jpeg",
      role: "Software Engineering Intern",
      period: "Apr 2025 — Aug 2025",
      stack: ["PostgreSQL", "Node.js", "TypeScript", "Automated testing", "Data pipelines"],
      impacts: [
        { metric: "6×", body: "Optimised PostgreSQL queries and indexing, taking core analytics response times from 3 seconds to under 500ms while improving platform scalability." },
        { metric: "85%", body: "Built an automated testing framework that raised code coverage from 40% to 85%, cutting production bugs and improving release reliability." },
        { metric: "60+", body: "Delivered a self-service query platform for non-technical users and 60+ production features, integrating backend services into a unified data pipeline." }
      ]
    }
  ],

  /* ── work: `visual` picks the animated diagram — "dag" | "ledger" ── */
  projects: [
    {
      name: "NextFlow",
      kind: "Execution engine",
      visual: "dag",
      story: "A canvas where an LLM workflow becomes a graph — and the graph executes itself.",
      problem: "Layer-by-layer runners stall every branch behind the slowest node, and a fan-out that re-joins runs the shared work twice.",
      approach: "Recursive execution on Trigger.dev where each node blocks only on its direct upstreams, with idempotency keys scoped per node.",
      architecture: "React Flow canvas → DAG compiler → Trigger.dev v4 tasks → a single SSE channel per workflow. Checkpointed waits, so delayed nodes consume zero compute.",
      impact: "Fast branches finish while slow siblings run. Exactly-once execution in diamond DAGs, and client polling gone entirely.",
      tech: ["Next.js 14", "TypeScript", "Trigger.dev v4", "React Flow", "PostgreSQL", "Prisma", "Clerk"],
      links: [
        { label: "Source", href: "https://github.com/gaurav-mehta19/nextflow", icon: "github" },
        { label: "Live",   href: "https://nextflow-topaz-xi.vercel.app",       icon: "live" }
      ]
    },
    {
      name: "InstantPay",
      kind: "Payments",
      visual: "ledger",
      story: "Money moves once, however many times the provider asks.",
      problem: "Providers retry webhooks. Retries double-credit accounts, and floating-point balances drift a paisa at a time.",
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

  /* ── numbers: counters. `prefix`/`suffix` render smaller. ────── */
  numbers: [
    { count: 1900, suffix: "",   label: "Unit tests, from near-zero" },
    { count: 91,   suffix: "",   label: "Typed repositories extracted" },
    { count: 500,  prefix: "<", suffix: "ms", label: "Analytics queries, from 3s" }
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
    "Python": [],
    "Go": ["Docker", "PostgreSQL"],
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
