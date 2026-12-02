export interface NavMenuItemData {
  title: string;
  description?: string;
  href: string;
  icon:
  | "code"
  | "smartphone"
  | "search"
  | "megaphone"
  | "palette"
  | "bot"
  | "cloud"
  | "users"
  | "rocket"
  | "store"
  | "shopping-bag"
  | "building"
  | "layers"
  | "briefcase";
  tag?: string;
}

export interface NavMenuGroup {
  heading: string;
  items: NavMenuItemData[];
  columns?: 1 | 2;
  spotlightTitle?: string;
  spotlightDescription?: string;
  spotlightBadge?: string;
  spotlightCtaLabel?: string;
  spotlightTopic?: string;
  footerLabel?: string;
  footerHref?: string;
}

export interface SocialLink {
  id: "linkedin" | "x" | "instagram" | "facebook" | "youtube";
  label: string;
  href: string;
  hoverColorClass: string;
}

export const BRAND_INFO = {
  name: "Nexvion Technologies",
  shortName: "Nexvion",
  shortMark: "N",
  slogan: "Innovating Technology. Accelerating Growth.",
  tagline: "Software Development & Digital Marketing",
  email: "admin@nexviontechnology.com",
  phone: "+91 74287 30894",
  whatsappNumber: "917428730894",
  address: "Silver Stone, Katargam, Surat, Gujarat, India",

  whatsappMessage:
    "Hello Nexvion Technologies, I would like to discuss a project.",
  rating: "4.9 / 5.0",
  reviewSource: "Clutch · 95+ Verified Client Reviews",
  badgeLabel: "International Delivery",
  badgeDetail: "Software, Web, SEO & Digital Growth Partner",
  offices: [
    {
      city: "Surat HQ",
      region: "Silver Stone, Katargam, Surat, Gujarat, India",
    },
    {
      city: "Global Remote",
      region: "Collaborating across US, UK, Europe & APAC",
    },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://facebook.com",
    hoverColorClass:
      "hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white",
  },
  {
    id: "x",
    label: "Twitter / X",
    href: "https://x.com",
    hoverColorClass:
      "hover:bg-foreground hover:border-foreground hover:text-background",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com",
    hoverColorClass:
      "hover:bg-[#E4405F] hover:border-[#E4405F] hover:text-white",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com",
    hoverColorClass:
      "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://youtube.com",
    hoverColorClass:
      "hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white",
  },
];

export const HEADER_ANCHOR_LINKS = [
  { label: "Case Studies", href: "#work" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const MOBILE_NAV_LINKS = [
  { label: "Services & Capabilities", href: "#services" },
  { label: "Business Solutions", href: "#solutions" },
  { label: "Featured Case Studies", href: "#work" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Delivery Process", href: "#process" },
  { label: "Testimonials & FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_CAPABILITIES = [
  { label: "Web Development", href: "#services" },
  { label: "Software & Apps", href: "#services" },
  { label: "SEO & Digital Marketing", href: "#services" },
  { label: "UI/UX & E-commerce", href: "#services" },
  { label: "AI & Cloud Solutions", href: "#services" },
];

export const FOOTER_ENGAGEMENT = [
  { label: "Business Solutions", href: "#solutions" },
  { label: "Case Studies", href: "#work" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Delivery Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_METRICS = [
  { value: "100+", label: "Projects Delivered" },
  { value: "10+", label: "Engineers & Designers" },
  { value: "94%", label: "Client Retention Rate" },
  { value: "12+", label: "Years Industry Experience" },
];

export const CLIENT_LOGOS = [
  { mark: "F", name: "FinPulse" },
  { mark: "A", name: "AuraCommerce" },
  { mark: "N", name: "Nextwave Pay" },
  { mark: "K", name: "Kinetix Cloud" },
  { mark: "M", name: "MedSync Health" },
  { mark: "S", name: "SmartLogistics" },
];

export const SERVICES_MENU: NavMenuGroup = {
  heading: "Core Digital Services",
  columns: 2,
  items: [
    {
      title: "Web Development",
      href: "#services",
      icon: "code",
    },
    {
      title: "Software & Apps",
      href: "#services",
      icon: "smartphone",
    },
    {
      title: "SEO Services",
      href: "#services",
      icon: "search",
    },
    {
      title: "Digital Marketing",
      href: "#services",
      icon: "megaphone",
    },
    {
      title: "UI/UX & Branding",
      href: "#services",
      icon: "palette",
    },
    {
      title: "E-commerce Solutions",
      href: "#services",
      icon: "shopping-bag",
    },
    {
      title: "AI & Automation",
      href: "#services",
      icon: "bot",
    },
    {
      title: "Cloud & IT Solutions",
      href: "#services",
      icon: "cloud",
    },
  ],
};

export const SOLUTIONS_MENU: NavMenuGroup = {
  heading: "Business Solutions",
  items: [
    {
      title: "Solutions for Startups",
      href: "#solutions",
      icon: "rocket",
    },
    {
      title: "Solutions for Small Businesses",
      href: "#solutions",
      icon: "store",
    },
    {
      title: "Solutions for E-commerce Businesses",
      href: "#solutions",
      icon: "shopping-bag",
    },
    {
      title: "Enterprise Solutions",
      href: "#solutions",
      icon: "building",
    },
  ],
};
