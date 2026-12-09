import Link from "next/link";
import type { Metadata } from "next";
import Smiley from "@/components/Smiley";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const services = [
  {
    title: "Brand identity",
    body: "Naming, marks, type systems, colour, packaging and the guidelines that keep it all together.",
  },
  {
    title: "Digital design",
    body: "Websites and product interfaces designed and built end to end — no handoff gaps, no lorem ipsum at launch.",
  },
  {
    title: "Space & signage",
    body: "Storefronts, wayfinding and environmental graphics that make a physical place feel like the brand.",
  },
  {
    title: "Editorial & print",
    body: "Books, zines, menus and type-led experiments — the slow, tactile side of the practice.",
  },
];

const principles = [
  {
    title: "Small teams, close work",
    body: "You talk to the person doing the work. Fewer layers, faster decisions, better outcomes.",
  },
  {
    title: "Clarity before decoration",
    body: "Every project starts with the plain-language version: who is this for, and why should they care?",
  },
  {
    title: "Built to be used",
    body: "A system is only good if the team can run it without me. Everything ships with instructions.",
  },
];

const languages = [
  { name: "English", greeting: "Hello", note: "First language — writing, research, decks." },
  { name: "Hindi", greeting: "नमस्ते", deva: true, note: "Conversation, copy, and the good swear words." },
  { name: "Punjabi", greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", note: "Home language — family, food, and honesty." },
];

export default function AboutPage() {
  return (
    <div className="pt-[92px]">
      <section className="shell">
        <div className="mono-label flex items-center justify-between gap-4 border-b border-eastbay/15 pb-4 text-eastbay/55">
          <span>About</span>
          <span>Delhi, India — 28.61°N, 77.20°E</span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="display max-w-[18ch] text-[clamp(2.9rem,7.2vw,6rem)] leading-[0.88]">
              Designer.
              <br />
              Delhi-based.
              <br />
              <span className="display-soft">Detail-obsessed.</span>
            </h1>
            <p className="mt-8 max-w-[46ch] text-[clamp(1.1rem,1.7vw,1.4rem)] leading-[1.45] text-eastbay/85">
              I&apos;m Khushi — an independent multidisciplinary designer working with founders and
              small teams on the things a brand needs to exist in the world: an identity, a
              website, a room, a book.
            </p>
          </div>

          <div className="relative lg:col-span-4 lg:col-start-9">
            <div className="relative z-0 border border-eastbay/20 bg-cream p-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-eastbay">
                <div className="absolute inset-x-6 top-6 flex items-center justify-between text-rum/70">
                  <span className="mono-label">Est. 2020</span>
                  <span className="mono-label">Delhi</span>
                </div>
                <span
                  aria-hidden="true"
                  className="display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[9rem] leading-none text-rum"
                >
                  K
                </span>
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-rum/70">
                  <span className="mono-label">Khushi</span>
                  <span className="mono-label">Portfolio / 2026</span>
                </div>
                <div className="grain absolute inset-0 opacity-30" />
              </div>
              <p className="mono-label mt-3 flex justify-between text-eastbay/45">
                <span>Fig. 01 — the designer</span>
                <span>No photo yet</span>
              </p>
            </div>
            <Smiley filled className="absolute -left-7 -top-8 z-20 w-20 -rotate-[9deg] sm:w-24" />
          </div>
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div className="grid gap-10 border-t border-eastbay/15 pt-8 lg:grid-cols-12">
          <p className="mono-label text-eastbay/45 lg:col-span-3">The short version</p>
          <div className="max-w-[62ch] space-y-5 text-[1.02rem] leading-[1.7] text-eastbay/85 sm:text-[1.1rem] lg:col-span-6">
            <p data-reveal suppressHydrationWarning>
              I started in editorial design, fell into identity work, and never really chose one
              lane. Today the practice sits across brands, spaces and stories — three ways of
              asking the same question: what should this feel like?
            </p>
            <p data-reveal suppressHydrationWarning>
              I like projects with a real constraint: a small budget, a strange product, a founder
              with a strong opinion and no time to waste. The work is usually at its best when
              it has to earn its place.
            </p>
            <p data-reveal suppressHydrationWarning>
              When I&apos;m not working, I&apos;m photographing hand-painted signs around Delhi,
              collecting second-hand books, and making chai for people who didn&apos;t ask for it.
            </p>
          </div>
          <div className="lg:col-span-3">
            <div className="border border-eastbay/15 p-4">
              <p className="mono-label text-eastbay/45">Currently</p>
              <p className="mt-2 flex items-start gap-2 text-[0.92rem] leading-snug">
                <span className="blink mt-[0.5em] inline-block h-1.5 w-1.5 flex-none rounded-full bg-eastbay" />
                {site.availability}
              </p>
              <p className="mt-3 text-[0.95rem] text-eastbay/70">Two project slots open for Q1 2026.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-eastbay/15 pb-5">
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.4rem)] leading-none">What I do</h2>
          <p className="mono-label text-eastbay/45">Services — 01 to 04</p>
        </div>
        <div className="grid sm:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={service.title}
              data-reveal suppressHydrationWarning
              className={`group border-b border-eastbay/15 py-8 sm:py-10 ${
                index % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="display-soft text-[clamp(1.5rem,2.6vw,2rem)] leading-none">{service.title}</h3>
                <span className="mono-label text-eastbay/40">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-3 max-w-[38ch] text-[1rem] leading-[1.6] text-eastbay/75">
                {service.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[0.95]">
              Three languages,
              <br />
              one conversation.
            </h2>
            <p className="mt-5 max-w-[34ch] text-[1rem] leading-[1.6] text-eastbay/70">
              I work in English, Hindi and Punjabi — useful when the brief is about a shop in
              Lajpat Nagar, not a brand in a deck.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden border border-eastbay/20 bg-eastbay/20 sm:grid-cols-3 lg:col-span-8">
            {languages.map((language) => (
              <div key={language.name} className="flex flex-col justify-between bg-cream p-5">
                <p className="mono-label text-eastbay/45">{language.name}</p>
                <p
                  className={`mt-10 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight ${
                    language.deva ? "deva" : "display-soft"
                  }`}
                >
                  {language.greeting}
                </p>
                <p className="mt-8 text-[1rem] leading-snug text-eastbay/65">{language.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-eastbay/15 pb-5">
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.4rem)] leading-none">How I work</h2>
          <p className="mono-label text-eastbay/45">Three rules</p>
        </div>
        <div className="grid gap-8 py-10 sm:grid-cols-3">
          {principles.map((principle, index) => (
            <div key={principle.title} data-reveal suppressHydrationWarning>
              <p className="mono-label text-eastbay/40">0{index + 1}</p>
              <h3 className="display-soft mt-3 text-[1.45rem] leading-tight">{principle.title}</h3>
              <p className="mt-3 text-[1rem] leading-[1.6] text-eastbay/70">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-14 sm:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-6 border-y border-eastbay/15 py-8">
          <p className="display-soft text-[clamp(1.4rem,2.6vw,2rem)] leading-snug">
            Want the long version? Let&apos;s get on a call.
          </p>
          <Link
            href="/work-with-me"
            className="mono-label inline-flex items-center gap-3 rounded-full bg-eastbay px-5 py-3 text-rum transition-transform duration-300 hover:-translate-y-0.5"
          >
            Get talking
            <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}