export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: "Web & SaaS" | "Mobile Apps" | "AI & FinTech";
  industry: string;
  metricValue: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  stack: string[];
  duration: string;
  accentGradient: string;
}

export const PORTFOLIO_CATEGORIES: Array<"All" | CaseStudy["category"]> = [
  "All",
  "Web & SaaS",
  "Mobile Apps",
  "AI & FinTech",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "finpulse-pay",
    title: "FinPulse — Multi-Currency Settlement Engine",
    client: "Northstar Financial",
    category: "Mobile Apps",
    industry: "FinTech & Wallets",
    metricValue: "+29%",
    metricLabel: "Onboarding completion lift",
    summary:
      "Cross-border multi-currency mobile wallet and treasury dashboard orchestrating instant FX routing and automated ledger reconciliation across global banking corridors.",
    challenge:
      "Legacy banking screens caused high onboarding drop-off and slow identity verification across multiple currencies.",
    solution:
      "Redesigned the three-step biometric onboarding flow in Flutter with live exchange rate previews, instant ledger updates, and automated KYC checks.",
    outcomes: [
      "Real-time multi-currency conversion & FX routing",
      "Onboarding completion increased from 62% to 91%",
      "Three-step biometric KYC verification under 90 seconds",
    ],
    stack: ["Flutter", "Node.js", "PostgreSQL", "Stripe Connect", "AWS"],
    duration: "14 Weeks",
    accentGradient: "from-indigo-500/20 via-blue-500/10 to-cyan-500/20",
  },
  {
    id: "medsync-care",
    title: "MedSync — Unified Telemedicine & Real-Time Records",
    client: "MedCore Health Systems",
    category: "Web & SaaS",
    industry: "Healthcare & MedTech",
    metricValue: "-42%",
    metricLabel: "Patient triage & intake wait time",
    summary:
      "Compliant clinical workspace and telehealth suite connecting outpatient hospital networks with real-time health records synchronization and encrypted consultations.",
    challenge:
      "Clinicians had to switch between four disconnected tools during appointments, delaying chart updates and creating scheduling bottlenecks.",
    solution:
      "Built a unified React and TypeScript workspace featuring keyboard-first navigation, encrypted video consultations, and standardized health data sync.",
    outcomes: [
      "42% faster patient intake and clinical triage workflows",
      "Unified scheduling, charting, and telehealth in one portal",
      "Role-based access controls and full audit logging",
    ],
    stack: ["React", "TypeScript", "Python", "FHIR API", "Docker"],
    duration: "18 Weeks",
    accentGradient: "from-teal-500/20 via-emerald-500/10 to-sky-500/20",
  },
  {
    id: "voyage-os",
    title: "VoyageOS — Smart Travel & Mobile Booking App",
    client: "Voyage Global",
    category: "Mobile Apps",
    industry: "Travel & Mobile",
    metricValue: "2.6x",
    metricLabel: "Higher mobile booking completion",
    summary:
      "Smart itinerary builder and offline-ready travel companion combining curated stays, multi-city transit passes, and frictionless mobile checkout.",
    challenge:
      "Travelers frequently abandoned multi-leg bookings due to cluttered search filters and slow checkout speeds on mobile networks.",
    solution:
      "Built a React Native mobile experience backed by fast cached search, interactive itinerary cards, one-tap checkout, and offline ticket access.",
    outcomes: [
      "2.6x increase in completed mobile reservations",
      "Sub-300ms catalog filtering across destinations",
      "Offline access for saved passes and itineraries",
    ],
    stack: ["React Native", "Next.js", "GraphQL", "Redis", "GCP"],
    duration: "12 Weeks",
    accentGradient: "from-amber-500/20 via-orange-500/10 to-rose-500/20",
  },
  {
    id: "scaleops-ai",
    title: "ScaleOps — Autonomous Support & Ops Copilot",
    client: "Kinetix Cloud",
    category: "AI & FinTech",
    industry: "AI & Automation",
    metricValue: "68%",
    metricLabel: "Tier-1 support inquiries resolved automatically",
    summary:
      "Customer operations copilot grounded in live product documentation, billing telemetry, and policy-verified human approval workflows.",
    challenge:
      "Support engineers were spending 60% of their sprint capacity answering repetitive API troubleshooting and billing questions.",
    solution:
      "Engineered a hybrid retrieval pipeline combining semantic documentation search and live database checks with source citations and seamless Slack escalation.",
    outcomes: [
      "68% deflection of Tier-1 support tickets within 30 days",
      "Median first-response time cut from 4 hours to 11 seconds",
      "Full audit trail with policy-verified responses",
    ],
    stack: ["Python", "React", "pgvector", "Gemini API", "LangGraph"],
    duration: "10 Weeks",
    accentGradient: "from-violet-500/20 via-purple-500/10 to-indigo-500/20",
  },
  {
    id: "cartflow-commerce",
    title: "CartFlow B2B — Headless Wholesale Storefront",
    client: "Aura Wholesale",
    category: "Web & SaaS",
    industry: "E-Commerce & B2B",
    metricValue: "3.1x",
    metricLabel: "Faster wholesale reorder speed",
    summary:
      "Headless B2B commerce storefront with tiered contract pricing, bulk SKU ordering grids, and real-time multi-warehouse ERP stock sync.",
    challenge:
      "Wholesale buyers relied on emailed spreadsheets because the legacy portal took over 15 minutes to process multi-warehouse bulk orders.",
    solution:
      "Delivered a keyboard-driven bulk ordering interface, real-time ERP webhook sync, and role-based approval workflows in React and Node.js.",
    outcomes: [
      "3.1x faster repeat purchasing for wholesale accounts",
      "Direct ERP stock sync eliminating manual spreadsheet entry",
      "98/100 Lighthouse performance score across catalog pages",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Shopify Plus", "Redis"],
    duration: "16 Weeks",
    accentGradient: "from-sky-500/20 via-indigo-500/10 to-violet-500/20",
  },
  {
    id: "vaultguard-ledger",
    title: "VaultGuard — Real-Time Risk & Telemetry Engine",
    client: "FinLedger Corp",
    category: "AI & FinTech",
    industry: "FinTech & Security",
    metricValue: "<45ms",
    metricLabel: "Real-time anomaly detection latency",
    summary:
      "Streaming risk-scoring engine and compliance command center monitoring cross-account transfers and API anomalies in real time.",
    challenge:
      "Overnight batch fraud reports flagged suspicious payouts hours too late, increasing manual review overhead and chargeback risk.",
    solution:
      "Built an event-driven Kafka and ML scoring pipeline paired with a high-contrast operator dashboard for instant rule updates.",
    outcomes: [
      "Sub-45ms transaction risk scoring at peak traffic",
      "74% reduction in false-positive manual reviews",
      "SOC 2 Type II compliant audit exports built in",
    ],
    stack: ["TypeScript", "Python", "Kafka", "ClickHouse", "AWS"],
    duration: "15 Weeks",
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
  },
];
