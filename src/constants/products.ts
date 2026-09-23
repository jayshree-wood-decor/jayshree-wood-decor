/**
 * Product catalogue, media and audience data.
 * All images live in /public/images — add a file there and list it here.
 */

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type ProductGroup = {
  title: string;
  items: { name: string; note?: string }[];
};

export type ProductCategory = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  intro: string[];
  groups: ProductGroup[];
  images: SiteImage[];
  /** Optional walkthrough video shown on the category page. */
  video?: { src: string; poster: string; caption: string };
  highlight?: string;
};

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

/** Fluted panel photos that are landscape (1600×1200); the rest are portrait (1200×1600). */
const LANDSCAPE_FLUTED = [2, 4, 6, 7, 9, 11, 12, 13, 14, 15];

export const FLUTED_PANELS: SiteImage[] = Array.from({ length: 30 }, (_, i) => {
  const n = i + 1;
  const landscape = LANDSCAPE_FLUTED.includes(n);
  const id = String(n).padStart(2, "0");
  return {
    src: `/images/fluted/fluted-${id}.jpg`,
    alt: `CNC-routed MDF fluted panel, design ${id}`,
    width: landscape ? 1600 : 1200,
    height: landscape ? 1200 : 1600,
    caption: `Fluted Panel · Design ${id}`,
  };
});

/** Moulding sizes, in the order of the photos in /public/images/mouldings. */
const MOULDING_SIZES = [
  "45 × 18 mm",
  "30 × 18 mm",
  "32 × 12 mm",
  "15 × 12 mm",
  "32 × 18 mm",
  "45 × 18 mm",
  "24 × 12 mm",
  "22 × 12 mm",
  "22 × 12 mm",
  "35 × 18 mm",
  "22 × 12 mm",
  "25 × 25 mm",
  "22 × 18 mm",
];

export const MOULDING_PHOTOS: SiteImage[] = MOULDING_SIZES.map((size, i) => {
  const id = String(i + 1).padStart(2, "0");
  return {
    src: `/images/mouldings/moulding-${id}.jpg`,
    alt: `MDF moulding patti, ${size}`,
    width: 900,
    height: 1200,
    caption: `Moulding Patti · ${size}`,
  };
});

const profile = (
  file: string,
  size: string,
  style: string,
  width: number,
  height: number,
): SiteImage => ({
  src: `/images/profiles/${file}.jpg`,
  alt: `${style} moulding profile, ${size}`,
  width,
  height,
  caption: `${size} · ${style}`,
});

export const MOULDING_PROFILES: SiteImage[] = [
  profile("21-17-corner", "21 × 17 mm", "Corner", 1000, 810),
  profile("22-12-center", "22 × 12 mm", "Center", 1000, 500),
  profile("22-12-corner", "22 × 12 mm", "Corner", 1000, 500),
  profile("22-12-corner-kani", "22 × 12 mm", "Corner Kani", 1000, 500),
  profile("22-12-hr", "22 × 12 mm", "Half Round", 1000, 500),
  profile("22-12-kanigolo", "22 × 12 mm", "Kani Golo", 1000, 500),
  profile("32-12-center", "32 × 12 mm", "Center", 1000, 344),
  profile("32-17-center", "32 × 17 mm", "Center", 1000, 531),
  profile("32-17-corner", "32 × 17 mm", "Corner", 1000, 531),
  profile("32-17-hr", "32 × 17 mm", "Half Round", 1000, 531),
  profile("38-17-corner-kani", "38 × 17 mm", "Corner Kani", 1000, 447),
  profile("45-17-center", "45 × 17 mm", "Center", 1000, 378),
  profile("45-17-corner-1", "45 × 17 mm", "Corner I", 1000, 378),
  profile("45-17-corner-2", "45 × 17 mm", "Corner II", 1000, 378),
  profile("45-17-corner-kani", "45 × 17 mm", "Corner Kani", 1000, 378),
];

export const TIMBER_VIDEO = {
  src: "/video/timber-yard.mp4",
  poster: "/video/timber-yard-poster.jpg",
  caption: "A walk through our timber stock",
};

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "wood-timber",
    name: "Wood & Timber",
    eyebrow: "Our Roots",
    summary:
      "Wood logs, sawn timber and imported hardwoods including teak — supplied wholesale and retail.",
    intro: [
      "Timber is where Jayshree Wood Decor began. For more than 25 years we have sourced, stocked and supplied wood to the trade and to homeowners — from logs and sawn sections to finished wood-related materials.",
      "We continue to build relationships with international suppliers so that our customers have access to quality imported hardwoods and teak alongside regular stock.",
    ],
    groups: [
      {
        title: "Timber Range",
        items: [
          { name: "Wood Logs" },
          { name: "Wholesale Wood", note: "Bulk supply for trade and projects" },
          { name: "Retail Wood-Related Materials" },
          { name: "Imported Hardwoods & Teak" },
          { name: "International Wood Sourcing" },
          { name: "Bidding Patti" },
        ],
      },
    ],
    images: [],
    video: TIMBER_VIDEO,
  },
  {
    slug: "plywood-boards",
    name: "Plywood & Interior Boards",
    eyebrow: "Interior Materials",
    summary:
      "Commercial and ISI-grade plywood, MDF, particle board, block board, flush doors, flexi ply and laminates.",
    intro: [
      "We supply the core boards that the interior and construction industry builds with — from everyday commercial plywood to ISI-marked full-core panels, along with MDF, boards, doors and laminates.",
      "Whether it is a single home interior or a large project, we help you pick the right grade for the application and keep supply consistent.",
    ],
    groups: [
      {
        title: "Plywood",
        items: [
          { name: "Commercial Hardwood Plywood" },
          { name: "South Gurjan Alternate" },
          { name: "Full Core Full Panel", note: "ISI 303" },
          { name: "Red & White Gurjan Face Full Core" },
          { name: "Red & Red Gurjan Face", note: "ISI 710" },
          { name: "Flexi Ply" },
        ],
      },
      {
        title: "Boards, Doors & Surfaces",
        items: [
          { name: "MDF" },
          { name: "Particle Board" },
          { name: "Block Board" },
          { name: "Flush Doors" },
          { name: "Laminates" },
        ],
      },
    ],
    images: [],
  },
  {
    slug: "cnc-manufacturing",
    name: "CNC & Custom Manufacturing",
    eyebrow: "Precision Work",
    summary:
      "2D & 3D CNC designs, fluted panels, door and mandir designs, brackets and customised MDF / wood work.",
    intro: [
      "Our CNC facility turns MDF and wood into precise, repeatable decorative work — fluted wall panels, door designs, mandir designs, brackets, mouldings and more.",
      "Share a drawing, a reference photo or just an idea. We work with you on the design and produce it at the scale you need, from a single piece to project quantities.",
    ],
    groups: [
      {
        title: "CNC Capabilities",
        items: [
          { name: "2D Designs" },
          { name: "3D Designs" },
          { name: "Fluted Panels" },
          { name: "Door Designs" },
          { name: "Mandir Designs" },
          { name: "Decorative Designs" },
          { name: "Brackets" },
          { name: "Mouldings" },
          { name: "Customised MDF / Wood Work" },
        ],
      },
    ],
    images: FLUTED_PANELS,
  },
  {
    slug: "mouldings",
    name: "Teak Wood & MDF Mouldings",
    eyebrow: "Signature Range",
    summary:
      "Decorative, wall, door-frame and profile mouldings in natural teak and precision MDF — including custom profiles.",
    highlight: "Custom Moulding Solutions — From Natural Teak to Precision MDF",
    intro: [
      "Mouldings bring definition to walls, doors, frames and furniture. We produce moulding patti in both solid wood and MDF, in a range of standard profiles and sizes.",
      "Have a design of your own? Send us the requirement — we can reproduce custom profiles in teak or MDF.",
    ],
    groups: [
      {
        title: "Teak Wood Mouldings",
        items: [
          { name: "Decorative Mouldings" },
          { name: "Door / Frame Mouldings" },
          { name: "Wall Mouldings" },
          { name: "Profile Mouldings" },
          { name: "Custom Profiles" },
          { name: "CNC-Designed Mouldings" },
        ],
      },
      {
        title: "MDF Mouldings",
        items: [
          { name: "Fluted Mouldings" },
          { name: "Wall Mouldings" },
          { name: "Decorative Profiles" },
          { name: "Panel Mouldings" },
          { name: "CNC Mouldings" },
          { name: "Custom-Designed Profiles" },
        ],
      },
    ],
    images: MOULDING_PHOTOS,
  },
];

export const getCategory = (slug: string) =>
  PRODUCT_CATEGORIES.find((c) => c.slug === slug);

/** Cover image used on category cards (null → typographic card). */
export const CATEGORY_COVERS: Record<string, string | null> = {
  "wood-timber": TIMBER_VIDEO.poster,
  "plywood-boards": null,
  "cnc-manufacturing": "/images/fluted/fluted-19.jpg",
  mouldings: "/images/mouldings/moulding-06.jpg",
};

/* ------------------------------------------------------------------ */
/* Audiences                                                           */
/* ------------------------------------------------------------------ */

export const AUDIENCES = [
  {
    title: "Builders",
    focus: "Large residential & commercial projects",
    text: "Dependable bulk supply of plywood, boards, doors and timber, planned around your project schedule.",
  },
  {
    title: "Architects",
    focus: "Premium architectural & interior projects",
    text: "Custom CNC work, fluted panels and bespoke moulding profiles that bring your drawings to life.",
  },
  {
    title: "Interior Designers",
    focus: "Plywood, laminates, MDF, wood & custom solutions",
    text: "One partner for materials and made-to-design decorative elements, so every detail matches.",
  },
  {
    title: "Contractors",
    focus: "Project material requirements",
    text: "Straightforward sourcing of the right grades and quantities, with a team that understands site timelines.",
  },
  {
    title: "Furniture Manufacturers",
    focus: "Consistent wood & board requirements",
    text: "Steady, consistent supply of timber, plywood and MDF so your production never waits.",
  },
  {
    title: "Homeowners",
    focus: "Construction, renovation & premium interiors",
    text: "Honest guidance on materials and finishes for your home — whether building new or renovating.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Why choose us / values                                              */
/* ------------------------------------------------------------------ */

export const STRENGTHS = [
  {
    title: "25+ Years of Experience",
    text: "Decades in the wood and interior-material trade mean we know materials, grades and applications inside out.",
  },
  {
    title: "Everything Under One Roof",
    text: "Timber, plywood, boards, laminates, CNC work and mouldings — one supplier for your entire requirement.",
  },
  {
    title: "In-House CNC",
    text: "2D and 3D CNC capability for fluted panels, door and mandir designs, brackets and custom profiles.",
  },
  {
    title: "Made to Your Design",
    text: "Send us a drawing or reference and we will produce it in teak or MDF, in the size you need.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export const GALLERY_TABS = [
  { id: "fluted", label: "Fluted Panels", images: FLUTED_PANELS },
  { id: "mouldings", label: "Moulding Patti", images: MOULDING_PHOTOS },
  { id: "profiles", label: "Moulding Profiles", images: MOULDING_PROFILES },
] as const;
