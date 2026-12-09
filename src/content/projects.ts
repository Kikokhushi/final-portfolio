export type ProjectCategory = "Brands" | "Spaces" | "Stories";
export type ArtworkName = "nukkad" | "mitti" | "sunbeam" | "chai" | "typewalk";

export type ProjectSection = {
  heading: string;
  body: string;
  caption?: string;
  artwork?: ArtworkName;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  duration: string;
  client: string;
  scope: string;
  intro: string;
  hindi: string;
  accent: string;
  artwork: ArtworkName;
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "nukkad",
    title: "Nukkad",
    subtitle: "A streetwear label for the corner-shop generation",
    category: "Brands",
    tags: ["Brand identity", "Packaging"],
    year: "2025",
    duration: "4W",
    client: "Nukkad Supply Co.",
    scope: "Identity, packaging, art direction",
    intro:
      "Nukkad means the corner — the tea stall, the barber, the spot everyone drifts back to. We built an identity that borrows its grammar from hand-painted shop signs and sells it to a generation raised online.",
    hindi: "नुक्कड़",
    accent: "#750505",
    artwork: "nukkad",
    sections: [
      {
        heading: "A signboard system, not a logo",
        body:
          "The mark is deliberately imperfect: a carrier for whichever shop, street or drop it sits on. We built a kit of painted panels, price-tag type and torn-tape edges so the brand could be assembled like a cart rather than applied like a sticker.",
        caption: "Identity system — mark, panels, sign painting",
      },
      {
        heading: "Every drop is a shop",
        body:
          "Each release gets its own signboard, palette and price tag, but they all share the same skeleton. Customers started photographing the packaging on street corners, which is exactly the free distribution the identity was designed for.",
        artwork: "nukkad",
        caption: "Drop 02 — packaging and hangtags",
      },
      {
        heading: "Making it stick",
        body:
          "A practical type and colour guide let the two-person team produce everything in-house: labels, zines, tote prints and the shopfront for their first physical store in Lajpat Nagar.",
        caption: "Guidelines and storefront application",
      },
    ],
  },
  {
    slug: "mitti",
    title: "Mitti",
    subtitle: "Ceramics from the banks of the Yamuna",
    category: "Brands",
    tags: ["Identity", "Packaging", "Photography"],
    year: "2025",
    duration: "3W",
    client: "Mitti Studio",
    scope: "Identity, packaging, product photography",
    intro:
      "Mitti is a two-potter studio making quiet, heavy objects. The identity had to feel made by hand without pretending to be rustic — warm, exact and a little uneven, like the work itself.",
    hindi: "मिट्टी",
    accent: "#c98f84",
    artwork: "mitti",
    sections: [
      {
        heading: "Reading the clay",
        body:
          "We started with the studio kiln log — glaze notes, firing numbers, thumbprints in the margins — and turned that record into the visual language. Labels are printed with a single terracotta ink on uncoated board, so no two boxes absorb it the same way.",
        caption: "Logbook studies and label tests",
      },
      {
        heading: "Photography as a texture",
        body:
          "Product images are lit hard and cropped close, showing the grit and the pooling glaze instead of hiding it. The same frames get reused for the website, the market stall and the wholesale catalogue.",
        artwork: "mitti",
        caption: "Studio photography direction",
      },
      {
        heading: "A shelf that sells itself",
        body:
          "The final packaging stacks flat, ships cheap, and looks unmistakably like the studio from three metres away — the only requirement the founders cared about.",
        caption: "Packaging and retail shelf",
      },
    ],
  },
  {
    slug: "sunbeam",
    title: "Sunbeam",
    subtitle: "A workspace that behaves like daylight",
    category: "Spaces",
    tags: ["Spatial identity", "Signage", "Wayfinding"],
    year: "2024",
    duration: "6W",
    client: "Sunbeam Studios",
    scope: "Spatial identity, signage, wayfinding",
    intro:
      "Sunbeam is a 9,000 sq ft studio in Okhla built inside an old printing press. The brief was simple: make people feel the sun move through the building, and make the building easy to navigate at 9am with a coffee in hand.",
    hindi: "धूप",
    accent: "#f6e5e0",
    artwork: "sunbeam",
    sections: [
      {
        heading: "Drawing with light",
        body:
          "Every corridor is mapped to the hour it catches the sun. Numbers, floor markers and room names are cut in the same arch shape as the press windows, so the wayfinding looks grown-into the architecture rather than added later.",
        caption: "Arch studies and floor markers",
      },
      {
        heading: "Signage that ages well",
        body:
          "We used enamel-coated steel and screen-printed vinyl — materials that scuff honestly and can be replaced one panel at a time. The system runs on two sizes and one typeface, which keeps maintenance cheap and fast.",
        artwork: "sunbeam",
        caption: "Enamel signage prototypes",
      },
      {
        heading: "A working manual",
        body:
          "The handover was a 12-page document the facilities team could actually use: placement rules, mounting heights, supplier contacts and a printable template for temporary notices.",
        caption: "Wayfinding manual",
      },
    ],
  },
  {
    slug: "chai-and-chrome",
    title: "Chai & Chrome",
    subtitle: "An independent magazine on India’s internet",
    category: "Stories",
    tags: ["Editorial", "Typography", "Print"],
    year: "2024",
    duration: "2W",
    client: "Chai & Chrome",
    scope: "Editorial design, type system, print production",
    intro:
      "A 96-page first issue about the people building the Indian internet from small towns. The design had to hold long-form reporting, screenshots, memes and a deadly serious print schedule.",
    hindi: "चाय",
    accent: "#8a1414",
    artwork: "chai",
    sections: [
      {
        heading: "A grid for two languages",
        body:
          "The magazine runs English and Hindi side by side, occasionally in the same spread. We built a six-column grid with a bilingual type pairing that keeps Devanagari at the same visual weight as the Latin text instead of shrinking it into a caption.",
        caption: "Bilingual grid and type pairing",
      },
      {
        heading: "Screens as pages",
        body:
          "Screenshots are treated as full-bleed evidence, never as decoration. Each one is printed in a single ink so the book stays affordable, with a small red index mark tying it back to the reporting.",
        artwork: "chai",
        caption: "Feature spread — server rooms of Jaipur",
      },
      {
        heading: "Shipping on time",
        body:
          "A 4-colour, 96-page book on a two-week schedule meant ruthlessly simple specs. The issue sold out its first print run of 1,500 copies in eleven days.",
        caption: "Issue 01 — print and launch",
      },
    ],
  },
  {
    slug: "delhi-type-walk",
    title: "Delhi Type Walk",
    subtitle: "A self-initiated survey of shopfront lettering",
    category: "Stories",
    tags: ["Type", "Research", "Wayfinding"],
    year: "2026",
    duration: "8W",
    client: "Self-initiated",
    scope: "Research, type design, map, publication",
    intro:
      "Four weekends, eleven neighbourhoods, and 400 photographs of hand-painted signs. Delhi Type Walk turns the city’s shopfront lettering into a printed map and a small display typeface drawn from the same brush.",
    hindi: "दिल्ली",
    accent: "#560303",
    artwork: "typewalk",
    sections: [
      {
        heading: "Collecting the alphabet",
        body:
          "I photographed signwriters at work in Sadar Bazaar, Chawri Bazaar and Laxmi Nagar, then redrew the recurring strokes: the flat-topped A, the looped G, the way a hurried painter joins two letters with one pull.",
        caption: "Field notes and letter tracings",
      },
      {
        heading: "A typeface with a walk",
        body:
          "The resulting display face is intentionally narrow and slightly tilted, made for signboards and posters rather than paragraphs. It ships with a set of ligatures pulled straight from the photographs.",
        artwork: "typewalk",
        caption: "Delhi Type Walk — specimen",
      },
      {
        heading: "The fold-out map",
        body:
          "The final piece is a risograph fold-out: a walking route through five markets, marked with the shops whose signs were used, plus a short guide to the painters still working in them.",
        caption: "Risograph fold-out map",
      },
    ],
  },
];

export const categories: ProjectCategory[] = ["Brands", "Spaces", "Stories"];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}