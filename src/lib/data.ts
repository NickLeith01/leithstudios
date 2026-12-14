export type WorkCategory = "interiors" | "brand" | "digital";

export type Project = {
  slug: string;
  title: string;
  shortTitle?: string;
  category: WorkCategory;
  categories: WorkCategory[];
  description: string;
  summary: string;
  services: string[];
  accent: string;
  placeholder: string;
  featured?: boolean;
  gridSpan?: "third" | "two-thirds" | "full";
};

export const clients = [
  "Guinness",
  "Google",
  "Disney",
  "Shiseido",
  "Adidas",
  "Nike",
  "JD Sports",
  "Molton Brown",
  "Twinings",
  "Primark",
  "Chloé",
  "H&M",
  "Next",
  "Lululemon",
  "Victorinox",
  "Boss",
  "Boots",
  "Volkswagen",
  "M&S",
  "Samsung",
] as const;

export const workCategories: {
  id: WorkCategory;
  label: string;
  blurb: string;
  services: string[];
}[] = [
  {
    id: "interiors",
    label: "Interiors",
    blurb:
      "Retail design and service environments that turn brand strategy into space people want to spend time in.",
    services: [
      "Retail design and service environments",
      "Format strategy and adaptation",
      "Spatial storytelling",
      "Fixture and finish systems",
    ],
  },
  {
    id: "brand",
    label: "Brand",
    blurb:
      "Identity systems, art direction and brand worlds built for retail, service and culture.",
    services: [
      "Brand identity",
      "Art direction",
      "Campaign platforms",
      "Guidelines and toolkits",
    ],
  },
  {
    id: "digital",
    label: "Digital",
    blurb:
      "Product, UX and digital experiences that connect the physical brand to everyday screens.",
    services: [
      "Product and UX design",
      "Digital brand systems",
      "Campaign microsites",
      "App and service design",
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    body: "Research and immersion — understanding the brand, audience, commercial brief and context.",
  },
  {
    number: "02",
    title: "Strategy",
    body: "Commercial objectives and creative platforms that give the work a clear spine.",
  },
  {
    number: "03",
    title: "Concept",
    body: "Visualising ideas across touchpoints — space, brand and digital — before committing.",
  },
  {
    number: "04",
    title: "Refinement",
    body: "Feedback loops and development until the direction is sharp and buildable.",
  },
  {
    number: "05",
    title: "Implementation",
    body: "Technical delivery and production across environments, assets and platforms.",
  },
  {
    number: "06",
    title: "Review",
    body: "Performance measurement, learnings and planning for what comes next.",
  },
] as const;

export const projects: Project[] = [
  {
    slug: "swiss",
    title: "Swiss",
    shortTitle: "Swiss",
    category: "interiors",
    categories: ["interiors", "brand", "digital"],
    description:
      "Retail design and service environments for a landmark Swiss brand activation.",
    summary:
      "An exhibition and retail environment exploring Swiss craft, precision and service — from format strategy through spatial storytelling to digital touchpoints on the floor.",
    services: [
      "Retail design and service environments",
      "Format strategy and adaptation",
      "Spatial storytelling",
      "Digital in-store experience",
    ],
    accent: "#E31C23",
    placeholder: "swiss",
    featured: true,
    gridSpan: "third",
  },
  {
    slug: "tira",
    title: "Tira",
    category: "brand",
    categories: ["brand"],
    description:
      "Brand identity and photoshoot art direction for the Latin American beauty brand.",
    summary:
      "A complete identity system and campaign art direction for a beauty brand entering new markets — packaging language, photography and digital toolkit.",
    services: [
      "Brand identity",
      "Art direction",
      "Photography direction",
      "Campaign toolkit",
    ],
    accent: "#C45C8A",
    placeholder: "tira",
    gridSpan: "third",
  },
  {
    slug: "clubcard",
    title: "Clubcard",
    category: "digital",
    categories: ["digital", "brand"],
    description:
      "Digital product design for a retail loyalty experience across app and in-store.",
    summary:
      "UX and interface design for a loyalty product that bridges store and phone — clear hierarchy, reward moments and a brand system built for high-frequency use.",
    services: [
      "Product and UX design",
      "Interface systems",
      "Prototype and testing",
      "Digital brand adaptation",
    ],
    accent: "#00539F",
    placeholder: "clubcard",
    featured: true,
    gridSpan: "third",
  },
  {
    slug: "victorinox-flagship",
    title: "Victorinox Flagship",
    category: "interiors",
    categories: ["interiors", "brand"],
    description:
      "Flagship retail concept balancing heritage craft with contemporary service design.",
    summary:
      "A flagship interior that stages product as craft — red field, cross mark and material detail — while supporting modern retail operations.",
    services: [
      "Flagship concept",
      "Material and finish language",
      "Service journey mapping",
      "Visual merchandising system",
    ],
    accent: "#B91C1C",
    placeholder: "flagship",
    gridSpan: "two-thirds",
  },
  {
    slug: "blue-grid",
    title: "Blue Grid",
    category: "brand",
    categories: ["brand", "digital"],
    description:
      "Modular brand system and motion language for a global sportswear platform.",
    summary:
      "A geometric brand world built for scale — identity, motion and digital templates that stay sharp from stadium to screen.",
    services: [
      "Visual identity",
      "Motion principles",
      "Digital templates",
      "Guidelines",
    ],
    accent: "#1E3A8A",
    placeholder: "blue-grid",
    gridSpan: "third",
  },
  {
    slug: "primark-format",
    title: "Primark Format",
    category: "interiors",
    categories: ["interiors"],
    description:
      "Scalable store format strategy for high-street retail environments.",
    summary:
      "A format toolkit designed for roll-out — clear zones, flexible fixtures and a brand presence that survives real-world retail pressure.",
    services: [
      "Format strategy",
      "Zoning and circulation",
      "Fixture system",
      "Roll-out documentation",
    ],
    accent: "#0F766E",
    placeholder: "primark",
    gridSpan: "third",
  },
  {
    slug: "molton-brown",
    title: "Molton Brown",
    category: "brand",
    categories: ["brand", "interiors"],
    description:
      "Sensory brand experience spanning packaging language and retail theatre.",
    summary:
      "Brand and spatial storytelling for a fragrance and bath house world — from bottle to counter to room.",
    services: [
      "Brand experience",
      "Packaging direction",
      "Counter and fixture design",
      "Campaign support",
    ],
    accent: "#4A3728",
    placeholder: "molton",
    gridSpan: "third",
  },
  {
    slug: "samsung-experience",
    title: "Samsung Experience",
    category: "digital",
    categories: ["digital", "interiors"],
    description:
      "Interactive digital layer for a consumer electronics brand experience.",
    summary:
      "Digital content and interaction design that turns a product floor into a guided, memorable visit.",
    services: [
      "Experience design",
      "Interactive content",
      "UI systems",
      "Installation coordination",
    ],
    accent: "#1428A0",
    placeholder: "samsung",
    gridSpan: "third",
  },
  {
    slug: "lululemon-studio",
    title: "Lululemon Studio",
    category: "interiors",
    categories: ["interiors", "brand"],
    description:
      "Studio and retail hybrid space designed around community and movement.",
    summary:
      "An interiors concept where training, community and product sit in one coherent brand environment.",
    services: [
      "Hybrid space concept",
      "Community journey",
      "Material palette",
      "Brand integration",
    ],
    accent: "#D41C5C",
    placeholder: "lulu",
    gridSpan: "two-thirds",
  },
  {
    slug: "h-and-m-digital",
    title: "H&M Digital",
    category: "digital",
    categories: ["digital"],
    description:
      "Campaign microsite and digital toolkit for a seasonal fashion drop.",
    summary:
      "A fast, on-brand digital surface for seasonal storytelling — responsive layouts, motion and asset system.",
    services: [
      "Microsite design",
      "Motion design",
      "Asset toolkit",
      "Front-end art direction",
    ],
    accent: "#E50010",
    placeholder: "hm",
    gridSpan: "third",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: WorkCategory) {
  return projects.filter((p) => p.categories.includes(category));
}

export function categoryLabel(id: WorkCategory) {
  return workCategories.find((c) => c.id === id)?.label ?? id;
}
