import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="hero-section relative overflow-hidden">
      <div className="hero-stage">
        <div
          className="hero-portrait hero-anim"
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

        <h1 className="hero-title display">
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
            <span className="hero-stretch inline-block">designer</span>
          </span>
        </h1>

        <Link
          href="/work-with-me"
          className="hero-note hero-anim"
          style={{ ["--rise-delay" as string]: "300ms" }}
        >
          Taking up
          <br />
          projects
        </Link>

        <p
          className="hero-copy hero-anim"
          style={{ ["--rise-delay" as string]: "260ms" }}
        >
          Designing digital products, brands and stories for people building
          what comes next — an independent UI/UX practice based in{" "}
          {site.location}.
        </p>

        <div
          className="hero-tv hero-anim"
          style={{ ["--rise-delay" as string]: "360ms" }}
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

        <p className="hero-scroll-mirror" aria-hidden="true">
          <span className="mono-label">Scroll to explore</span>
        </p>

        <nav aria-label="Practice areas" className="hero-cats">
          {site.categories.map((category, index) => (
            <Link
              key={category.label}
              href={category.href}
              data-reveal
              suppressHydrationWarning
              style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
              className="hero-cat display"
            >
              <span className="hero-cat-letter mono-label">{category.letter}</span>
              <span className="hero-cat-word">{category.label}</span>
            </Link>
          ))}
        </nav>

        <div
          className="hero-scroll hero-anim"
          style={{ ["--rise-delay" as string]: "520ms" }}
          aria-hidden="true"
        >
          <span className="hero-scroll-label mono-label">Scroll to explore</span>
          <span className="hero-scroll-dots">
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className="hero-scroll-dot" />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}