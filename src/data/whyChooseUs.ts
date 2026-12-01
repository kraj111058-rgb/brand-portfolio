export interface WhyChooseUsFeature {
  id: string;
  side: "left" | "right";
  title: string;
  description: string;
}

export const WHY_CHOOSE_US_FEATURES: WhyChooseUsFeature[] = [
  {
    id: "technical-expertise",
    side: "left",
    title: "Technical Expertise",
    description:
      "Skilled engineers and marketers delivering high-quality, scalable digital solutions.",
  },
  {
    id: "responsive-communication",
    side: "left",
    title: "Responsive Communication",
    description:
      "Clear, prompt communication throughout every sprint and project milestone.",
  },
  {
    id: "problem-solving-focus",
    side: "left",
    title: "Problem-Solving Focus",
    description:
      "Adapting fast to challenges and crafting practical, high-impact solutions.",
  },
  {
    id: "long-term-partnerships",
    side: "left",
    title: "Long-Term Partnerships",
    description:
      "Building positive, collaborative relationships committed to your continued growth.",
  },
  {
    id: "proactive-suggestions",
    side: "right",
    title: "Proactive Suggestions",
    description:
      "Dedicated to recommending improvements that elevate performance and business results.",
  },
  {
    id: "transparent-management",
    side: "right",
    title: "Transparent Management",
    description:
      "A clear, organized process of sprint tracking, milestones, and live demos.",
  },
  {
    id: "client-centric-approach",
    side: "right",
    title: "Client-Centric Approach",
    description:
      "Committed to tailoring our workflow and prioritizing your unique business needs.",
  },
  {
    id: "post-launch-support",
    side: "right",
    title: "Post-Launch Support",
    description:
      "Continued monitoring, maintenance, and optimization that builds lasting client trust.",
  },
];
