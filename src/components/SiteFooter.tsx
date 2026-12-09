import Link from "next/link";
import GetTalking from "@/components/GetTalking";
import { site } from "@/lib/site";

const Arrow = () => (
  <svg className="ml-1 inline-block h-[0.72em] w-[0.72em]" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M3 9 9 3M9 3H4.2M9 3v4.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function SiteFooter() {
  return (
    <footer className="relative" id="contact">
      <div className="shell">
        <p
          data-reveal
          suppressHydrationWarning
          className="display-book footer-cta mx-auto max-w-[600px] text-center text-[clamp(1.35rem,2.5vw,2rem)] tracking-[-0.04em] text-eastbay"
        >
          Partnering with ambitious founders to
          <br />
          design everything you need to move fast,
          <br />
          look legit, and drive revenue.
        </p>

        <div data-reveal suppressHydrationWarning className="mt-8 flex justify-center">
          <GetTalking />
        </div>

        <Link
          href="/work-with-me"
          aria-label="Build together? Get in touch"
          className="group footer-cta-big mt-14 block text-center sm:mt-16"
        >
          <span
            data-reveal
            suppressHydrationWarning
            className="display-book hero-line-cta block text-[clamp(3.2rem,12.95vw,11rem)] leading-[1.2] tracking-[-0.04em] transition-colors duration-500 group-hover:text-eastbay-deep"
          >
            build together?
          </span>
        </Link>

        <div className="mono-label footer-base mt-24 flex flex-wrap items-start justify-between gap-8 text-[16px] text-eastbay sm:mt-32">
          <div>
            <p className="hand text-[28px] normal-case leading-none tracking-[-0.04em]">
              {site.name}
            </p>
            <p className="mt-6 uppercase">© {site.year}</p>
          </div>

          <ul className="grid grid-cols-2 gap-x-12 gap-y-6 text-right sm:gap-x-20">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center uppercase transition-opacity hover:opacity-70"
                >
                  {social.short}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}