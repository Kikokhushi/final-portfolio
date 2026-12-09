"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;
    setEnabled(true);

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let vx = 0;
    let vy = 0;

    // Spring-ish follow: the reference trails the pointer and settles with a
    // slight overshoot instead of tracking 1:1.
    const render = () => {
      vx = (vx + (tx - x) * 0.16) * 0.72;
      vy = (vy + (ty - y) * 0.16) * 0.72;
      x += vx;
      y += vy;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x - 9}px, ${y - 9}px, 0)`;
      }
      frame = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      setVisible(true);
      const target = event.target as HTMLElement | null;
      setActive(Boolean(target?.closest("a, button, [data-cursor]")));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
    >
      <div
        ref={dotRef}
        className="transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div className="cursor-pop">
        <div
          className={`grid h-[18px] w-[18px] grid-cols-2 gap-[3px] transition-transform duration-300 ease-out ${
            active ? "scale-[1.9]" : "scale-100"
          }`}
        >
          {[0, 1, 2, 3].map((dot) => (
            <span
              key={dot}
              className="block rounded-full bg-eastbay transition-opacity duration-300"
              style={{ opacity: active ? 0.55 : 1 }}
            />
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}