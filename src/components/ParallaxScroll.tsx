"use client";

import { useEffect } from "react";

export default function ParallaxScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    if (!nodes.length) return;

    let frame = 0;

    const update = () => {
      const viewport = window.innerHeight;
      for (const node of nodes) {
        const speed = Number(node.dataset.parallax) || 0.08;
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > viewport + 200) continue;
        const offset = rect.top + rect.height / 2 - viewport / 2;
        node.style.transform = `translate3d(0, ${(-offset * speed).toFixed(2)}px, 0)`;
      }
      frame = 0;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}