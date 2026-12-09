"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const show = (el: HTMLElement) => {
      if (el.dataset.inReason) return;
      el.dataset.inReason = "reveal";
    };

    const run = () => {
      const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

      if (!("IntersectionObserver" in window)) {
        items.forEach(show);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              show(entry.target as HTMLElement);
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );

      for (const item of items) {
        if (item.dataset.inReason) continue;
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          show(item);
          continue;
        }
        observer.observe(item);
      }
    };

    // Run after paint so hydration has finished before we mutate the DOM.
    const frame = requestAnimationFrame(() => requestAnimationFrame(run));

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}