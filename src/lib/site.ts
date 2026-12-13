export const site = {
  name: "Khushi",
  role: "Multidimensional designer",
  tagline: "Brands, spaces and stories.",
  description:
    "Khushi is a multidimensional designer based in Delhi, India. A curated mix of brand identities, digital design and experiments — crafted with clarity and taste.",
  location: "Delhi, India",
  email: "hello@khushi.design",
  year: "2026",
  availability: "Taking up projects",
  studioLine:
    "Working independently with founders and small teams on identity, space and editorial work.",
  languages: ["English", "Hindi", "Punjabi"],
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/work-with-me" },
  ],
  socials: [
    { label: "Email", short: "EMAIL", href: "mailto:hello@khushi.design" },
    { label: "LinkedIn", short: "LINKEDIN", href: "https://www.linkedin.com/in/khushi" },
    { label: "Twitter", short: "TWITTER", href: "https://x.com/khushi" },
    { label: "Instagram", short: "INSTAGRAM", href: "https://www.instagram.com/khushi" },
  ],
  categories: [
    { letter: "A", label: "Interfaces", href: "/#work", note: "Digital products, UI/UX, front-end" },
    { letter: "B", label: "Brands", href: "/#work", note: "Identity, packaging, art direction" },
    { letter: "C", label: "Stories", href: "/#work", note: "Editorial, type, experiments" },
  ],
} as const;

export type Site = typeof site;