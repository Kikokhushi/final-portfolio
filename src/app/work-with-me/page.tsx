import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Smiley from "@/components/Smiley";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work together",
  description:
    "Start a project with Khushi — brand identity, digital design and editorial work from Delhi, India.",
};

export default function ContactPage() {
  return (
    <div className="pt-[92px]">
      <section className="shell">
        <div className="mono-label flex items-center justify-between gap-4 border-b border-eastbay/15 pb-4 text-eastbay/55">
          <span>Contact</span>
          <span className="inline-flex items-center gap-2">
            <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-eastbay" />
            {site.availability}
          </span>
        </div>

        <div className="relative mt-10">
          <h1 className="display text-[clamp(2.9rem,9.2vw,8rem)] leading-[0.86]">
            Work
            <br />
            <span className="display-soft">together?</span>
            <Smiley className="absolute right-[4%] top-0 w-[clamp(56px,9vw,120px)] rotate-[8deg]" />
          </h1>
          <p className="mt-8 max-w-[42ch] text-[clamp(1.05rem,1.7vw,1.3rem)] leading-[1.5] text-eastbay/80">
            Tell me what you&apos;re building. If you&apos;re not a fan of forms, send an email — or
            best of all, just get on a call.
          </p>
        </div>

        <div className="mt-12 grid border-y border-eastbay/15 sm:grid-cols-2">
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center justify-between gap-4 border-b border-eastbay/15 py-6 transition-colors hover:text-eastbay-deep sm:border-b-0 sm:border-r sm:pr-8"
          >
            <span>
              <span className="mono-label block text-eastbay/45">Mail us</span>
              <span className="mt-2 block text-[clamp(1.05rem,2vw,1.4rem)]">{site.email}</span>
            </span>
            <svg className="arrow-u h-5 w-5 shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="https://cal.com/khushi/intro"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 py-6 sm:pl-8"
          >
            <span>
              <span className="mono-label block text-eastbay/45">Get on a call</span>
              <span className="mt-2 block text-[clamp(1.05rem,2vw,1.4rem)]">Book 20 minutes</span>
            </span>
            <svg className="arrow-u h-5 w-5 shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>

      <section className="shell mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 className="display-soft text-[clamp(1.6rem,2.8vw,2.1rem)] leading-tight">
            A few details to get started.
          </h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="border border-eastbay/15 p-6">
            <p className="mono-label text-eastbay/45">Good to know</p>
            <ul className="mt-5 space-y-5 text-[1rem] leading-[1.6] text-eastbay/80">
              <li>
                <span className="mono-label block text-eastbay/40">Response time</span>
                Within two working days.
              </li>
              <li>
                <span className="mono-label block text-eastbay/40">Projects</span>
                Brand identity, websites, packaging and print — usually 4–8 weeks.
              </li>
              <li>
                <span className="mono-label block text-eastbay/40">Based in</span>
                Delhi, India — working across time zones.
              </li>
              <li>
                <span className="mono-label block text-eastbay/40">Languages</span>
                {site.languages.join(" · ")}
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="mono-label link-u text-eastbay/70 hover:text-eastbay"
              >
                {social.short}
              </a>
            ))}
          </div>

          <Link href="/about" className="mono-label mt-8 inline-flex items-center gap-2 text-eastbay/50">
            More about the practice <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </section>
    </div>
  );
}