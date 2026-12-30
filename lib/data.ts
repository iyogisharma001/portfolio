/**
 * Single source of truth for portfolio content.
 *
 * Project write-ups are taken from each repository's README on GitHub
 * (github.com/iyogisharma001). Live repository details (language, last push,
 * stars) are merged in at runtime by `lib/github.ts`.
 *
 * - `prisma/seed.ts` writes projects, skills and the profile into PostgreSQL.
 * - `lib/queries.ts` reads them back, and falls back to these values when the
 *   database is unreachable, so the site always renders.
 */

export type Metric = { label: string; value: string };
export type Link = { label: string; href: string };

export type ProjectCategory = "Full-Stack" | "Backend" | "AI" | "Data" | "ML";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  role: string;
  techStack: string[];
  highlights: string[];
  metrics: Metric[];
  githubUrl: string | null;
  liveUrl: string | null;
  /** Repository name under the GitHub account, for live stats. */
  repo: string | null;
  /** Cover screenshot under /public. */
  image: string | null;
  /** Extra screenshots for the detail view. */
  gallery: string[];
  /** Additional links such as a second repository. */
  links: Link[];
  featured: boolean;
  order: number;
};

export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Data & Infrastructure"
  | "AI & ML"
  | "Fundamentals";

export type Skill = { name: string; category: SkillCategory; order: number };

export type TimelineEntry = {
  title: string;
  organization: string;
  period: string;
  location?: string;
  meta?: string;
  points: string[];
  tags?: string[];
};

const GITHUB = "https://github.com/iyogisharma001";

export const profile = {
  name: "Yogesh Sharma",
  firstName: "Yogesh",
  initials: "YS",
  headline: "Full-stack developer",
  tagline: "Python, React and backend systems",
  intro:
    "I'm a pre-final year Electronics and Communication Engineering student at BIT Mesra in Ranchi. I build full-stack products end to end: Python and Node.js backends, React front-ends, PostgreSQL and MongoDB, all running in Docker. This summer I was an SDE intern at Agripulse, and I have merged pull requests in Apache Superset and the Mifos X web app.",
  bio: [
    "Most of what I build sits on the server side: payment flows that can't double-charge, seat maps that never sell the same seat twice, and sandboxes that run untrusted code safely.",
    "I like projects that force me to think about failure: what happens when a webhook arrives twice, when Redis goes down, or when an LLM call times out halfway through a sentence. My READMEs say what works, what doesn't yet, and why.",
  ],
  location: "Ranchi, India",
  timezone: "Asia/Kolkata",
  email: "i.yogisharma5@gmail.com",
  githubUrl: GITHUB,
  githubHandle: "iyogisharma001",
  linkedinUrl: "https://www.linkedin.com/in/yogesh-sharma-597466325/",
  leetcodeUrl: "https://leetcode.com/u/CodeZenith01/",
  leetcodeHandle: "CodeZenith01",
  resumeUrl: "/Yogesh_Resume.pdf",
  /** Optional portrait under /public. Leave null to show initials. */
  photo: null as string | null,
  available: true,
  availability: "Looking for a software engineering internship: in person from May to August 2027, or remote at any other time.",
};

export const skillCategories: SkillCategory[] = [
  "Languages",
  "Frontend",
  "Backend",
  "Data & Infrastructure",
  "AI & ML",
  "Fundamentals",
];

const skillMap: Record<SkillCategory, string[]> = {
  Languages: ["Python", "TypeScript", "JavaScript", "C++", "SQL", "C"],
  Frontend: ["React", "Next.js", "Monaco Editor", "Tailwind CSS", "HTML/CSS"],
  Backend: ["FastAPI", "Node.js", "Express", "Pydantic", "Socket.io", "BullMQ", "Stripe API", "REST & Webhooks"],
  "Data & Infrastructure": [
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Redis",
    "Prisma",
    "pgvector",
    "Docker",
    "GitHub Actions",
    "Linux",
    "OpenTelemetry",
  ],
  "AI & ML": ["LangGraph", "Tree-sitter", "Gemini API", "LLM APIs"],
  Fundamentals: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "System design basics"],
};

export const skills: Skill[] = skillCategories.flatMap((category) =>
  skillMap[category].map((name, order) => ({ name, category, order })),
);

const projectList: Project[] = [
  {
    slug: "shopsphere",
    title: "ShopSphere",
    tagline: "A full-stack e-commerce store with Stripe payments, Google sign-in and an admin analytics dashboard.",
    description:
      "An online store for gadgets and accessories, split into a React + TypeScript storefront on Vercel and an Express API on Render. Customers browse and filter products, pay with Stripe Elements and track orders; admins get sales analytics and product, order, customer and coupon management. The backend is built so the client can never set a price or create an order without a verified payment.",
    category: "Full-Stack",
    role: "Solo developer",
    techStack: ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Redis", "Stripe", "Firebase Auth", "Docker"],
    highlights: [
      "The server sets every price: the client sends only product IDs and quantities, and totals, tax, shipping and coupons are computed in one tested function.",
      "Exactly one order per payment: orders come from the client and from a signed Stripe webhook, made race-safe with a unique index on the PaymentIntent.",
      "Atomic stock decrements with a stock >= quantity guard, so two buyers can't both take the last unit.",
      "Redis read-through cache with targeted invalidation on every write.",
      "Helmet headers, per-IP rate limits, ReDoS-safe search and Vitest unit tests, all checked in GitHub Actions CI.",
    ],
    metrics: [
      { value: "Live", label: "Vercel + Render" },
      { value: "7", label: "Merged pull requests" },
      { value: "CI", label: "Type-check, test, Docker build" },
    ],
    githubUrl: `${GITHUB}/mern-ecommerce-frontend`,
    liveUrl: "https://mern-ecommerce-frontend-eight-psi.vercel.app",
    repo: "mern-ecommerce-frontend",
    image: "/projects/shopsphere.webp",
    gallery: ["/projects/shopsphere-shop.webp", "/projects/shopsphere-product.webp"],
    links: [{ label: "Backend API", href: `${GITHUB}/mern-ecommerce-backend` }],
    featured: true,
    order: 3,
  },
  {
    slug: "whiteboard",
    title: "Whiteboard",
    tagline: "A voice-driven AI mock interview platform that watches your code and runs it in a sandbox. Batchmates use it for DSA practice.",
    description:
      "A live technical interview: the candidate solves a problem in a Monaco editor while an AI interviewer listens, watches the code as it is typed, interrupts when the approach is asymptotically too slow, runs the code in a locked-down Docker container and writes a feedback report in the background.",
    category: "AI",
    role: "Solo developer",
    techStack: ["React", "Monaco", "Socket.io", "Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Docker", "Gemini"],
    highlights: [
      "Static complexity analysis is a cheap gate before any LLM call: the model is only asked for a verdict when the code looks slower than the problem's target.",
      "Streaming speech: the interviewer starts talking as soon as the first sentence is generated, and stops mid-sentence if the candidate barges in.",
      "Every run gets a fresh container: 128 MB, half a CPU, no network, read-only filesystem, 5 second hard kill.",
      "1,137 problems across 26 topics. 52 have automatic tests with hidden cases; the rest are discussion problems the interviewer judges.",
      "Falls back to a rule-based interviewer when the model is rate-limited, so a session never goes silent.",
    ],
    metrics: [
      { value: "1,137", label: "Interview problems" },
      { value: "52", label: "With automatic tests" },
      { value: "3", label: "Languages: Python, JS, C++" },
      { value: "5 s", label: "Sandbox kill limit" },
    ],
    githubUrl: `${GITHUB}/ai-mock-interview-platform`,
    liveUrl: "https://ai-mock-interview-platform-neon.vercel.app",
    repo: "ai-mock-interview-platform",
    image: "/projects/whiteboard.webp",
    gallery: [],
    links: [],
    featured: true,
    order: 0,
  },
  {
    slug: "swe-sentinel",
    title: "SWE-Sentinel",
    tagline: "A pull-request assistant that writes tests for a change and proves them against base and head.",
    description:
      "A Python service and CLI that reviews pull requests. It builds context from changed code with Tree-sitter, asks a language model to propose focused tests, and runs them in a network-disabled Docker sandbox against both revisions. A generated test only counts as evidence if it fails on base and passes on head.",
    category: "AI",
    role: "Solo developer",
    techStack: ["Python", "FastAPI", "LangGraph", "Tree-sitter", "Docker", "OpenTelemetry", "pytest"],
    highlights: [
      "Generated tests run on both the PR head and base; only a fail-on-base, pass-on-head result is reported as regression evidence.",
      "LangGraph analyst and test-synthesis loop with bounded repair attempts.",
      "Webhooks are verified with HMAC-SHA256 and constant-time comparison; GitHub writes are off by default.",
      "Reports evidence rather than verdicts: any proposed patch stays behind an explicit human review step, and there is no merge operation.",
      "CI runs Ruff and 95 pytest tests on every push.",
    ],
    metrics: [
      { value: "95", label: "Passing tests" },
      { value: "Off", label: "Sandbox network" },
      { value: "0", label: "Writes by default" },
    ],
    githubUrl: `${GITHUB}/SWE-Sentinel`,
    liveUrl: null,
    repo: "SWE-Sentinel",
    image: "/projects/swe-sentinel.webp",
    gallery: [],
    links: [],
    featured: true,
    order: 4,
  },
  {
    slug: "seatline",
    title: "Seatline",
    tagline: "An event ticketing platform with live seat maps, timed holds and QR tickets, built so a seat is never sold twice.",
    description:
      "Buyers pick exact seats on a live map, hold them while they pay and get QR tickets. Organisers get a sales dashboard, event management and door check-in. When hundreds of people go for the same seats at once, the booking engine makes sure each seat is sold once, each order is charged once and each ticket is admitted once. Payments run through a simulated gateway, so no money moves.",
    category: "Full-Stack",
    role: "Solo developer",
    techStack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Tailwind CSS", "Vitest", "Playwright", "Docker"],
    highlights: [
      "In load tests with 500 concurrent buyers, a 200-seat event sold all 200 seats with zero double-bookings.",
      "PostgreSQL decides: seat rows are locked in a fixed order and changed in one transaction, so a buyer gets every seat they asked for or none.",
      "Redis is an optional fast path that cut the median hold request by about 40%. If it goes down, booking carries on with PostgreSQL alone.",
      "Payments are safe to repeat: the same Idempotency-Key returns the original payment, and one that succeeds after the hold expired is refunded, never booked.",
      "92 automated tests and 12 browser tests run in GitHub Actions on Node 22 and 24.",
    ],
    metrics: [
      { value: "500", label: "Concurrent buyers tested" },
      { value: "0", label: "Double-bookings" },
      { value: "104", label: "Passing tests" },
    ],
    githubUrl: `${GITHUB}/Seatline`,
    liveUrl: "https://seatline-flame.vercel.app",
    repo: "Seatline",
    image: "/projects/seatline.webp",
    gallery: [],
    links: [{ label: "Organiser view", href: "https://seatline-flame.vercel.app/organiser" }],
    featured: true,
    order: 1,
  },
  {
    slug: "hiresafe",
    title: "HireSafe",
    tagline: "Checks a job or internship offer for common scam warning signs aimed at Indian students.",
    description:
      "Paste an offer message in English, Hindi or Hinglish and get a risk level, the exact lines that caused concern, what was checked and what to do next. No login is needed. Fixed, explainable rules set the risk level, so every warning can be traced back to the words that triggered it.",
    category: "Full-Stack",
    role: "Solo developer",
    techStack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript", "Docker", "GitHub Actions"],
    highlights: [
      "12 rules cover patterns such as paying before joining, asking for an OTP, no interview, unrealistic pay and paid tasks.",
      "Phone numbers, email names and ID numbers such as Aadhaar and PAN are masked before checking, wherever they can be detected.",
      "An optional AI step is built but switched off while it is evaluated. It keeps a claim only if its quote appears word for word in the message.",
      "A Chrome extension checks selected text or a whole page.",
      "Over 600 API tests run in CI, plus web, extension and browser tests.",
    ],
    metrics: [
      { value: "12", label: "Explainable rules" },
      { value: "600+", label: "Passing tests" },
      { value: "3", label: "Languages: English, Hindi, Hinglish" },
    ],
    githubUrl: `${GITHUB}/hiresafe`,
    liveUrl: "https://web-production-e2b94059.up.railway.app",
    repo: "hiresafe",
    image: "/projects/hiresafe.webp",
    gallery: [],
    links: [],
    featured: true,
    order: 2,
  },
  {
    slug: "bank-churn-analysis",
    title: "Bank Customer Churn Analysis",
    tagline: "Which customers a bank is losing, where the money goes, and what retention is worth.",
    description:
      "A SQL, Excel and Python analysis of 10,000 customers of a European bank that was losing 20.4% of its customers and 24.3% of all balances. It finds the segments driving churn and turns them into a retention priority list.",
    category: "Data",
    role: "Analyst",
    techStack: ["MySQL", "SQL", "Excel", "Power Query", "Python", "scikit-learn"],
    highlights: [
      "Germany churns at 32.4% against 16–17% elsewhere, and accounts for 53% of the balance lost.",
      "Customers aged 40–59 are 35% of the base but 63.5% of churners.",
      "11 queries using CTEs, conditional aggregation and window functions (RANK, NTILE, LAG, running totals).",
      "A gradient boosting model scores each customer's churn risk, at 0.864 ROC-AUC on a held-out 20% test set.",
      "Excel dashboard reconciled against SQL (31 of 31 figures match) with a 150-customer retention list.",
    ],
    metrics: [
      { value: "10,000", label: "Customers analysed" },
      { value: "20.4%", label: "Churn rate found" },
      { value: "31/31", label: "SQL ↔ Excel checks" },
    ],
    githubUrl: `${GITHUB}/bank-customer-churn-analysis`,
    liveUrl: null,
    repo: "bank-customer-churn-analysis",
    image: "/projects/churn-dashboard.webp",
    gallery: [],
    links: [],
    featured: false,
    order: 5,
  },
  {
    slug: "portfolio",
    title: "This website",
    tagline: "A database-backed portfolio that stays up when its database doesn't.",
    description:
      "The site you're reading. Content lives in PostgreSQL through Prisma, with typed fallback content so the page still renders if the database is down. Repository details and my LeetCode count are fetched live and cached for an hour.",
    category: "Full-Stack",
    role: "Solo developer",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zod", "Resend"],
    highlights: [
      "Contact form validated with the same Zod schema on the client and the server, saved to PostgreSQL and emailed through Resend.",
      "Rate limiting and endorsements keyed on a salted hash, so no raw IP addresses are stored.",
      "Cookie-free page-view analytics with a hash that rotates daily.",
    ],
    metrics: [],
    githubUrl: `${GITHUB}/portfolio`,
    liveUrl: null,
    repo: "portfolio",
    image: null,
    gallery: [],
    links: [],
    featured: false,
    order: 6,
  },
];

export const experience: TimelineEntry[] = [
  {
    title: "SDE Intern",
    organization: "Agripulse",
    period: "May – Jul 2026",
    location: "Remote",
    meta: "Internship",
    points: [
      "Integrated the Google Gemini API for natural-language soil analysis, behind a health and rate-limit check.",
      "Stopped duplicate backend requests by clearing the 500 ms polling timer whenever Live Mode is switched off.",
      "Kept the connected sensor's address across pages with browser session storage, as a lightweight client-only gate between the Gateway and Dashboard pages.",
    ],
    tags: ["Gemini API", "React", "Rate limiting"],
  },
  {
    title: "Coding & Maths Educator",
    organization: "JetLearn",
    period: "Jan – Apr 2026",
    location: "Remote",
    meta: "Part-time",
    points: [
      "Taught Python fundamentals and algorithmic problem-solving to 30+ students across the US and Canada.",
      "Contributed to curriculum development and onboarded and mentored 5+ new instructors.",
    ],
    tags: ["Python", "Teaching", "Mentoring"],
  },
];

export type Contribution = { title: string; href: string };
export type OpenSourceProject = { name: string; about: string; merged: Contribution[] };

/** Merged pull requests in projects I don't own. */
export const openSource: OpenSourceProject[] = [
  {
    name: "Apache Superset",
    about: "Data exploration platform, in Python and TypeScript",
    merged: [
      {
        title: "Return 404 for invalid Explore and SQL Lab permalink keys",
        href: "https://github.com/apache/superset/pull/47732",
      },
      {
        title: "Keep CSV upload column types the same across chunks",
        href: "https://github.com/apache/superset/pull/48311",
      },
      {
        title: "Stop pivot tables crashing on legacy \"as Fraction of Total\" aggregates",
        href: "https://github.com/apache/superset/pull/48355",
      },
      {
        title: "Convert DataFrames to records column by column for speed",
        href: "https://github.com/apache/superset/pull/48356",
      },
    ],
  },
  {
    name: "Mifos X web app",
    about: "Banking front end for Apache Fineract, in Angular",
    merged: [
      {
        title: "Refresh the Investors page after a search",
        href: "https://github.com/openMF/web-app/pull/4531",
      },
      {
        title: "Fix sorting on the loan Charges tab",
        href: "https://github.com/openMF/web-app/pull/4534",
      },
      {
        title: "Round collection sheet totals to the currency's decimal places",
        href: "https://github.com/openMF/web-app/pull/4777",
      },
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    title: "B.Tech., Electronics and Communication Engineering",
    organization: "Birla Institute of Technology, Mesra",
    period: "2024 – 2028",
    location: "Ranchi",
    points: [],
  },
  {
    title: "Class XII",
    organization: "Navjeevan Science School, Sikar",
    period: "2022 – 2024",
    location: "Rajasthan",
    meta: "88.8%",
    points: [],
  },
  {
    title: "Class X",
    organization: "Tagore Public School, Pilani",
    period: "2021 – 2022",
    location: "Rajasthan",
    meta: "93.17%",
    points: [],
  },
];

export type Achievement = { title: string; detail: string; href?: string };

export const achievements: Achievement[] = [
  {
    title: "600+ problems solved",
    detail: "On LeetCode, GeeksforGeeks and Codeforces (Specialist, rating 1431), mostly trees, graphs, heaps and DP.",
    href: profile.leetcodeUrl,
  },
  {
    title: "Finalist, SEBI Securities Market TechSprint",
    detail: "Global Fintech Fest 2026 — top 150 of 3,000+ registrations.",
  },
  {
    title: "ICPC 2026 Online Challenge 2, powered by Huawei",
    detail: "Ranked 1,145 of 7,341 (top 16%).",
  },
  {
    title: "JEE Main 98.11 percentile · JEE Advanced AIR 9,843",
    detail: "India's national engineering entrance exams.",
  },
];

export const athletics: Achievement[] = [
  { title: "Gold — Arm Wrestling", detail: "BIT Mesra Campus Championship" },
  { title: "Gold — 400m", detail: "BIT Mesra Annual Athletic Meet" },
  { title: "Wrestling", detail: "State-level competitor" },
  { title: "Kabaddi", detail: "District-level competitor" },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#background", label: "Background" },
  { href: "#contact", label: "Contact" },
] as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Projects in display order. */
export const projects: Project[] = [...projectList].sort((a, b) => a.order - b.order);
