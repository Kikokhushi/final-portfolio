"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const menuItems = [
  { label: "About", href: "/about", index: "01" },
  { label: "Work", href: "/#work", index: "02" },
  { label: "Contact", href: "/work-with-me", index: "03" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`hdr fixed inset-x-0 top-0 z-50 text-eastbay transition-colors duration-500 ${
          scrolled
            ? "border-b border-eastbay/15 bg-rum/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell hdr-shell flex h-[68px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" aria-label="Khushi — home">
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 transition-transform duration-500 group-hover:-rotate-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10.5 6.5v19M10.5 16.5 21 6.5M10.5 16.5 21.5 25.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <circle cx="25.5" cy="7" r="1.9" fill="currentColor" />
            </svg>
            <span className="display block text-[1.35rem] leading-none">Khushi</span>
          </Link>

          <nav
            aria-label="Primary"
            className="ml-auto hidden items-center gap-[3.4rem] md:flex"
          >
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href === "/about" ? "/about" : item.href}
                className="mono-label whitespace-nowrap transition-opacity duration-300 hover:opacity-60"
              >
                [ {item.label} ]
              </Link>
            ))}
          </nav>

          <Link
            href="/work-with-me"
            className="hdr-pill mono-label ml-10 hidden h-[30px] items-center rounded-full bg-eastbay px-[1.15rem] text-[1rem] text-rum transition-colors duration-300 hover:bg-eastbay-deep md:inline-flex"
          >
            Work with me
          </Link>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="hdr-dots group grid h-10 w-10 grid-cols-2 content-center justify-center gap-[4px] rounded-full border border-eastbay/25 p-[10px] transition-colors duration-300 hover:bg-eastbay md:hidden"
            >
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className="block h-[5px] w-[5px] rounded-full bg-eastbay transition-colors duration-300 group-hover:bg-rum"
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          className={`absolute inset-0 flex flex-col bg-eastbay text-rum transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="shell flex h-[68px] items-center justify-between">
            <span className="mono-label text-rum/70">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="group grid h-10 w-10 place-items-center rounded-full border border-rum/30 transition-colors hover:bg-rum hover:text-eastbay"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="shell flex flex-1 flex-col justify-center gap-1 py-10" aria-label="Main">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-4 border-b border-rum/15 py-4 sm:gap-8"
              >
                <span className="mono-label w-8 text-rum/50">{item.index}</span>
                <span className="display text-[clamp(2.6rem,9vw,6rem)] leading-[0.95] transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:text-rum/70">
                  {item.label}
                </span>
                <svg
                  className="ml-auto h-6 w-6 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M6 18 18 6M18 6H9M18 6v9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </nav>

          <div className="shell flex flex-wrap items-end justify-between gap-6 pb-8">
            <div>
              <p className="mono-label text-rum/50">Studio</p>
              <p className="mt-2 text-lg">Delhi, India — 28.61°N, 77.20°E</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="mono-label link-u text-rum/80 hover:text-rum"
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}