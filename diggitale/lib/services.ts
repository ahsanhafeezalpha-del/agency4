export type Service = {
  slug: string;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    description:
      "Premium, high-performance web platforms, storefronts and SaaS products built with modern engineering practices.",
  },
  {
    slug: "mobile-development",
    title: "Mobile App Development",
    description:
      "Native-feel iOS and Android experiences with robust backends, payments and admin tooling.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Research, flows and interfaces your users will love — from wireframe to polished design system.",
  },
  {
    slug: "seo",
    title: "SEO",
    description:
      "Technical, content and authority strategies that compound organic search growth over time.",
  },
  {
    slug: "social-media-creative",
    title: "Social Media & Creative",
    description:
      "Scroll-stopping creative, content systems and social strategy that extend your brand.",
  },
  {
    slug: "google-ads-growth",
    title: "Google Ads & Growth",
    description:
      "Search, Shopping and Performance creative that turns ad spend into real pipeline.",
  },
];

export const PROCESS = [
  { step: "01", title: "Discover", description: "Strategy, research and scoping to align on vision, metrics and roadmap." },
  { step: "02", title: "Design", description: "UX flows, visual design and prototyping — validated before a line of code." },
  { step: "03", title: "Build", description: "Senior engineering with weekly demos, QA and performance budgets." },
  { step: "04", title: "Launch & Grow", description: "Ship, measure, optimise — with SEO, creative and paid growth behind it." },
];
