export type PortfolioProject = {
  slug: string;
  number: string;
  year: number;
  client: string;
  liveUrl: string;
  title: string;
  summary: string;
  /** Base path under /images/work/{slug} */
  assetBase: string;
  logo: string;
  desktop: string;
  cover: string;
  phones: string[];
  gallery: string[];
};

const base = (slug: string) => `/images/work/${slug}`;

function asset(slug: string, file: string) {
  return `${base(slug)}/${file}`;
}

/**
 * Nova Systems client work — exact 7 projects from the portfolio pack.
 * English copy (portfolio language). No invented projects.
 */
export const featuredProjects: PortfolioProject[] = [
  {
    slug: "jawda-delivery",
    number: "01",
    year: 2026,
    client: "JAWDA",
    liveUrl: "https://jawda-delivery.com/",
    title: "Jawda Delivery",
    summary:
      "Delivery connecting customers, restaurants, and couriers.",
    assetBase: base("jawda-delivery"),
    logo: asset("jawda-delivery", "logo.png"),
    desktop: asset("jawda-delivery", "desktop.webp"),
    cover: asset("jawda-delivery", "cover.webp"),
    phones: [
      asset("jawda-delivery", "phone-1.webp"),
      asset("jawda-delivery", "phone-2.webp"),
      asset("jawda-delivery", "phone-3.webp"),
    ],
    gallery: [
      asset("jawda-delivery", "gallery-1.webp"),
      asset("jawda-delivery", "gallery-2.webp"),
    ],
  },
  {
    slug: "weliox",
    number: "02",
    year: 2025,
    client: "weliox",
    liveUrl: "https://weliox.pro/",
    title: "Weliox - B2B SAAS",
    summary: "B2B SaaS for sales, quotes, and invoicing.",
    assetBase: base("weliox"),
    logo: asset("weliox", "logo.png"),
    desktop: asset("weliox", "desktop.webp"),
    cover: asset("weliox", "cover.webp"),
    phones: [],
    gallery: [
      asset("weliox", "gallery-1.webp"),
      asset("weliox", "gallery-2.webp"),
    ],
  },
  {
    slug: "bebe-dome-ecommerce",
    number: "03",
    year: 2025,
    client: "bébéDome",
    liveUrl: "https://bebedome-dz.com/",
    title: "Bébé Dôme",
    summary: "Online shop for baby products.",
    assetBase: base("bebe-dome-ecommerce"),
    logo: asset("bebe-dome-ecommerce", "logo.png"),
    desktop: asset("bebe-dome-ecommerce", "desktop.webp"),
    cover: asset("bebe-dome-ecommerce", "cover.webp"),
    phones: [
      asset("bebe-dome-ecommerce", "phone-1.webp"),
      asset("bebe-dome-ecommerce", "phone-2.webp"),
    ],
    gallery: [
      asset("bebe-dome-ecommerce", "gallery-1.webp"),
      asset("bebe-dome-ecommerce", "gallery-2.webp"),
      asset("bebe-dome-ecommerce", "gallery-3.webp"),
    ],
  },
  {
    slug: "alkama-cars-company",
    number: "04",
    year: 2025,
    client: "Alkama-Cars Company",
    liveUrl: "https://alkama-cars-company.com/",
    title: "Alkama Cars Company",
    summary:
      "Central system for more than 5,000 clients and more than 10 showrooms.",
    assetBase: base("alkama-cars-company"),
    logo: asset("alkama-cars-company", "logo.webp"),
    desktop: asset("alkama-cars-company", "desktop.webp"),
    cover: asset("alkama-cars-company", "cover.webp"),
    phones: [
      asset("alkama-cars-company", "phone-1.webp"),
      asset("alkama-cars-company", "phone-2.webp"),
    ],
    gallery: [
      asset("alkama-cars-company", "gallery-1.webp"),
      asset("alkama-cars-company", "gallery-2.webp"),
    ],
  },
  {
    slug: "zahra-style",
    number: "05",
    year: 2026,
    client: "zahra-style",
    liveUrl: "https://zahra-beauty-production.up.railway.app/",
    title: "Zahra Style",
    summary: "Fashion online store.",
    assetBase: base("zahra-style"),
    logo: asset("zahra-style", "logo.png"),
    desktop: asset("zahra-style", "desktop.webp"),
    cover: asset("zahra-style", "cover.webp"),
    phones: [
      asset("zahra-style", "phone-1.webp"),
      asset("zahra-style", "phone-2.webp"),
    ],
    gallery: [],
  },
  {
    slug: "el-baraka-conseil",
    number: "06",
    year: 2026,
    client: "El-Baraka-Conseille",
    liveUrl: "https://elbarakaconseil.dz/",
    title: "El Baraka Conseil",
    summary:
      "Professional site for a private security company — services and contact.",
    assetBase: base("el-baraka-conseil"),
    logo: asset("el-baraka-conseil", "logo.png"),
    desktop: asset("el-baraka-conseil", "desktop.webp"),
    cover: asset("el-baraka-conseil", "cover.webp"),
    phones: [
      asset("el-baraka-conseil", "phone-1.webp"),
      asset("el-baraka-conseil", "phone-2.webp"),
      asset("el-baraka-conseil", "phone-3.webp"),
    ],
    gallery: [],
  },
  {
    slug: "spike-series",
    number: "07",
    year: 2026,
    client: "spikeseries",
    liveUrl: "https://spikeserieseu.es/",
    title: "Spike Series",
    summary:
      "Esports platform for competitions and the gaming community.",
    assetBase: base("spike-series"),
    logo: asset("spike-series", "logo.png"),
    desktop: asset("spike-series", "desktop.webp"),
    cover: asset("spike-series", "cover.webp"),
    phones: [],
    gallery: [
      asset("spike-series", "gallery-1.webp"),
      asset("spike-series", "gallery-2.webp"),
      asset("spike-series", "gallery-3.webp"),
    ],
  },
];

export function getProject(slug: string) {
  return featuredProjects.find((p) => p.slug === slug);
}
