"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/* The reference ships the five project "stamps" as flat images pinned over a
   full-bleed sky plate. They do not sit still: each one starts stacked dead
   centre and slides out to its slot as the section pins. Measured off the
   live site at 1882 x 960: the fan-out starts the moment the plate sticks and
   finishes 1200px of scroll later, perfectly linear.

   Two arrangements exist, both measured:
   >= 1440px  single row, 264px stamps on a 280px pitch (74px centre offsets)
   <  1440px  3 over 2 constellation, 222 x 276, offsets +-240 / +-120 x, +-150 y */
const stamps = [
  {
    slug: "era-of-no-code",
    src: "/images/era-of-no-code.png",
    alt: "Era of No Code — merch design for a no-code studio",
    cls: "stamp--era",
  },
  {
    slug: "into-design",
    src: "/images/into-design.png",
    alt: "Into Design — website design and development",
    cls: "stamp--into",
  },
  {
    slug: "juspay",
    src: "/images/juspay.png",
    alt: "Juspay — product design across everything under the sun",
    cls: "stamp--juspay",
  },
  {
    slug: "smartbeans",
    src: "/images/smartbeans.png",
    alt: "Smartbeans — visual identity and website",
    cls: "stamp--smartbeans",
  },
  {
    slug: "chai-and-toast",
    src: "/images/chai-toast.png",
    alt: "Chai & Toast — creative direction for a food brand",
    cls: "stamp--chai",
  },
];

const SPREAD_PX = 1200;

export default function WorkSection() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let start = 0;
    let frame = 0;

    const measure = () => {
      start = scene.getBoundingClientRect().top + window.scrollY;
    };

    const apply = () => {
      frame = 0;
      const y = window.scrollY;
      const p = Math.min(1, Math.max(0, (y - start) / SPREAD_PX));
      scene.style.setProperty("--p", p.toFixed(4));

      // Header flips to cream while the sky plate is behind it.
      const rect = scene.getBoundingClientRect();
      const overSky = rect.top <= 34 && rect.bottom >= 34;
      const root = document.documentElement;
      if (overSky && root.dataset.sky !== "1") root.dataset.sky = "1";
      if (!overSky && root.dataset.sky) delete root.dataset.sky;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    measure();
    apply();

    const onResize = () => {
      measure();
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      delete document.documentElement.dataset.sky;
    };
  }, []);

  return (
    <section id="work" className="scroll-mt-20">
      <h2 className="sr-only">Selected work</h2>
      <div className="stamp-scene" ref={sceneRef}>
        <div className="stamp-pin">
          <img src="/images/sky.jpg" alt="" aria-hidden="true" className="stamp-sky" />
          <div className="stamp-stage">
            {stamps.map((stamp, index) => (
              <Link
                key={stamp.slug}
                href={`/work/${stamp.slug}`}
                aria-label={stamp.alt}
                className={`stamp-item ${stamp.cls}`}
                style={{ ["--i" as string]: index }}
              >
                <img
                  src={stamp.src}
                  alt=""
                  aria-hidden="true"
                  className="stamp-img"
                  draggable={false}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}