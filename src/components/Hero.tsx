import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="hero-section relative overflow-hidden pt-[68px] sm:pt-[68px]">
      <div className="hero-stage pb-16 lg:pb-0">
        <div className="lg:contents">
          <div
            className="hero-smiley hero-anim mx-auto mt-10 flex aspect-square w-[clamp(58px,9vw,86px)] items-center justify-center lg:mt-0"
            style={{ ["--rise-delay" as string]: "60ms" }}
          >
            <Image
              src="/images/hero-portrait.png"
              alt="Pencil portrait of Khushi"
              width={829}
              height={951}
              priority
              className="h-full w-auto max-w-full object-contain"
            />
          </div>

          <h1 className="display mt-6 lg:mt-0">
            <span
              className="hero-line hero-line-1 hero-anim"
              style={{ ["--rise-delay" as string]: "120ms" }}
            >
              <span className="hero-stretch-1">Multidimensional</span>
            </span>
            <span
              className="hero-line hero-line-2 hero-anim"
              style={{ ["--rise-delay" as string]: "200ms" }}
            >
              <span className="hero-stretch inline-block origin-top-left">
                designer
              </span>
            </span>
          </h1>

          <Link
            href="/work-with-me"
            className="hero-note hero-anim mx-auto mt-6 block w-fit border-b border-eastbay/60 pb-1 text-center transition-colors hover:text-eastbay-deep lg:mx-0 lg:mt-0 lg:text-left"
            style={{ ["--rise-delay" as string]: "300ms" }}
          >
            Taking up
            <br />
            projects
          </Link>

          <p
            className="hero-copy hero-anim mx-auto mt-6 max-w-[32ch] text-center"
            style={{ ["--rise-delay" as string]: "260ms" }}
          >
            Designing brands, spaces and stories for people building what comes
            next — an independent practice based in {site.location}.
          </p>

          <nav
            aria-label="Practice areas"
            className="hero-cats mt-12 flex flex-col items-center gap-4 border-t border-eastbay/15 pt-8 lg:mt-0 lg:flex-row lg:items-center lg:justify-between lg:border-0 lg:pt-0"
          >
            {site.categories.slice(0, 1).map((category, index) => (
              <Link
                key={category.label}
                href={category.href}
                data-reveal suppressHydrationWarning
                style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                className="hero-cat display order-none flex items-baseline gap-3"
              >
                <span className="hero-cat-letter mono-label opacity-60">
                  {category.letter}
                </span>
                <span>{category.label}</span>
              </Link>
            ))}

            <div
              className="hero-tv hero-anim order-first -mt-4 w-full max-w-[440px] pb-6 sm:max-w-[480px] lg:-mt-0 lg:order-none lg:max-w-none lg:pb-0"
              style={{ ["--rise-delay" as string]: "260ms" }}
            >
              <div data-parallax="0.035" suppressHydrationWarning className="camera-flip">
                <div className="camera-flip-inner">
                  <Image
                    src="/images/camera-hero.png"
                    alt="Khushi's Canon compact camera"
                    width={1024}
                    height={676}
                    priority
                    className="h-auto w-full select-none"
                  />
                </div>
              </div>
            </div>

            {site.categories.slice(1).map((category, index) => (
              <Link
                key={category.label}
                href={category.href}
                data-reveal suppressHydrationWarning
                style={{ ["--reveal-delay" as string]: `${(index + 1) * 90}ms` }}
                className="hero-cat display order-none flex items-baseline gap-3"
              >
                <span className="hero-cat-letter mono-label opacity-60">
                  {category.letter}
                </span>
                <span>{category.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}