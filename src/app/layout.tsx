import type { Metadata, Viewport } from "next";
import { Caveat, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Grain from "@/components/Grain";
import Intro from "@/components/Intro";
import ParallaxScroll from "@/components/ParallaxScroll";
import RevealOnScroll from "@/components/RevealOnScroll";
import SmoothScroll from "@/components/SmoothScroll";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khushi.design"),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Khushi",
    "designer",
    "Delhi",
    "brand identity",
    "spatial design",
    "editorial design",
    "portfolio",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f1",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${devanagari.variable}`}
    >
      <body>

        <a
          href="#main"
          className="mono-label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-eastbay focus:px-4 focus:py-2 focus:text-rum"
        >
          Skip to content
        </a>
        <Intro />
        <Cursor />
        <SmoothScroll />
        <RevealOnScroll />
        <ParallaxScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Grain />
      </body>
    </html>
  );
}