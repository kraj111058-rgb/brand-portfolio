export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
  service: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Nexvion Technologies simplified our multi-step onboarding into a clean mobile flow. Communication stayed transparent throughout every sprint and launch went smoothly.",
    author: "Marcus Vance",
    role: "Product Lead",
    company: "Northstar Financial",
    location: "Austin, USA",
    service: "Software & Apps",
  },
  {
    id: "t2",
    quote:
      "The team felt like an extension of our own product group. We received well-structured TypeScript codebases, thoughtful UI, and reliable weekly progress demos.",
    author: "Dr. Elena Rostova",
    role: "Digital Director",
    company: "MedCore Health",
    location: "London, UK",
    service: "Web Development",
  },
  {
    id: "t3",
    quote:
      "Working directly with their design and engineering team helped us refine our visual brand and user experience ahead of our mobile product launch.",
    author: "Aarav Patel",
    role: "Founder",
    company: "Voyage Global",
    location: "Toronto, Canada",
    service: "UI/UX & Branding",
  },
  {
    id: "t4",
    quote:
      "Their team built our internal documentation assistant quickly with practical human review steps, saving our support staff hours of manual ticket lookups every week.",
    author: "Sophia Lindqvist",
    role: "Engineering Manager",
    company: "Kinetix Cloud",
    location: "Stockholm, Sweden",
    service: "AI & Automation",
  },
  {
    id: "t5",
    quote:
      "Moving away from manual spreadsheet ordering to a clean custom B2B storefront made reorders effortless for our wholesale buyers and streamlined inventory updates.",
    author: "Daniel Okafor",
    role: "Co-Founder",
    company: "Aura Wholesale",
    location: "Berlin, Germany",
    service: "E-commerce Solutions",
  },
  {
    id: "t6",
    quote:
      "Nexvion rebuilt our website architecture and technical SEO from the ground up, improving page speed, search visibility, and inbound demo quality.",
    author: "Hannah Park",
    role: "Head of Growth",
    company: "FinLedger",
    location: "Singapore",
    service: "SEO Services",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How quickly can we kick off a new project?",
    answer:
      "After an initial discovery call, we deliver a clear scope outline, recommended tech or marketing roadmap, and timeline within 24–48 business hours so work can begin within a few days.",
  },
  {
    id: "faq-2",
    question: "Do we retain 100% ownership of our code, designs, and accounts?",
    answer:
      "Yes, always. Every engagement includes clear agreements assigning 100% ownership of source code, design files, ad accounts, analytics properties, and cloud configurations directly to you.",
  },
  {
    id: "faq-3",
    question: "How do you manage time zones and regular communication?",
    answer:
      "From our headquarters in Surat, India, we structure overlap hours to support US, UK, European, and APAC clients—with direct Slack or WhatsApp access, weekly demos, and live milestone boards.",
  },
  {
    id: "faq-4",
    question:
      "Can you redesign or improve an existing website or software product?",
    answer:
      "Yes. Many startups and growing businesses bring us in to modernize existing websites, speed up React or PHP apps, fix technical SEO bottlenecks, and refresh conversion-focused UI/UX without starting over.",
  },
  {
    id: "faq-5",
    question: "What kind of support and growth help do you offer after launch?",
    answer:
      "Every build includes a 30-day post-launch warranty for bug fixes and polish. Afterward, you can choose ongoing maintenance, SEO and digital marketing retainers, or full documentation handover.",
  },
  {
    id: "faq-6",
    question: "What software, web, and marketing services do you specialize in?",
    answer:
      "We deliver Web Development, Software & Apps, SEO Services, Digital Marketing, UI/UX & Branding, E-commerce Solutions, AI & Automation, and Cloud & IT Solutions tailored for startups, small businesses, e-commerce brands, and enterprises.",
  },
  {
    id: "faq-7",
    question: "How are pricing and delivery timelines structured for startups & SMBs?",
    answer:
      "We keep pricing transparent through fixed-scope milestone packages for websites, MVPs, and stores, or flexible monthly retainers for SEO, digital marketing, and ongoing product engineering.",
  },
  {
    id: "faq-8",
    question: "Can you collaborate directly with our internal team or founders?",
    answer:
      "Yes. As a founder-led, agile team, we work closely alongside founders, in-house marketers, and internal developers using GitHub, Figma, Jira/Linear, and shared analytics dashboards.",
  },
];

export const INQUIRY_SERVICE_OPTIONS = [
  "Web Development",
  "Software & Apps",
  "SEO Services",
  "Digital Marketing",
  "UI/UX & Branding",
  "E-commerce Solutions",
  "AI & Automation",
  "Cloud & IT Solutions",
];

export const INQUIRY_BUDGET_OPTIONS = [
  "Under $5k (Website / SEO / Marketing)",
  "$5k – $15k (Startup MVP / Online Store)",
  "$15k – $35k (Custom Software / App)",
  "$35k+ (Enterprise / Multi-Platform)",
  "Monthly Retainer (SEO, Growth & Support)",
];
