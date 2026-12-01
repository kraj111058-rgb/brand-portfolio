export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  inquiryTopic: string;
  badgeLabel?: string;
  featured?: boolean;
  accent: "indigo" | "teal" | "violet" | "amber" | "sky" | "rose";
}

export interface BusinessSolution {
  id: "startups" | "small-businesses" | "ecommerce" | "enterprise";
  number: string;
  stageBadge: string;
  title: string;
  summary: string;
  description: string;
  capabilities: string[];
  ctaLabel: string;
  inquiryTopic: string;
  surface?: "light" | "navy";
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  items: { name: string; role: string; note: string }[];
}

export interface EngagementModel {
  id: string;
  badge: string;
  title: string;
  description: string;
  bestFor: string;
  highlights: string[];
  ctaLabel: string;
  inquiryTopic: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  artifact: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    tagline: "Fast, conversion-focused websites and custom web applications",
    description:
      "We build responsive corporate websites, high-converting landing pages, and custom full-stack web platforms engineered for speed, accessibility, and search visibility.",
    deliverables: [
      "Custom Web Platforms",
      "High-Speed Frontend Architecture",
      "CMS & API Integrations",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    inquiryTopic: "Web Development",
    badgeLabel: "Flagship Practice",
    featured: true,
    accent: "indigo",
  },
  {
    id: "software-apps",
    title: "Software & Apps",
    tagline: "Custom software systems and cross-platform mobile applications",
    description:
      "End-to-end engineering for custom SaaS products, business portals, and iOS & Android apps with clean architecture and scalable APIs.",
    deliverables: [
      "SaaS & Enterprise Software",
      "iOS & Android Mobile Apps",
      "Scalable REST & GraphQL APIs",
    ],
    stack: ["Flutter", "React Native", "Node.js", "Python"],
    inquiryTopic: "Software & Apps",
    badgeLabel: "Core Practice",
    featured: true,
    accent: "teal",
  },
  {
    id: "seo-services",
    title: "SEO Services",
    tagline: "Sustainable organic rankings and high-intent traffic growth",
    description:
      "Data-backed technical SEO, keyword architecture, Core Web Vitals optimization, and local or global search strategies that drive qualified leads.",
    deliverables: [
      "Technical & Core Web Vitals SEO",
      "Local & International Search",
      "Product & Content Optimization",
    ],
    stack: ["SEO", "GA4", "Search Console", "Schema"],
    inquiryTopic: "SEO Services",
    badgeLabel: "Organic Growth",
    accent: "violet",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Performance campaigns engineered for qualified pipeline and ROI",
    description:
      "Full-funnel paid search and social campaigns, social media growth, conversion optimization, and lead generation tied to measurable ROI.",
    deliverables: [
      "Paid Search & Social Ads",
      "Social Media Management",
      "Conversion & Lead Funnels",
    ],
    stack: ["Google Ads", "Meta Ads", "GA4", "n8n"],
    inquiryTopic: "Digital Marketing",
    badgeLabel: "Growth Engine",
    accent: "amber",
  },
  {
    id: "ui-ux-branding",
    title: "UI/UX & Branding",
    tagline: "Cohesive brand identities and intuitive digital product interfaces",
    description:
      "Cohesive brand systems, user journey research, interactive prototypes, and reusable component libraries that delight users from day one.",
    deliverables: [
      "Brand Identity & Guidelines",
      "UX Flows & Wireframes",
      "Figma Design Systems",
    ],
    stack: ["Figma", "Tailwind CSS", "React", "Vite"],
    inquiryTopic: "UI/UX & Branding",
    badgeLabel: "Design Craft",
    accent: "violet",
  },
  {
    id: "ecommerce-solutions",
    title: "E-commerce Solutions",
    tagline: "High-converting online stores built to scale catalog and order volume",
    description:
      "High-converting online storefronts with seamless multi-currency checkouts, product SEO, payment gateways, and automated order flows.",
    deliverables: [
      "Custom Online Storefronts",
      "Checkout & Payment Setup",
      "Product SEO & Catalog Ops",
    ],
    stack: ["Shopify", "Stripe", "Next.js", "SEO"],
    inquiryTopic: "E-commerce Solutions",
    badgeLabel: "Digital Commerce",
    accent: "sky",
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    tagline: "Practical AI workflows that eliminate repetitive operational bottlenecks",
    description:
      "Custom AI assistants, semantic knowledge search, automated support workflows, and smart CRM integrations built for real operations.",
    deliverables: [
      "Custom AI Copilots",
      "Marketing & Ops Automation",
      "Document & Knowledge Search",
    ],
    stack: ["OpenAI", "Gemini API", "Python", "LangGraph"],
    inquiryTopic: "AI & Automation",
    badgeLabel: "Intelligent Ops",
    accent: "amber",
  },
  {
    id: "cloud-it-solutions",
    title: "Cloud & IT Solutions",
    tagline: "Resilient cloud architecture, DevOps automation, and system integration",
    description:
      "Scalable cloud infrastructure, CI/CD deployment pipelines, ERP & CRM integrations, and ongoing security hardening for reliable uptime.",
    deliverables: [
      "AWS & GCP Infrastructure",
      "ERP, CRM & API Integration",
      "24/7 Monitoring & DevOps",
    ],
    stack: ["AWS", "GCP", "Docker", "Kubernetes"],
    inquiryTopic: "Cloud & IT Solutions",
    badgeLabel: "Cloud & Infra",
    accent: "rose",
  },
];

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    id: "startups",
    number: "01",
    stageBadge: "Launch Ready",
    title: "Solutions for Startups",
    summary:
      "Website development, branding, MVP development, and digital marketing.",
    description:
      "Move from concept to market validation quickly with an investor-ready brand, fast MVP release, and early traction campaigns.",
    capabilities: [
      "Website Development",
      "Branding & Visual Identity",
      "MVP Development",
      "Digital Marketing",
    ],
    ctaLabel: "Launch Startup Roadmap",
    inquiryTopic: "Software & Apps",
    surface: "light",
  },
  {
    id: "small-businesses",
    number: "02",
    stageBadge: "Local & Regional Growth",
    title: "Solutions for Small Businesses",
    summary: "Business websites, local SEO, social media, and lead generation.",
    description:
      "Build credibility online, rank higher in local search results, stay consistent across social channels, and turn visitors into booked inquiries.",
    capabilities: [
      "Business Websites",
      "Local SEO",
      "Social Media Marketing",
      "Lead Generation",
    ],
    ctaLabel: "Grow Local Presence",
    inquiryTopic: "SEO Services",
    surface: "light",
  },
  {
    id: "ecommerce",
    number: "03",
    stageBadge: "Conversion Focused",
    title: "Solutions for E-commerce Businesses",
    summary:
      "Online stores, product SEO, paid advertising, and automation.",
    description:
      "Increase store conversions and repeat orders with fast shopping experiences, search-optimized product catalogs, targeted ads, and automated fulfillment workflows.",
    capabilities: [
      "Online Stores",
      "Product SEO",
      "Paid Advertising",
      "Store & Marketing Automation",
    ],
    ctaLabel: "Scale Online Store",
    inquiryTopic: "E-commerce Solutions",
    surface: "light",
  },
  {
    id: "enterprise",
    number: "04",
    stageBadge: "Enterprise Scale",
    title: "Enterprise Solutions",
    summary:
      "Custom software, ERP, CRM, cloud infrastructure, and system integration.",
    description:
      "Unify disconnected departments with bespoke enterprise applications, ERP and CRM modernization, multi-region cloud architecture, and seamless API orchestration.",
    capabilities: [
      "Custom Software Engineering",
      "ERP & CRM Systems",
      "Cloud Infrastructure",
      "Enterprise System Integration",
    ],
    ctaLabel: "Discuss Enterprise Architecture",
    inquiryTopic: "Cloud & IT Solutions",
    surface: "navy",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description:
      "Accessible, responsive user interfaces engineered with strict type safety and reusable component systems.",
    items: [
      {
        name: "React",
        role: "UI Architecture",
        note: "Modular component architecture for responsive web applications.",
      },
      {
        name: "TypeScript",
        role: "Type Safety",
        note: "End-to-end static typing across frontend interfaces and API contracts.",
      },
      {
        name: "Next.js",
        role: "Full-Stack Web",
        note: "Server-side rendering, edge caching, and SEO-ready storefronts.",
      },
      {
        name: "Tailwind CSS",
        role: "Design Styling",
        note: "Token-driven utility styling built for speed and visual consistency.",
      },
      {
        name: "Vite",
        role: "Build Tooling",
        note: "Rapid local development and lean, optimized production bundles.",
      },
      {
        name: "Figma",
        role: "Design Systems",
        note: "Interactive prototypes and tokenized component handoff workflows.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description:
      "Resilient APIs, event-driven pipelines, and modular domain services built for high concurrency.",
    items: [
      {
        name: "Node.js",
        role: "API Services",
        note: "High-concurrency APIs, microservices, and real-time webhook engines.",
      },
      {
        name: "Python",
        role: "Data & ML APIs",
        note: "Asynchronous backend services, data integrations, and AI endpoints.",
      },
      {
        name: "Go",
        role: "Core Workers",
        note: "Low-latency services and lightweight background processing workers.",
      },
      {
        name: "Laravel",
        role: "Web Systems",
        note: "Structured MVC platforms for rapid enterprise portal delivery.",
      },
      {
        name: "GraphQL",
        role: "Schema APIs",
        note: "Predictable client caching and strongly typed schema validation.",
      },
      {
        name: "Kafka",
        role: "Event Streaming",
        note: "Real-time telemetry ingestion and fault-tolerant async messaging.",
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    description:
      "Reliable transactional persistence, distributed caching, semantic vector indexing, and analytics.",
    items: [
      {
        name: "PostgreSQL",
        role: "Relational Data",
        note: "ACID-compliant transactional storage and structured relational schemas.",
      },
      {
        name: "Redis",
        role: "Distributed Cache",
        note: "Sub-millisecond session storage, rate limiting, and query caching.",
      },
      {
        name: "pgvector",
        role: "Vector Embeddings",
        note: "Hybrid relational and semantic similarity search inside Postgres.",
      },
      {
        name: "Pinecone",
        role: "Vector Indexing",
        note: "Low-latency high-dimensional retrieval for knowledge bases.",
      },
      {
        name: "ClickHouse",
        role: "Telemetry Analytics",
        note: "High-speed columnar storage for real-time product analytics.",
      },
      {
        name: "SQLite",
        role: "Offline Storage",
        note: "Reliable local-first storage for mobile and edge environments.",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    description:
      "Multi-region cloud infrastructure, reproducible containers, automated QA, and live observability.",
    items: [
      {
        name: "AWS",
        role: "Cloud Platform",
        note: "Multi-region hosting, managed databases, and serverless compute.",
      },
      {
        name: "GCP",
        role: "Cloud Compute",
        note: "Scalable container hosting, cloud networking, and managed AI services.",
      },
      {
        name: "Docker",
        role: "Containers",
        note: "Reproducible application environments across development and release.",
      },
      {
        name: "Kubernetes",
        role: "Orchestration",
        note: "Automated scaling, self-healing workloads, and zero-downtime rollouts.",
      },
      {
        name: "Terraform",
        role: "Infra as Code",
        note: "Version-controlled cloud provisioning and repeatable deployments.",
      },
      {
        name: "Sentry",
        role: "Observability",
        note: "Live performance tracing and production error monitoring.",
      },
    ],
  },
  {
    id: "ai",
    label: "AI & Automation",
    description:
      "Practical generative AI copilots, semantic retrieval pipelines, and auditable workflow automation.",
    items: [
      {
        name: "Gemini API",
        role: "Foundation Models",
        note: "Multimodal reasoning, structured tool calling, and streaming responses.",
      },
      {
        name: "OpenAI",
        role: "Language Models",
        note: "Production text synthesis, function calling, and assistant workflows.",
      },
      {
        name: "LangGraph",
        role: "Agent Workflows",
        note: "Stateful multi-step agent orchestration with human approval gates.",
      },
      {
        name: "pgvector",
        role: "Retrieval Storage",
        note: "Grounded semantic and metadata search inside PostgreSQL.",
      },
      {
        name: "Pinecone",
        role: "Semantic Index",
        note: "Vector indexing pipelines for instant knowledge retrieval.",
      },
      {
        name: "n8n",
        role: "Workflow Ops",
        note: "Automated CRM, billing, and internal operational integrations.",
      },
    ],
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    description:
      "Data-driven paid acquisition, search visibility, funnel telemetry, and competitive keyword intelligence built for measurable ROI.",
    items: [
      {
        name: "Meta Ads",
        role: "Paid Social",
        note: "Full-funnel conversion campaigns, lookalike audiences, and creative testing across Instagram and Facebook.",
      },
      {
        name: "Google Ads",
        role: "Paid Search & PPC",
        note: "High-intent search, Performance Max, and retargeting campaigns optimized for qualified pipeline.",
      },
      {
        name: "Google Search Console",
        role: "Search Indexing",
        note: "Technical crawl diagnostics, Core Web Vitals tracking, and organic keyword indexing visibility.",
      },
      {
        name: "Analytics GA4",
        role: "Funnel Analytics",
        note: "Event-based conversion tracking, multi-channel attribution, and user journey insights.",
      },
      {
        name: "SEMRush",
        role: "SEO Intelligence",
        note: "Competitor gap research, backlink audits, keyword clustering, and SERP rank monitoring.",
      },
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "squad",
    badge: "Most Popular",
    title: "Dedicated Product Squad",
    description:
      "A complete cross-functional team—Tech Lead, engineers, UI/UX designer, and QA—delivering production milestones every week.",
    bestFor: "Scaling SaaS platforms and ongoing product roadmaps",
    highlights: [
      "Team onboarding within 5 business days",
      "100% IP ownership and transparent sprint tracking",
      "Direct collaboration in Slack, Linear, Jira, and GitHub",
    ],
    ctaLabel: "Build Your Squad",
    inquiryTopic: "Software & Apps",
  },
  {
    id: "mvp",
    badge: "6–10 Weeks",
    title: "Fixed-Scope MVP Launch",
    description:
      "Predictable pricing and timeline to validate, design, build, and launch your first release to real users.",
    bestFor: "Funded startups and new enterprise digital initiatives",
    highlights: [
      "Architecture plan and clickable prototype before development",
      "Milestone-based delivery with weekly staging reviews",
      "Production cloud deployment and 30-day post-launch warranty",
    ],
    ctaLabel: "Estimate Your MVP",
    inquiryTopic: "Web Development",
  },
  {
    id: "hire",
    badge: "48-Hour Matching",
    title: "Hire Dedicated Engineers",
    description:
      "Expand your internal engineering team with vetted senior React, Flutter, Node.js, Python, AI, or QA specialists.",
    bestFor: "CTOs and engineering leaders scaling capacity quickly",
    highlights: [
      "Top 3% vetted engineers with 4+ years of experience",
      "Daily overlap with US, European, and APAC working hours",
      "Flexible monthly scaling with no long-term lock-in",
    ],
    ctaLabel: "Request Talent Profiles",
    inquiryTopic: "Software & Apps",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understanding Your Requirements",
    duration: "Discovery",
    description:
      "We learn about your business, project goals, target audience, and specific requirements to define the right solution.",
    artifact: "Project Scope & Requirements",
  },
  {
    step: "02",
    title: "Defining the Right Approach",
    duration: "Planning & Design",
    description:
      "We plan the project structure, define the technical approach, and create user-focused designs before development begins.",
    artifact: "Project Plan & UI/UX Designs",
  },
  {
    step: "03",
    title: "Building and Refining Your Solution",
    duration: "Development & Testing",
    description:
      "Our team develops your solution, integrates the required functionality, and performs thorough testing to ensure quality and reliability.",
    artifact: "Developed & Tested Product",
  },
  {
    step: "04",
    title: "Delivering and Moving Forward",
    duration: "Launch & Support",
    description:
      "We deploy the final solution, monitor its performance, and provide ongoing support and improvements as your business evolves.",
    artifact: "Live Product & Ongoing Support",
  },
];
