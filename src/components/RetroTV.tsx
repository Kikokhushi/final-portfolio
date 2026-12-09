export default function RetroTV({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 760 620" className="h-auto w-full" role="img" aria-label="Illustration of a vintage television playing a sunny landscape">
        <defs>
          <clipPath id="tv-screen">
            <rect x="104" y="150" width="416" height="316" rx="22" />
          </clipPath>
          <pattern id="tv-scan" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 2h4" stroke="var(--color-eastbay)" strokeWidth="1" opacity="0.16" />
          </pattern>
          <linearGradient id="tv-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdfa" />
            <stop offset="58%" stopColor="#f6d8cc" />
            <stop offset="100%" stopColor="#e5b3a6" />
          </linearGradient>
        </defs>

        <path d="M330 128 262 24M430 128 500 26" stroke="var(--color-eastbay)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="262" cy="24" r="9" fill="var(--color-eastbay)" />
        <circle cx="500" cy="26" r="9" fill="var(--color-eastbay)" />

        <rect x="70" y="112" width="620" height="430" rx="42" fill="var(--color-eastbay)" opacity="0.14" />
        <rect x="58" y="100" width="620" height="430" rx="42" fill="var(--color-cream)" stroke="var(--color-eastbay)" strokeWidth="3" />

        <rect x="92" y="138" width="440" height="340" rx="30" fill="var(--color-eastbay)" />
        <g clipPath="url(#tv-screen)">
          <rect x="104" y="150" width="416" height="316" fill="url(#tv-sky)" />
          <circle cx="392" cy="228" r="52" fill="var(--color-eastbay)" />
          <path d="M104 392c46-34 92-48 138-22 40 22 74 20 110-8 34-26 74-30 168 24v80H104Z" fill="var(--color-eastbay)" opacity="0.9" />
          <path d="M104 430c52-22 96-24 138 2 40 25 80 22 118-4 32-22 70-22 160 22v16H104Z" fill="var(--color-eastbay)" opacity="0.55" />
          <g stroke="var(--color-eastbay)" strokeWidth="5" fill="none" strokeLinecap="round">
            <path d="M176 430c-12-44-2-84 26-112" />
            <path d="M196 372c-30-4-46-24-46-48 26-4 46 12 46 48Z" fill="var(--color-eastbay)" opacity="0.55" />
            <path d="M196 340c26-10 38-34 30-56-24 4-36 26-30 56Z" fill="var(--color-eastbay)" opacity="0.55" />
          </g>
          <rect x="104" y="150" width="416" height="316" fill="url(#tv-scan)" />
          <path d="M104 150h150L104 350Z" fill="#ffffff" opacity="0.18" />
        </g>
        <rect x="104" y="150" width="416" height="316" rx="22" fill="none" stroke="var(--color-eastbay)" strokeWidth="3" />

        <g fill="var(--color-eastbay)">
          {Array.from({ length: 9 }).map((_, row) => (
            <g key={row}>
              {Array.from({ length: 4 }).map((__, col) => (
                <circle key={col} cx={574 + col * 16} cy={214 + row * 16} r="2.6" opacity="0.55" />
              ))}
            </g>
          ))}
        </g>

        <circle cx="600" cy="396" r="30" fill="var(--color-rum)" stroke="var(--color-eastbay)" strokeWidth="3" />
        <path d="M600 372v-10M600 396l14 12" stroke="var(--color-eastbay)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="600" cy="396" r="4" fill="var(--color-eastbay)" />

        <text x="600" y="470" textAnchor="middle" fill="var(--color-eastbay)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="3">KHUSHI</text>
        <text x="600" y="492" textAnchor="middle" fill="var(--color-eastbay)" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" opacity="0.6">MODEL 2026</text>

        <rect x="128" y="530" width="96" height="18" rx="9" fill="var(--color-eastbay)" />
        <rect x="512" y="530" width="96" height="18" rx="9" fill="var(--color-eastbay)" />

        <g className="float-y">
          <rect x="92" y="88" width="196" height="26" rx="13" fill="var(--color-eastbay)" />
          <text x="190" y="106" textAnchor="middle" fill="var(--color-rum)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="2">ON AIR — DELHI</text>
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 top-[24%] flex justify-center">
        <div className="scanline h-24 w-[54%] bg-gradient-to-b from-transparent via-rum/40 to-transparent" />
      </div>
    </div>
  );
}