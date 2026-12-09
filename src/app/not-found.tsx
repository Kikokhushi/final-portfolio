import Link from "next/link";
import Smiley from "@/components/Smiley";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80svh] flex-col justify-center pt-[92px]">
      <div className="relative">
        <p className="mono-label text-eastbay/50">Error 404 — page not found</p>
        <h1 className="display mt-4 text-[clamp(5rem,22vw,16rem)] leading-[0.8]">
          4<span className="display-soft">0</span>4
        </h1>
        <Smiley className="absolute right-[8%] top-[10%] w-[clamp(54px,8vw,110px)] rotate-[10deg]" />
      </div>
      <p className="mt-8 max-w-[38ch] text-[clamp(1.1rem,2vw,1.4rem)] leading-snug text-eastbay/80">
        This page took a wrong turn somewhere near Lajpat Nagar. The work, however, is still
        where you left it.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="mono-label rounded-full bg-eastbay px-5 py-3 text-rum transition-transform duration-300 hover:-translate-y-0.5"
        >
          Back home
        </Link>
        <Link
          href="/#work"
          className="mono-label rounded-full border border-eastbay/25 px-5 py-3 transition-colors hover:border-eastbay"
        >
          See the work
        </Link>
      </div>
    </div>
  );
}