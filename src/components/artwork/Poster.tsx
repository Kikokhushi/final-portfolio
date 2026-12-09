import type { ArtworkName } from "@/content/projects";

type PosterProps = {
  name: ArtworkName;
  className?: string;
};

const ink = "currentColor";

function Nukkad() {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" role="img" aria-label="Nukkad poster artwork">
      <defs>
        <pattern id="nk-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill={ink} opacity="0.5" />
        </pattern>
        <clipPath id="nk-n">
          <path d="M96 300V392h288V300c0-79.5-64.5-144-144-144S96 220.5 96 300Z" />
        </clipPath>
      </defs>
      <rect width="480" height="480" fill="var(--color-mist)" />
      <rect x="0" y="352" width="480" height="128" fill="url(#nk-dots)" opacity="0.5" />
      <circle cx="368" cy="112" r="58" fill={ink} />
      <path d="M96 300V392h288V300c0-79.5-64.5-144-144-144S96 220.5 96 300Z" fill="var(--color-cream)" stroke={ink} strokeWidth="2.4" />
      <g clipPath="url(#nk-n)">
        <path d="M96 240h288v90H96z" fill="url(#nk-dots)" opacity="0.65" />
      </g>
      <text x="240" y="352" textAnchor="middle" fill={ink} fontFamily="var(--font-display)" fontSize="150" letterSpacing="-6">N</text>
      <path d="M96 392h288" stroke={ink} strokeWidth="2.4" />
      <g>
        <rect x="64" y="56" width="214" height="30" fill={ink} />
        <text x="76" y="77" fill="var(--color-rum)" fontFamily="var(--font-mono)" fontSize="11.5" letterSpacing="2.2">NUKKAD SUPPLY CO.</text>
      </g>
      <g transform="rotate(-8 388 318)">
        <path d="M336 300h104v54H336l-16-27Z" fill={ink} />
        <circle cx="348" cy="327" r="3.4" fill="var(--color-rum)" />
        <text x="382" y="332" textAnchor="middle" fill="var(--color-rum)" fontFamily="var(--font-mono)" fontSize="15" letterSpacing="1">₹899</text>
      </g>
      <text x="64" y="444" fill={ink} fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3">DROP 02 / LAJPAT NAGAR</text>
    </svg>
  );
}

function Mitti() {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" role="img" aria-label="Mitti poster artwork">
      <defs>
        <pattern id="mt-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.8" cy="1.8" r="1" fill={ink} opacity="0.6" />
        </pattern>
      </defs>
      <rect width="480" height="480" fill="var(--color-mist)" />
      <circle cx="352" cy="120" r="66" fill={ink} />
      <path d="M0 352h480" stroke={ink} strokeWidth="2" />
      <ellipse cx="240" cy="384" rx="150" ry="12" fill={ink} opacity="0.12" />
      <path d="M104 352c0-42 20-58 20-96 0-34-14-52-8-72 6-19 24-22 34-8 12 17 8 44 24 72 20 35 22 62 22 104Z" fill={ink} />
      <path d="M206 352c0-30 18-46 38-52 24-7 40-24 46-44 3-9 15-10 20-2 12 20 8 44 0 62-10 23-26 30-26 36Z" fill="url(#mt-dots)" stroke={ink} strokeWidth="2" />
      <path d="M300 352c0-26 10-40 10-58 0-10 6-16 14-16s14 6 14 16c0 18 10 32 10 58Z" fill="var(--color-cream)" stroke={ink} strokeWidth="2.2" />
      <path d="M86 352h310" stroke={ink} strokeWidth="2" />
      <text x="62" y="112" fill={ink} fontFamily="var(--font-display)" fontSize="54" letterSpacing="-1">Mitti</text>
      <text x="64" y="140" fill={ink} fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3">CERAMICS / DELHI</text>
      <text x="406" y="432" textAnchor="end" fill={ink} fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3">SINCE 2023</text>
    </svg>
  );
}

function Sunbeam() {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" role="img" aria-label="Sunbeam poster artwork">
      <defs>
        <pattern id="sb-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill={ink} opacity="0.45" />
        </pattern>
        <clipPath id="sb-arch">
          <path d="M112 400V236a128 128 0 0 1 256 0v164Z" />
        </clipPath>
      </defs>
      <rect width="480" height="480" fill="var(--color-mist)" />
      <rect x="0" y="0" width="480" height="480" fill="url(#sb-dots)" opacity="0.35" />
      <path d="M112 400V236a128 128 0 0 1 256 0v164Z" fill="var(--color-cream)" stroke={ink} strokeWidth="2.4" />
      <g clipPath="url(#sb-arch)">
        <path d="M112 400 268 120l44 24L156 400Z" fill={ink} opacity="0.85" />
        <path d="M232 400 388 120l26 14L258 400Z" fill={ink} opacity="0.28" />
      </g>
      <circle cx="356" cy="128" r="30" fill={ink} />
      <path d="M84 400h312" stroke={ink} strokeWidth="2.4" />
      <g stroke={ink} strokeWidth="2" fill="none">
        <path d="M360 336c14-30 14-58 0-84" />
        <path d="M360 300c-18-6-26-22-24-40 18 0 28 14 24 40Z" fill={ink} />
        <path d="M360 274c16-10 20-28 14-42-16 4-22 20-14 42Z" fill={ink} />
      </g>
      <text x="64" y="76" fill={ink} fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3">SPATIAL IDENTITY</text>
      <text x="64" y="118" fill={ink} fontFamily="var(--font-display)" fontSize="46">Sunbeam</text>
      <text x="416" y="432" textAnchor="end" fill={ink} fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3">OKHLA / 2024</text>
    </svg>
  );
}

function Chai() {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" role="img" aria-label="Chai and Chrome poster artwork">
      <defs>
        <pattern id="ch-lines" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 6 0" stroke={ink} strokeWidth="1" opacity="0.5" />
        </pattern>
      </defs>
      <rect width="480" height="480" fill="var(--color-mist)" />
      <g stroke={ink} strokeWidth="1" opacity="0.28">
        <path d="M48 0v480M96 0v480M144 0v480M192 0v480M240 0v480M288 0v480M336 0v480M384 0v480M432 0v480" />
        <path d="M0 48h480M0 96h480M0 144h480M0 192h480M0 240h480M0 288h480M0 336h480M0 384h480M0 432h480" />
      </g>
      <circle cx="356" cy="116" r="62" fill={ink} />
      <text x="356" y="134" textAnchor="middle" fill="var(--color-mist)" fontFamily="var(--font-devanagari)" fontSize="46">चाय</text>
      <text x="56" y="92" fill={ink} fontFamily="var(--font-display)" fontSize="52" letterSpacing="-1.5">Chai &amp;</text>
      <text x="56" y="144" fill={ink} fontFamily="var(--font-display)" fontSize="52" letterSpacing="-1.5">Chrome</text>
      <text x="58" y="176" fill={ink} fontFamily="var(--font-mono)" fontSize="10" letterSpacing="3">96 PAGES / ENGLISH + हिन्दी</text>
      <g transform="translate(56 232)">
        <rect width="212" height="150" fill="var(--color-cream)" stroke={ink} strokeWidth="2" />
        <rect x="14" y="14" width="184" height="66" fill="url(#ch-lines)" />
        <text x="14" y="96" fill={ink} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">ISSUE 01 — THE ROAD ISSUE</text>
        <path d="M14 110h120M14 122h150M14 134h96" stroke={ink} strokeWidth="3" />
      </g>
      <g transform="translate(296 288)">
        <rect width="128" height="94" fill="var(--color-cream)" stroke={ink} strokeWidth="2" />
        <path d="M12 14h104M12 28h84M12 42h96" stroke={ink} strokeWidth="2.5" />
        <circle cx="102" cy="72" r="12" fill={ink} />
      </g>
      <text x="424" y="446" textAnchor="end" fill={ink} fontFamily="var(--font-mono)" fontSize="10" letterSpacing="3">PRINT / 2024</text>
    </svg>
  );
}

function Typewalk() {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" role="img" aria-label="Delhi Type Walk poster artwork">
      <defs>
        <pattern id="tw-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill={ink} opacity="0.4" />
        </pattern>
      </defs>
      <rect width="480" height="480" fill="var(--color-mist)" />
      <rect width="480" height="480" fill="url(#tw-dots)" opacity="0.5" />
      <g stroke={ink} strokeWidth="34" opacity="0.14">
        <path d="M-20 320h520M180 -20v520" />
      </g>
      <g stroke={ink} strokeWidth="2" fill="none">
        <path d="M-20 320h520M180 -20v520" />
        <path d="M-20 320h520M180 -20v520" strokeWidth="34" opacity="0.08" />
      </g>
      <path d="M60 400c60 0 60-90 120-90s60-90 120-90 60-70 120-70" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="10 9" />
      <g fill={ink}>
        <circle cx="60" cy="400" r="9" />
        <circle cx="180" cy="310" r="9" />
        <circle cx="300" cy="220" r="9" />
        <circle cx="420" cy="150" r="9" />
      </g>
      <g fill="var(--color-cream)" stroke={ink} strokeWidth="2">
        <circle cx="60" cy="400" r="21" />
        <circle cx="300" cy="220" r="21" />
      </g>
      <text x="60" y="406" textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize="13">A</text>
      <text x="300" y="226" textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize="13">B</text>
      <g transform="translate(64 60)">
        <text fill={ink} fontFamily="var(--font-display)" fontSize="46" letterSpacing="-1">Delhi</text>
        <text y="40" fill={ink} fontFamily="var(--font-display)" fontSize="46" letterSpacing="-1">Type Walk</text>
        <text y="70" fill={ink} fontFamily="var(--font-mono)" fontSize="10" letterSpacing="3">11 NEIGHBOURHOODS / 400 SIGNS</text>
      </g>
      <g transform="translate(392 64)">
        <circle r="26" fill="none" stroke={ink} strokeWidth="1.6" />
        <path d="M0-26V26M-26 0H26" stroke={ink} strokeWidth="1" opacity="0.5" />
        <path d="M0-18 6 0 0 18-6 0Z" fill={ink} />
      </g>
      <text x="424" y="446" textAnchor="end" fill={ink} fontFamily="var(--font-deva)" fontSize="13" letterSpacing="1">दिल्ली / 2026</text>
    </svg>
  );
}

const posters: Record<ArtworkName, () => React.JSX.Element> = {
  nukkad: Nukkad,
  mitti: Mitti,
  sunbeam: Sunbeam,
  chai: Chai,
  typewalk: Typewalk,
};

export default function Poster({ name, className = "" }: PosterProps) {
  const Art = posters[name] ?? Nukkad;
  return (
    <div className={`overflow-hidden bg-mist text-eastbay ${className}`}>
      <Art />
    </div>
  );
}