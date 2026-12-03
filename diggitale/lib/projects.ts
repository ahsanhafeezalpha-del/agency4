export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  url: string;
  tags: string[];
  featured?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  projects: string[];
};

export type CategoryWithProjects = Omit<Category, "projects"> & { projects: Project[] };

export const CATEGORIES: Category[] = [
  {
    slug: "fitness",
    name: "Fitness & Wellness",
    tagline: "Training apps, member platforms and engagement products that keep people moving.",
    projects: ["mindora", "fitnessecenter"],
  },
  {
    slug: "food-beverage",
    name: "Food & Beverage",
    tagline: "Ordering, discovery and delivery experiences for restaurants and brands.",
    projects: ["chinfood", "pizza"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "High-intent property platforms and transaction flows.",
    projects: ["real-estate"],
  },
  {
    slug: "portfolio",
    name: "Personal Portfolio",
    tagline: "Brand-forward portfolio and personal showcase websites.",
    projects: ["personify"],
  },
  {
    slug: "ecommerce",
    name: "E-commerce & Mobile Commerce",
    tagline: "Storefronts, mobile commerce and full buying journeys.",
    projects: ["mobilehub"],
  },
  {
    slug: "education",
    name: "Education & LMS",
    tagline: "Learning platforms and course delivery systems.",
    projects: ["edumarket"],
  },
  {
    slug: "ai-chatbot",
    name: "AI & Conversational",
    tagline: "Chatbots and AI assistants that feel like your brand.",
    projects: ["quickgpt"],
  },
  {
    slug: "entertainment",
    name: "Entertainment & Transport",
    tagline: "Streaming, rides and high-throughput product experiences.",
    projects: ["tunein", "uber"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    tagline: "Health-tech products and care journeys.",
    projects: ["healthharbour"],
  },
  {
    slug: "gaming",
    name: "Gaming",
    tagline: "Games and interactive experiences.",
    projects: ["gemottery"],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "real-estate",
    title: "Real Estate Platform",
    category: "real-estate",
    description:
      "A full-featured real estate experience with property discovery, agent tooling and engagement flows.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234830.png",
    url: "https://real-estate-kappa-gules-83.vercel.app/",
    tags: ["Web App", "Next.js", "Real Estate"],
    featured: true,
  },
  {
    slug: "mindora",
    title: "Mindora",
    category: "fitness",
    description:
      "Fitness-first platform with training, tracking and member engagement.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234803.png",
    url: "https://mindora-ashy.vercel.app/",
    tags: ["Mobile App", "Web", "Fitness"],
    featured: true,
  },
  {
    slug: "fitnessecenter",
    title: "FitnessEcenter",
    category: "fitness",
    description:
      "Second fitness engagement build - coaching, scheduling and progress tracking.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323854/Screenshot_2026-12-03_234932.png",
    url: "https://fitnessecenter.vercel.app/",
    tags: ["Mobile App", "Web", "Fitness"],
  },
  {
    slug: "chinfood",
    title: "Chin Food",
    category: "food-beverage",
    description:
      "Cuisine discovery and ordering experience for a Chinese restaurant brand.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234906.png",
    url: "https://chinfood.vercel.app/",
    tags: ["Web App", "Food & Beverage"],
  },
  {
    slug: "pizza",
    title: "Pizza Studio",
    category: "food-beverage",
    description:
      "Pizza brand experience with menu, ordering and storytelling.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234743.png",
    url: "https://pizza-psi-eight.vercel.app/",
    tags: ["Web App", "Food & Beverage", "Ordering"],
  },
  {
    slug: "personify",
    title: "Personify",
    category: "portfolio",
    description:
      "Personal portfolio experience for a modern creative professional.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234716.png",
    url: "https://personify-seven.vercel.app/",
    tags: ["Portfolio", "Web"],
    featured: true,
  },
  {
    slug: "mobilehub",
    title: "MobileHub",
    category: "ecommerce",
    description:
      "Complete mobile commerce experience with storefront, cart and buying flow.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323855/Screenshot_2026-12-03_234959.png",
    url: "https://mobilehub-nine.vercel.app/",
    tags: ["Mobile Commerce", "E-commerce", "Admin Panel"],
    featured: true,
  },
  {
    slug: "edumarket",
    title: "EduMarket",
    category: "education",
    description:
      "LMS and course marketplace platform for modern learning businesses.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765044833/adrn23zymybkpv1ayb2s.png",
    url: "https://edu-front-end-xi.vercel.app/",
    tags: ["LMS", "Education"],
  },
  {
    slug: "tunein",
    title: "TuneIn",
    category: "entertainment",
    description:
      "Video streaming platform experience with content discovery at scale.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765089485/Screenshot_2025-12-07_113612_qoy8ot.png",
    url: "https://tune-in-frontend.vercel.app/",
    tags: ["Video Streaming", "Frontend"],
  },
  {
    slug: "quickgpt",
    title: "QuickGPT",
    category: "ai-chatbot",
    description:
      "Conversational AI assistant product experience.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1772795753/Screenshot_2026-03-06_161242_d4viu4.png",
    url: "https://complete-quick-gpt.vercel.app/",
    tags: ["AI", "Chatbot"],
  },
  {
    slug: "uber",
    title: "Ride Platform",
    category: "entertainment",
    description:
      "Uber-style ride platform experience - booking, tracking and operations.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765101678/Screenshot_2025-12-07_145908_ljclvd.png",
    url: "https://uber-frontend-navy.vercel.app/",
    tags: ["Ride-Hailing", "Mobility"],
  },
  {
    slug: "healthharbour",
    title: "HealthHarbour",
    category: "healthcare",
    description:
      "Healthcare mobile app experience from concept to release candidate.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/c_crop,w_1080,h_608,ar_16:9/v1765124077/title_w4xblq.jpg",
    url: "https://github.com/AhsanHafeez-dev/HealthHarbour/releases/tag/trial",
    tags: ["Healthcare", "Mobile App"],
  },
  {
    slug: "gemottery",
    title: "Gemottery Wars",
    category: "gaming",
    description:
      "Desktop gaming experience - prototype and gameplay build.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765125510/Screenshot_2025-12-07_213619_ckyldp.png",
    url: "#",
    tags: ["Gaming", "Desktop"],
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProjectsByCategory(slug: string): Project[] {
  const category = getCategory(slug);
  if (!category) return [];
  return category.projects
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}

export function getAllCategoriesWithProjects(): CategoryWithProjects[] {
  return CATEGORIES.map((c) => ({
    ...c,
    projects: c.projects
      .map((slug) => PROJECTS.find((p) => p.slug === slug))
      .filter((p): p is Project => Boolean(p)),
  }));
}
