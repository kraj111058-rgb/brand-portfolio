export interface IndustryItem {
  id:
    | "healthcare"
    | "ecommerce-retail"
    | "education-edtech"
    | "digital-marketing"
    | "saas-enterprise";
  number: string;
  title: string;
  description: string;
  focusAreas: string;
}

export const INDUSTRIES_WE_SERVE: IndustryItem[] = [
  {
    id: "healthcare",
    number: "01",
    title: "Healthcare",
    description:
      "Patient-centric web and mobile portals, telehealth consultation workflows, clinician scheduling tools, and structured care-coordination platforms.",
    focusAreas: "Telehealth Portals · Triage Workflows · Patient Platforms",
  },
  {
    id: "ecommerce-retail",
    number: "02",
    title: "E-commerce & Retail",
    description:
      "Custom headless storefronts, frictionless multi-step checkout experiences, omnichannel inventory synchronization, and merchant analytics consoles.",
    focusAreas: "Headless Storefronts · Checkout Flows · Inventory Sync",
  },
  {
    id: "education-edtech",
    number: "03",
    title: "Education & EdTech",
    description:
      "Interactive learning management systems, live cohort classrooms, curriculum authoring workspaces, and student progress tracking interfaces.",
    focusAreas: "LMS Platforms · Course Builders · Progress Analytics",
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "Digital Marketing",
    description:
      "Full-funnel SEO intelligence portals, performance campaign dashboards, multi-channel attribution systems, and high-converting growth engines built for measurable ROI.",
    focusAreas: "SEO & Attribution · Campaign Analytics · Conversion Funnels",
  },
  {
    id: "saas-enterprise",
    number: "05",
    title: "SaaS & Enterprise",
    description:
      "Multi-tenant cloud software, role-based administration workspaces, self-serve billing systems, and bespoke internal platforms built to scale.",
    focusAreas: "Multi-Tenant Platforms · Role Access · Internal Tooling",
  },
];
