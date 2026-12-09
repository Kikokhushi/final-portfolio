"use client";

import { useEffect, useRef, useState } from "react";

const greetings = [
  { text: "नमस्ते", lang: "Hindi", script: "deva" },
  { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi", script: "" },
  { text: "নমস্কার", lang: "Bengali", script: "" },
  { text: "வணக்கம்", lang: "Tamil", script: "" },
  { text: "Salaam", lang: "Urdu", script: "" },
  { text: "Hello", lang: "English", script: "" },
];

const HOLD_MS = 2600;

export default function Intro() {
  const [mounted, setMounted] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const finished = useRef(false);

  useEffect(() => {
    const seen =
      typeof window !== "undefined" &&
      (document.documentElement.dataset.intro === "seen" ||
        sessionStorage.getItem("khushi:intro") === "seen");

    if (seen) {
      setMounted(false);
      document.documentElement.dataset.introDone = "1";
      return;
    }

    const started = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - started;
      const pct = Math.min(100, Math.round((elapsed / HOLD_MS) * 100));
      setProgress(pct);
      const next = Math.min(
      greetings.length - 1,
      Math.floor((Number.isFinite(pct) ? pct / 100 : 0) * greetings.length),
    );
    setIndex(Number.isFinite(next) ? next : 0);
      if (elapsed < HOLD_MS) {
        raf = requestAnimationFrame(tick);
      } else if (!finished.current) {
        finished.current = true;
        sessionStorage.setItem("khushi:intro", "seen");
        setLeaving(true);
        // Hand the stage to the hero as the curtain lifts.
        document.documentElement.dataset.introDone = "1";
        window.setTimeout(() => setMounted(false), 950);
      }
    };

    raf = requestAnimationFrame(tick);

    document.documentElement.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    sessionStorage.setItem("khushi:intro", "seen");
    setLeaving(true);
    document.documentElement.dataset.introDone = "1";
    window.setTimeout(() => setMounted(false), 950);
  };

  if (!mounted) return null;

  const current = greetings[index] ?? greetings[0];

  return (
    <div
      data-intro-overlay
      className={`fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden bg-rum px-6 py-5 transition-transform duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] sm:px-10 ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Introduction"
    >
      <div className="flex items-start justify-between">
        <p className="mono-label text-eastbay/80">Khushi — Portfolio 2026</p>
        <p className="mono-label text-eastbay/80">Delhi, India</p>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="mono-label mb-10 text-eastbay/60">
          Hello in {current.lang}
        </p>
        <p
          key={current.text}
          className={`intro-word display max-w-[92vw] text-eastbay leading-[1.08] ${current.script}`}
          style={{ fontSize: "clamp(3rem, 12vw, 9rem)" }}
        >
          {current.text}
        </p>
      </div>

      <div className="flex items-end justify-between">
        <button
          type="button"
          onClick={finish}
          className="mono-label rounded-full border border-eastbay/30 px-4 py-2 text-eastbay/80 transition-colors hover:bg-eastbay hover:text-rum"
        >
          Skip
        </button>
        <p className="mono-label tabular-nums text-eastbay">
          {String(progress).padStart(3, "0")}%
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-eastbay/15">
        <div
          className="h-full bg-eastbay transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}