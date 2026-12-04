import type { Attribution, CaseStudy, Chapter, PerfGroup, SystemNode } from "./types";

/**
 * Single source of truth for the English site. Every fact and figure comes from
 * the CV (public/NguyenSongTai-CV.pdf) — update both together. Narrative lines
 * only frame those facts; they never add new ones.
 */
export const profile = {
  name: "Nguyen Song Tai",
  role: "Software Engineer",
  disciplines: ["Full-stack", "Cloud", "AI"],
  years: "5+",
  location: "Ho Chi Minh City, Vietnam",
  timezone: "UTC+7",
  availability: "Open to new opportunities",
  url: "https://nguyensongtai.github.io",
  email: "tainguyen06061999@gmail.com",
  cv: "/NguyenSongTai-CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/tainguyen99/",
    github: "https://github.com/nguyensongtai",
    website: "https://nguyensongtai.github.io",
    source: "https://github.com/nguyensongtai/nguyensongtai.github.io",
  },
};

/** Four companies in order, then where I am heading next. */
export const chapters: Chapter[] = [
  {
    id: "job-sutrix",
    span: ["2020-11", "2022-03"],
    index: "01",
    title: "The Foundation",
    period: "Nov 2020 — Mar 2022",
    company: "Sutrix Solutions",
    role: "Frontend Developer",
    context: "Digital agency serving enterprise clients, including Nissan and Philippine Airlines",
    lead: "My first professional chapter was at a digital agency, building interfaces for enterprise brands. Fixed deadlines and strict reviews made quality part of the work, not a step after it.",
    points: [
      "Built responsive React interfaces for Nissan's e-commerce and car-configurator portals",
      "Built the interfaces of the Philippine Airlines booking flow",
      "Kept every interface WCAG-compliant and responsive across devices",
      "Delivered client projects on fixed agency deadlines under strict QA, security and brand-compliance review",
    ],
    stack: ["React", "SCSS", "WCAG 2.1", "Responsive design"],
  },
  {
    id: "job-okxe",
    span: ["2022-04", "2024-03"],
    index: "02",
    title: "Building at Scale",
    period: "Apr 2022 — Mar 2024",
    company: "OKXE",
    role: "Frontend Developer",
    context: "Motorcycle e-commerce marketplace in Vietnam",
    lead: "At OKXE the interface was the business: a marketplace where people list, search for and buy motorcycles. On high-traffic listing pages, load time shaped how people browsed.",
    points: [
      "Developed listing creation, search and filters, checkout and the seller dashboard in an Agile/Scrum team",
      "Optimized high-traffic listing pages with lazy loading, image optimization and code splitting",
      "Extracted shared logic into a reusable module library and streamlined CI/CD",
    ],
    stack: ["Vue.js", "Vuetify", "JavaScript"],
    scale: "1.5M+ users · 2M+ listings",
    figures: [
      { value: "~30%", label: "faster page load on listing pages", attribution: "personal" },
      { value: "~30%", label: "shorter release cycles", attribution: "outcome" },
    ],
    caseStudy: "okxe",
  },
  {
    id: "job-ahasoft",
    span: ["2024-03", "2025-03"],
    index: "03",
    title: "Complexity & Architecture",
    period: "Mar 2024 — Mar 2025",
    company: "Ahasoft",
    role: "Frontend Developer",
    context: "Multi-tenant beauty-salon CRM for shops in Korea",
    lead: "A CRM that salon staff use all day. Every salon's data had to stay its own, and one component library had to serve many tenant themes without breaking any of them.",
    points: [
      "Built data tables, booking calendars and booking forms from the Korean product team's Figma specs",
      "Implemented role-based permissions with full per-tenant data isolation",
      "Maintained a shared component library across multiple tenant themes",
    ],
    stack: ["Vue.js 3", "TypeScript"],
    scale: "10,000+ salons in Korea",
    figures: [{ value: "~20%", label: "fewer UI defects", attribution: "personal" }],
    caseStudy: "salon",
  },
  {
    id: "job-moso",
    span: ["2025-04"],
    index: "04",
    title: "Beyond Full-Stack",
    period: "Apr 2025 — Present",
    company: "MOSO",
    role: "Software Engineer (Full-Stack)",
    context: "PropTech real-estate marketplace in Vietnam: consumer web, video platform, admin/CRM, mobile app and AI services",
    lead: "MOSO is where my work stopped ending at the browser. Next to the consumer web, I built a video platform from scratch, work on the admin tools, the backend and background jobs, set up delivery pipelines and contribute to the AI assistant service.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Elasticsearch", "Python", "Google Cloud"],
    scale: "57,000+ published listings · 170,000+ registered accounts",
    caseStudy: "moso",
  },
  {
    id: "next",
    index: "05",
    title: "The Next Frontier",
    period: "What comes next",
    lead: "These are directions, not achievements. Some grow out of work I already do at MOSO; the rest is where I'm deliberately heading.",
  },
];

/** Chapter 04 in depth: the parts of MOSO and what I did in each. */
export const moso = {
  ecosystem: {
    label: "The ecosystem",
    title: "One platform, many surfaces.",
    intro: "Select a part of the system to see what I built there, and how big my role was.",
    note: "A simplified view drawn from my CV, not an internal architecture diagram.",
    tiers: { product: "Products", service: "Services", platform: "Platform & delivery" },
    levels: { lead: "Main role", core: "Hands-on", contrib: "Contributor" },
    nodes: [
      {
        id: "web",
        tier: "product",
        name: "moso.vn",
        kind: "Consumer web",
        level: "lead",
        role: "Largest contributor · ~50% of commits",
        points: [
          "Authentication: phone OTP, JWT middleware, token refresh and Google One Tap",
          "The sale and rent listing flow",
          "Search with map marker clustering",
          "Listing detail and project pages, agent profiles",
          "Worked on the site redesign launched in October 2026",
          "Technical SEO: JSON-LD, dynamic and split sitemaps, slug URLs with permanent redirects, correct 404 status with streaming SSR, IndexNow, llms.txt",
          "Weekly SEO and Core Web Vitals checks in GitHub Actions",
        ],
        stack: ["Next.js 15", "Mantine", "Tailwind CSS", "Zustand", "next-intl"],
      },
      {
        id: "video",
        tier: "product",
        name: "video.moso.vn",
        kind: "Video platform",
        level: "lead",
        role: "Main developer · built from scratch",
        points: [
          "Video feed with server-side filters",
          "HLS watch page",
          "Vertical Shorts feed",
          "Comments, and channels you can follow",
          "Creator studio with direct upload to storage",
        ],
        stack: ["Next.js 16", "React 19", "TanStack Query", "shadcn/ui", "hls.js"],
      },
      {
        id: "admin",
        tier: "product",
        name: "Admin & CRM",
        kind: "Internal tools",
        level: "lead",
        role: "Top contributor · ~37% of commits",
        points: [
          "Listing moderation",
          "Telesales task workflow",
          "Analytics dashboards",
          "HR and permission screens",
          "Moved list pages onto one shared table pattern, which fixed dark mode on 77 pages",
        ],
        stack: [],
      },
      {
        id: "mobile",
        tier: "product",
        name: "Mobile app",
        kind: "React Native · Zalo Mini App",
        level: "contrib",
        role: "Contributor",
        points: ["Shared listing flow across the app and the Zalo Mini App", "Over-the-air (OTA) releases"],
        stack: ["React Native", "Zalo Mini App"],
      },
      {
        id: "backend",
        tier: "service",
        name: "Backend API",
        kind: "Node.js services",
        level: "core",
        role: "Hands-on: features and fixes",
        points: [
          "The video backend",
          "The listing fee cycle",
          "Server-side duplicate-address check",
          "Fixes for data exposed to anonymous API reads",
          "Slack error alerts",
        ],
        stack: ["Node.js", "MongoDB", "Elasticsearch"],
      },
      {
        id: "ai",
        tier: "service",
        name: "AI assistant",
        kind: "LangGraph service",
        level: "contrib",
        role: "Contributor",
        points: [
          "Helm CI/CD with rollback",
          "A switch between OpenAI and Anthropic as the model provider",
          "Tool-level guards on what the assistant can do",
          "Test cases built from user feedback",
          "Earlier AI work at MOSO: a streaming property-finder chat, RAG search with source-backed results, and an MCP server",
        ],
        stack: ["Python", "FastAPI", "LangGraph", "OpenAI API", "Anthropic API", "MCP"],
      },
      {
        id: "jobs",
        tier: "platform",
        name: "Image jobs",
        kind: "Background processing",
        level: "core",
        role: "Hands-on",
        points: ["Background jobs that pre-generate AVIF and WebP images, so pages never wait on image processing"],
        stack: ["Cloud Run", "AVIF", "WebP"],
      },
      {
        id: "delivery",
        tier: "platform",
        name: "CI & deployment",
        kind: "Delivery pipeline",
        level: "core",
        role: "Set up for new projects",
        points: [
          "CI on every pull request: lint, typecheck and build",
          "Docker and Google Cloud Build deployment for new projects",
        ],
        stack: ["Docker", "Google Cloud Build", "GitHub Actions"],
      },
    ] satisfies SystemNode[] as SystemNode[],
  },

  performance: {
    label: "Performance",
    title: "Seconds that matter.",
    intro:
      "On a phone, speed is the first thing people feel. These are before-and-after measurements from my work on MOSO, each with where it was measured.",
    groups: [
      {
        metric: "Largest Contentful Paint",
        unit: "s",
        max: 7,
        good: 2.5,
        goodLabel: "good ≤ 2.5s",
        rows: [
          { site: "video.moso.vn", page: "Home", before: 5.7, after: 3.4, source: "Production · Lighthouse mobile" },
          { site: "video.moso.vn", page: "Watch", before: 6.6, after: 4.4, source: "Production · Lighthouse mobile" },
          { site: "video.moso.vn", page: "Shorts", before: 4.2, after: 1.8, source: "Production · Lighthouse mobile" },
          { site: "moso.vn", page: "Listing detail", before: 6.4, after: 2.0, source: "Lab" },
        ],
      },
      {
        metric: "Cumulative Layout Shift",
        unit: "",
        max: 0.2,
        good: 0.1,
        goodLabel: "good ≤ 0.1",
        rows: [{ site: "moso.vn", page: "Project page", before: 0.11, after: 0, source: "Lab" }],
      },
      {
        metric: "Initial JavaScript",
        unit: "KB",
        max: 600,
        rows: [{ site: "moso.vn", page: "Sitewide, gzip", before: 554, after: 387, source: "Lab" }],
      },
    ] satisfies PerfGroup[] as PerfGroup[],
    leversLabel: "Main levers",
    levers: [
      "LCP image priority",
      "AVIF images",
      "Self-hosted subset fonts",
      "Smaller RSC payloads",
      "Lazy loading",
      "No video download before user action",
    ],
  },

  /** Labels for the weekly re-measurement in live-perf.json (see scripts/measure-live.mjs). */
  live: {
    label: "Live check",
    title: "Don't take my word for it.",
    intro:
      "The figures above were measured while I did the work. This table is different: a GitHub Action re-measures the live pages with Lighthouse every week and commits whatever it finds, better or worse.",
    pages: {
      "video-home": "Home",
      "video-watch": "Watch",
      "video-shorts": "Shorts",
      "web-home": "Home",
      "web-search": "Search results",
    } as Record<string, string>,
    lcp: "LCP",
    cls: "CLS",
    score: "Score",
    trend: "LCP over the last readings",
    rating: { good: "Good", mid: "Needs improvement", poor: "Poor" },
    measured: "Last measured",
    method: "mobile · median of {runs} runs",
    environments: { "github-actions": "GitHub Actions runner", local: "my own machine" } as Record<string, string>,
    caveat:
      "Lab readings move between runs and machines, so they will not match the before-and-after figures exactly. The live sites are also a team product that keeps changing after my work.",
    verify: "Test it yourself",
    verifyHint: "opens PageSpeed Insights",
    history: "Every past reading",
  },

  standard: {
    label: "Architecture",
    title: "One frontend standard, nine production repositories.",
    body: "I defined a frontend architecture standard (folder structure, API and i18n conventions, a testing strategy) and guided teammates in adopting it through code review.",
    repos: 9,
    reposLabel: "production repositories adopted it",
    figure: "~40%",
    figureLabel: "less onboarding time for new developers",
  },
};

export const frontier = {
  practiceLabel: "Already in practice",
  practiceNote: "Work I do today, as described above",
  practice: [
    { area: "Full-stack product work", evidence: "Next.js and React in front; Node.js, MongoDB and Elasticsearch behind" },
    { area: "Cloud delivery", evidence: "Docker, Google Cloud Build and Cloud Run Jobs; CI on every pull request" },
    { area: "AI services", evidence: "Contributor to a LangGraph assistant service in Python and FastAPI" },
    { area: "Performance & SEO", evidence: "Core Web Vitals measured in Lighthouse and checked weekly in CI" },
  ],
  directionLabel: "Exploring next",
  directionNote: "Directions I'm growing into, not experience I'm claiming",
  directions: [
    { title: "AI Engineering", note: "AI features built like any other product surface: guarded, tested, with fallbacks" },
    { title: "LLM & RAG", note: "Retrieval that shows its sources, so every answer can be checked" },
    { title: "Agentic AI", note: "Agents that use tools safely, within clear limits" },
    { title: "System Architecture", note: "How products, services and data fit together beyond one codebase" },
    { title: "Cloud Infrastructure", note: "Past deployment: scaling, observability and cost" },
    { title: "Scalable Digital Products", note: "Products that stay fast and maintainable as they grow" },
  ],
  toolkitLabel: "Toolkit",
  toolkitNote: "What I work with today. No percentage bars.",
  toolkit: [
    { group: "Frontend", items: ["React", "Next.js 15/16", "TypeScript", "JavaScript (ES6+)", "Vue.js 3", "Nuxt.js", "HTML5", "CSS3"] },
    { group: "UI & styling", items: ["Tailwind CSS", "Mantine", "shadcn/ui", "SCSS", "Storybook", "Figma"] },
    { group: "State & data", items: ["TanStack Query", "Zustand", "Redux Toolkit", "Pinia", "REST API"] },
    { group: "Performance & SEO", items: ["Core Web Vitals", "Lighthouse", "Code splitting", "Image & font optimization", "JSON-LD"] },
    { group: "Backend", items: ["Node.js", "MongoDB", "Elasticsearch", "Redis", "Python", "FastAPI", "LangGraph"] },
    { group: "AI", items: ["OpenAI API", "Anthropic API", "MCP", "Claude Code"] },
    { group: "DevOps", items: ["Docker", "Google Cloud Build", "Cloud Run", "GitHub Actions", "Cloudflare", "Helm (basic)"] },
    { group: "Also", items: ["React Native", "Zalo Mini App", "hls.js", "WCAG 2.1", "RBAC", "Agile/Scrum"] },
  ],
};

export const contact = {
  title: "Let's build something",
  cta: "Have an interesting idea? Let's build it together.",
  write: "Write to me",
};

export const caseStudies: CaseStudy[] = [
  {
    id: "moso",
    index: "03",
    title: "MOSO",
    kicker: "PropTech platform · Vietnam",
    company: "MOSO",
    role: "Software Engineer (Full-Stack)",
    period: "Apr 2025 — Present",
    url: "https://moso.vn",
    stack: ["Next.js 15", "Next.js 16", "React 19", "TypeScript", "Mantine", "Tailwind CSS", "Node.js", "MongoDB"],
    summary:
      "A real-estate marketplace with a consumer web, a video platform, admin/CRM tools, a mobile app and AI services. I'm the largest contributor to moso.vn, built video.moso.vn from scratch, and work across the backend and the delivery pipeline.",
    challenge:
      "A content-heavy marketplace has to load fast on phones, make every listing and project page indexable, and stay maintainable while new surfaces keep arriving: video, admin tools, mobile clients and AI services.",
    decisions: [
      {
        title: "Treat speed as a loading-order problem",
        body: "The LCP image gets priority and ships as AVIF, fonts are self-hosted and subset, RSC payloads are smaller, non-critical UI lazy-loads, and no video downloads before the user asks for it.",
      },
      {
        title: "Make every page indexable by default",
        body: "JSON-LD, dynamic and split sitemaps, slug URLs with permanent redirects, a correct 404 status with streaming SSR, IndexNow and llms.txt, with weekly SEO and Core Web Vitals checks in GitHub Actions.",
      },
      {
        title: "One table pattern for the admin",
        body: "Moving list pages onto one shared table pattern means a fix lands everywhere at once: dark mode was fixed on 77 pages.",
      },
      {
        title: "Do heavy work before the request",
        body: "Background jobs on Cloud Run Jobs pre-generate AVIF and WebP images, so pages don't wait on image processing.",
      },
    ],
    owned: [
      "moso.vn: auth, the listing flow, map search, listing detail and project pages, agent profiles",
      "video.moso.vn from scratch: feed, HLS watch page, Shorts, comments, channels, creator studio",
      "Performance and technical SEO across both sites",
      "Admin/CRM screens and the shared table pattern",
      "Backend features and fixes; image jobs on Cloud Run Jobs",
      "CI and Docker + Google Cloud Build deployment for new projects",
    ],
    teamContext: [
      "moso.vn web: largest contributor (~50% of commits). Admin/CRM: top contributor (~37% of commits).",
      "AI assistant service and mobile app: contributor.",
      "Platform scale (57,000+ published listings, 170,000+ registered accounts) is a company outcome.",
    ],
    metrics: [
      {
        value: "6.4s → 2.0s",
        label: "listing detail LCP",
        context: "moso.vn, lab measurement.",
        attribution: "personal",
      },
      {
        value: "4.2s → 1.8s",
        label: "Shorts LCP",
        context: "video.moso.vn, production, Lighthouse mobile.",
        attribution: "personal",
      },
      {
        value: "57,000+",
        label: "published listings · 170,000+ accounts",
        context: "Platform scale. A company outcome.",
        attribution: "team",
      },
    ],
    details: [
      {
        title: "Performance levers",
        items: [
          "LCP image priority and AVIF",
          "Self-hosted, subset fonts",
          "Smaller React Server Component payloads",
          "Lazy loading of non-critical UI",
          "No video download before user action",
        ],
      },
      {
        title: "Technical SEO",
        items: [
          "JSON-LD on listing and project pages",
          "Dynamic and split sitemaps",
          "Slug URLs with permanent redirects",
          "Correct 404 status with streaming SSR",
          "IndexNow and llms.txt",
        ],
      },
    ],
    preview: "moso",
  },
  {
    id: "salon",
    index: "02",
    title: "Beauty Salon CRM",
    kicker: "B2B SaaS · Korea",
    company: "Ahasoft",
    role: "Frontend Developer",
    period: "Mar 2024 — Mar 2025",
    stack: ["Vue.js 3", "TypeScript"],
    summary:
      "A multi-tenant CRM used daily by staff across 10,000+ salons in Korea. I built its data tables, booking calendars and booking forms from the Korean product team's Figma specs.",
    challenge:
      "Salon staff use these dense, workflow-heavy screens all day. Every tenant's data must stay isolated, and one component library has to serve several tenant themes without regressions.",
    decisions: [
      {
        title: "Interfaces built for daily operations",
        body: "Data tables, booking calendars and booking forms are designed for speed and clarity during a busy salon day, built faithfully from the product team's Figma specs.",
      },
      {
        title: "Permissions with real isolation",
        body: "Role-based permissions with full per-tenant data isolation, so each salon only sees and acts on its own data.",
      },
      {
        title: "One component library, many themes",
        body: "I maintained a shared component library across multiple tenant themes, which reduced UI defects by ~20%.",
      },
    ],
    owned: [
      "Data tables, booking calendars and booking forms",
      "Role-based permissions with per-tenant data isolation",
      "Maintenance of the shared, multi-theme component library",
    ],
    teamContext: ["Specs came from the Korean product team; 10,000+ salons reflects product scale."],
    metrics: [
      {
        value: "~20%",
        label: "fewer UI defects",
        context: "From a shared component library maintained across tenant themes.",
        attribution: "personal",
      },
      {
        value: "10,000+",
        label: "salons in Korea",
        context: "Product scale. The screens I built are used daily by salon staff.",
        attribution: "team",
      },
    ],
    details: [
      {
        title: "What made it hard",
        items: [
          "High-density tables and calendars that must stay readable and fast",
          "Per-tenant isolation enforced in the UI as well as the data layer",
          "Theme variations sharing one set of components without visual regressions",
        ],
      },
    ],
    preview: "salon",
  },
  {
    id: "okxe",
    index: "01",
    title: "OKXE",
    kicker: "Motorcycle marketplace · Vietnam",
    company: "OKXE",
    role: "Frontend Developer",
    period: "Apr 2022 — Mar 2024",
    stack: ["Vue.js", "Vuetify", "JavaScript"],
    summary:
      "A marketplace with 1.5M+ users and 2M+ listings. In an Agile/Scrum team I developed listing creation, search and filters, checkout and the seller dashboard.",
    challenge:
      "On high-traffic listing pages, load time shapes how people browse. The release process also had to keep up with a fast-moving team.",
    decisions: [
      {
        title: "Faster listing pages",
        body: "Lazy loading, image optimization and code splitting on high-traffic listing pages reduced page load time by ~30%.",
      },
      {
        title: "Shared modules, shorter releases",
        body: "I extracted shared logic into a reusable module library and streamlined CI/CD, shortening release cycles by ~30%.",
      },
    ],
    owned: [
      "Listing creation, search and filters, checkout and seller dashboard",
      "Performance work on high-traffic listing pages",
      "The reusable module library and CI/CD streamlining",
    ],
    teamContext: ["Built in an Agile/Scrum team; 1.5M+ users and 2M+ listings reflect marketplace scale."],
    metrics: [
      {
        value: "~30%",
        label: "faster page load",
        context: "Lazy loading, image optimization and code splitting on listing pages.",
        attribution: "personal",
      },
      {
        value: "~30%",
        label: "shorter release cycles",
        context: "From a reusable module library and streamlined CI/CD.",
        attribution: "outcome",
      },
      {
        value: "1.5M+",
        label: "users · 2M+ listings",
        context: "Marketplace scale. A team outcome.",
        attribution: "team",
      },
    ],
    details: [
      {
        title: "Optimization toolkit",
        items: [
          "Lazy loading below-the-fold listing media",
          "Image optimization for listing galleries",
          "Code splitting so routes only ship what they render",
        ],
      },
    ],
    preview: "okxe",
  },
];

/**
 * The one-page summary (/brief): the same facts on one page, for readers who skim.
 * Experience comes from `chapters`; only MOSO needs its own short list here.
 */
export const brief = {
  kicker: "One-page summary",
  title: "Full-stack developer, frontend-focused",
  stackLine: "React · Next.js · TypeScript · Node.js",
  printNote: "Interactive version",
  summary:
    "5+ years building web platforms in PropTech, B2B SaaS and e-commerce. Core stack: React, Next.js, TypeScript, Tailwind CSS and Mantine. At MOSO I also work on the Node.js and MongoDB backend, background jobs, a Python AI service and the React Native app, with a strong focus on mobile web performance and technical SEO.",
  highlightsLabel: "Three numbers",
  highlights: [
    { value: "4.2s → 1.8s", label: "Shorts LCP on video.moso.vn", note: "Production · Lighthouse mobile", attribution: "personal" },
    { value: "~50%", label: "of commits on moso.vn", note: "Its largest contributor", attribution: "personal" },
    { value: "~30%", label: "faster listing pages at OKXE", note: "1.5M+ users · 2M+ listings", attribution: "personal" },
  ] satisfies { value: string; label: string; note: string; attribution: Attribution }[],
  experienceLabel: "Experience",
  mosoPoints: [
    "Largest contributor to moso.vn (~50% of commits): auth, the sale and rent listing flow, map search, listing detail and project pages",
    "Built video.moso.vn from scratch as its main developer: feed, HLS watch page, Shorts, comments, channels and a creator studio",
    "Cut production LCP on video.moso.vn from 4.2s to 1.8s (Shorts) and 5.7s to 3.4s (home); lab LCP on moso.vn listing detail from 6.4s to 2.0s",
    "Top contributor to the admin/CRM (~37% of commits); backend features on Node.js, MongoDB and Elasticsearch; image jobs on Cloud Run Jobs",
    "Contributed to the LangGraph AI assistant service (Python, FastAPI) and the React Native app; set up CI and Docker + Google Cloud Build deployment for new projects",
  ],
  skillsLabel: "Skills",
  educationLabel: "Education",
  education: { title: "College Diploma in Information Technology", school: "University of Science, VNU-HCM", period: "2017 — 2020" },
  languagesLabel: "Languages",
  languages: ["Vietnamese: native", "English: good reading and written technical communication, basic spoken"],
  contactLabel: "Contact",
  full: "Open the full portfolio",
  fullNote: "The long version: every system, measurement and project in detail.",
  print: "Print or save as PDF",
  write: "Write to me",
  meta: {
    title: "One-page summary",
    description:
      "Nguyen Song Tai on one page: a full-stack developer in Ho Chi Minh City with 5+ years at MOSO, Ahasoft, OKXE and Sutrix. Experience, three numbers, skills and contact.",
  },
};

/** The first screen of the dashboard: who I am, and the headline numbers. */
export const overview = {
  tagline: "Building systems. Solving problems. Creating meaningful digital experiences.",
  intro:
    "I'm Nguyen Song Tai, a Software Engineer with 5+ years of experience building digital products, scalable platforms and intelligent systems.",
  primary: "Explore the systems",
  tiles: [
    { value: "5+ years", label: "building web products", note: "Since November 2020, at four companies" },
    ...brief.highlights,
  ] as { value: string; label: string; note: string; attribution?: Attribution }[],
  facts: { status: "Status", location: "Location", localTime: "Local time", focus: "Focus" },
};

/** Page metadata, per language. */
export const meta = {
  lang: "en",
  ogLocale: "en_US",
  title: "Nguyen Song Tai — Software Engineer · Full-stack, Cloud, AI",
  description:
    "Portfolio of Nguyen Song Tai, a Software Engineer in Ho Chi Minh City with 5+ years building web products: from frontend at Sutrix, OKXE and Ahasoft to full-stack, cloud and AI work at MOSO, with the systems and the measurements.",
};

/** Interface copy (labels, buttons, headings) that is not portfolio content. */
export const ui = {
  skip: "Skip to content",
  header: {
    downloadCv: "Download CV",
    brief: "One-page summary",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    language: "Tiếng Việt",
    languageShort: "VI",
  },
  nav: {
    label: "Sections",
    overview: "Overview",
    experience: "Experience",
    systems: "Systems",
    performance: "Performance",
    projects: "Projects",
    stack: "Stack",
    roadmap: "Roadmap",
    contact: "Contact",
  },
  experience: {
    note: "Four companies since November 2020, newest first.",
    timeline: "Career timeline",
    now: "now",
    scaleNote: "Product scale, a team outcome",
    stack: "Stack",
    results: "Results",
  },
  systems: {
    note: "MOSO is a PropTech marketplace with a consumer web, a video platform, admin tools, a mobile app and AI services. This is what I built in each part.",
    stack: "Stack",
    myRole: "My role",
    select: "Parts of the MOSO platform",
    scale: "Platform scale",
  },
  performance: { before: "Before", after: "After", change: "Change", page: "Page", measured: "Measured" },
  projects: {
    note: "Three products in depth. The previews are interactive recreations with sample data, not production screenshots.",
    open: "Open",
    close: "Close",
  },
  caseStudy: {
    role: "Role",
    period: "Period",
    stack: "Stack",
    visit: "Visit",
    challenge: "The challenge",
    interface: "interface",
    owned: "What I owned",
    team: "Team & context",
    decisions: "Key decisions",
    outcomes: "Measured outcomes",
    details: "Technical details",
  },
  attribution: { personal: "My work", outcome: "Outcome of my work", team: "Product / team scale" },
  contact: {
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    website: "Website",
    copy: "Copy email",
    copied: "Copied",
    portrait: "Portrait of Nguyen Song Tai",
  },
  footer: {
    thanks: "Thanks for reading",
    built: "Designed and built by me with Next.js, TypeScript, Tailwind CSS and Motion.",
    source: "View source",
    dateLocale: "en-US",
  },
};
