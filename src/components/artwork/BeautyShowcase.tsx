const C = {
  paper: "#f6f1e4",
  ink: "#23231f",
  aqua: "#b3d9e0",
  aquaDeep: "#8fc2cc",
  sage: "#c7d6bb",
  sageDeep: "#a9bf9c",
  lemon: "#f0ce4e",
  clay: "#c98f84",
  white: "#fffdf8",
};

const sans = {
  fontFamily: "var(--font-label)",
  fontWeight: 600,
  letterSpacing: "-0.05em",
};
const body = { fontFamily: "var(--font-label)", fontWeight: 400 };
const mono = {
  fontFamily: "var(--font-mono)",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
};
const hand = { fontFamily: "var(--font-hand)", fontWeight: 400 };

const img = (n: string) => "/images/nimra/" + n + ".jpg";

function Tile({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style: React.CSSProperties;
}) {
  return (
    <div
      className={"absolute overflow-hidden shadow-[0_20px_40px_-26px_rgba(35,35,31,0.65)] " + className}
      style={style}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        style={{ filter: "saturate(0.92) contrast(1.02)" }}
      />
    </div>
  );
}

function Swatch({
  color,
  name,
  hex,
  className = "",
  style,
}: {
  color: string;
  name: string;
  hex: string;
  className?: string;
  style: React.CSSProperties;
}) {
  return (
    <div className={"absolute " + className} style={style}>
      <div className="h-full w-full border border-[#23231f]/10" style={{ background: color }} />
      <p className="mt-1" style={{ ...hand, color: C.ink, fontSize: "clamp(8px, 1vw, 13px)" }}>
        {name}
      </p>
      <p style={{ ...mono, color: "rgba(35,35,31,0.55)", fontSize: "clamp(6px, 0.72vw, 9px)" }}>{hex}</p>
    </div>
  );
}

function Pill({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style: React.CSSProperties;
}) {
  return (
    <span
      className={"absolute inline-flex items-center rounded-full border border-[#23231f]/25 bg-white/85 px-3 py-1 " + className}
      style={{ ...body, color: C.ink, fontSize: "clamp(8px, 1vw, 12px)", ...style }}
    >
      {children}
    </span>
  );
}

export default function BeautyShowcase() {
  return (
    <div className="mt-16 sm:mt-24">
      {/* 01 — identity lockup over photography */}
      <section data-reveal suppressHydrationWarning>
        <div className="shell flex items-baseline justify-between gap-4 pb-4">
          <p className="mono-label text-eastbay/45">Fig. 01 — Identity</p>
          <p className="mono-label text-eastbay/45">Wordmark on photography</p>
        </div>
        <div className="relative overflow-hidden" style={{ background: C.ink }}>
          <img
            src={img("petals")}
            alt="Nimra campaign still — rose petals"
            className="h-[62vh] min-h-[380px] w-full object-cover object-[50%_50%]"
            style={{ filter: "saturate(0.86) contrast(1.04) brightness(0.96)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(200deg, rgba(35,35,31,0.3) 0%, rgba(35,35,31,0.02) 42%, rgba(35,35,31,0.42) 100%)" }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p
              style={{
                ...sans,
                color: C.white,
                fontSize: "clamp(4rem, 15vw, 12.5rem)",
                lineHeight: 0.82,
              }}
            >
              nimra
            </p>
            <p
              className="mt-4"
              style={{ ...mono, color: "rgba(255,253,248,0.82)", fontSize: "clamp(7px, 0.85vw, 10px)" }}
            >
              ( rose milk ) &amp; ( cucumber ) &amp; ( citrus )
            </p>
            <p
              className="mt-2"
              style={{ ...mono, color: "rgba(255,253,248,0.55)", fontSize: "clamp(6px, 0.72vw, 9px)" }}
            >
              Clean skincare, made in Delhi
            </p>
          </div>
        </div>
        <div className="shell mt-3 flex justify-between gap-4">
          <p className="mono-label text-eastbay/45">Lowercase, one weight, no flourish</p>
          <p className="mono-label text-eastbay/45">Hauz Khas / 2026</p>
        </div>
      </section>

      {/* 02 — the moodboard */}
      <section data-reveal suppressHydrationWarning className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-eastbay/15 pt-5">
          <p className="mono-label text-eastbay/45">Fig. 02 — Moodboard</p>
          <p className="mono-label text-eastbay/45">Med spa, clean, cold water, fruit</p>
        </div>
        <div
          className="relative mt-8 w-full"
          style={{ aspectRatio: "900 / 690", background: C.paper }}
        >
          <p
            className="absolute"
            style={{ ...hand, left: "3%", top: "3%", color: C.ink, fontSize: "clamp(15px, 3.4vw, 40px)" }}
          >
            The moodboard:
          </p>

          <Tile src={img("face")} alt="Cream on skin, close crop" style={{ left: "4%", top: "16%", width: "27%", height: "36%", transform: "rotate(-2deg)" }} />
          <Tile src={img("wash")} alt="Applying cleanser" style={{ left: "35%", top: "12%", width: "20%", height: "28%", transform: "rotate(1.6deg)" }} />
          <Tile src={img("water")} alt="Washing with cold water" style={{ left: "58%", top: "18%", width: "24%", height: "30%", transform: "rotate(-1.2deg)" }} />
          <Tile src={img("cucumber")} alt="Cucumber slices" className="rounded-full" style={{ left: "6%", top: "58%", width: "15%", height: "19.5%" }} />
          <Tile src={img("tube")} alt="Unlabelled tube" style={{ left: "25%", top: "55%", width: "18%", height: "36%", transform: "rotate(1deg)" }} />
          <Tile src={img("petals")} alt="Rose petals" style={{ left: "46%", top: "55%", width: "21%", height: "26%", transform: "rotate(-1.4deg)" }} />
          <Tile src={img("serum")} alt="Citrus serum bottle" style={{ left: "69%", top: "55%", width: "16%", height: "30%", transform: "rotate(2deg)" }} />

          <Swatch color={C.aqua} name="cold water" hex="#B3D9E0" style={{ left: "83.5%", top: "47%", width: "9%", height: "11%" }} />
          <Swatch color={C.sage} name="cucumber" hex="#C7D6BB" style={{ left: "61%", top: "84.5%", width: "11%", height: "7%" }} />
          <Swatch color={C.lemon} name="citrus" hex="#F0CE4E" style={{ left: "47%", top: "84.5%", width: "10%", height: "7%" }} />

          <Pill style={{ left: "12%", top: "52%" }}>Clean / fresh</Pill>
          <Pill style={{ left: "62%", top: "49%" }}>Elevated imagery</Pill>
          <Pill style={{ left: "25%", top: "93%" }}>Feed inspo</Pill>

          <p
            className="absolute"
            style={{ ...hand, left: "3.5%", top: "80%", color: C.ink, fontSize: "clamp(10px, 1.5vw, 18px)" }}
          >
            colour palette
          </p>
        </div>
      </section>

      {/* 03 — palette */}
      <section data-reveal suppressHydrationWarning className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-eastbay/15 pt-5">
          <p className="mono-label text-eastbay/45">Fig. 03 — Colour</p>
          <p className="mono-label text-eastbay/45">Four colours, no gradients</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            [C.aqua, "Cold water", "#B3D9E0", "Packaging, web, tags"],
            [C.sage, "Cucumber", "#C7D6BB", "Cartons, receipts, bags"],
            [C.lemon, "Citrus", "#F0CE4E", "Caps, seals, one poster"],
            [C.paper, "Milk paper", "#F6F1E4", "Everything else"],
          ].map(([color, name, hex, use]) => (
            <div key={hex}>
              <div className="aspect-[4/3] w-full border border-[#23231f]/10" style={{ background: color as string }} />
              <p className="mt-3 text-[0.98rem] leading-tight" style={{ ...sans, letterSpacing: "-0.02em" }}>
                {name}
              </p>
              <p className="mono-label mt-1 text-eastbay/55">{hex}</p>
              <p className="mono-label mt-2 text-eastbay/40">{use}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — type specimen */}
      <section data-reveal suppressHydrationWarning className="mt-16 sm:mt-24">
        <div className="shell flex flex-wrap items-baseline justify-between gap-2 pb-5">
          <p className="mono-label text-eastbay/45">Fig. 04 — Type</p>
          <p className="mono-label text-eastbay/45">One geometric sans, set very large</p>
        </div>
        <div className="py-12 sm:py-16" style={{ background: C.ink }}>
          <div className="shell">
            <p style={{ ...sans, color: C.aqua, fontSize: "clamp(3.2rem, 13vw, 10rem)", lineHeight: 0.84 }}>nimra</p>
            <p className="mt-4" style={{ ...mono, color: "rgba(255,253,248,0.7)", fontSize: 9 }}>
              ( rose milk ) &amp; ( cucumber ) &amp; ( citrus )
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-12 sm:gap-8">
              <div className="sm:col-span-7">
                <p style={{ ...body, color: C.white, fontSize: "clamp(1rem, 1.6vw, 1.35rem)", lineHeight: 1.35, letterSpacing: "-0.01em" }}>
                  Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz
                </p>
                <p className="mt-4" style={{ ...mono, color: "rgba(255,253,248,0.55)", fontSize: 8 }}>
                  Display / body — lowercase only, sentence case for copy
                </p>
              </div>
              <div className="sm:col-span-5">
                <div className="space-y-2">
                  {[
                    ["Display", "Set 96–180, tracking −5%"],
                    ["Body", "Set 16–18, tracking 0"],
                    ["Label", "Set 8–10, tracking +20%, caps"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-white/15 pb-2" style={{ ...body, color: "rgba(255,253,248,0.85)", fontSize: 13 }}>
                      <span>{k}</span>
                      <span style={{ color: "rgba(255,253,248,0.55)" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4" style={{ ...mono, color: "rgba(255,253,248,0.45)", fontSize: 8 }}>
                  0123456789 &nbsp;/&nbsp; ₹ ml %
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — packaging */}
      <section data-reveal suppressHydrationWarning className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-eastbay/15 pt-5">
          <p className="mono-label text-eastbay/45">Fig. 05 — The range</p>
          <p className="mono-label text-eastbay/45">Three products, one label system</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["jar", "01", "Rose milk cream", "30 ml", C.sage],
            ["tube", "02", "Cucumber gel", "50 ml", C.aqua],
            ["serum", "03", "Citrus face oil", "20 ml", C.lemon],
          ].map(([file, no, name, size, tint]) => (
            <figure key={no as string} className="group overflow-hidden bg-cream">
              <div className="relative overflow-hidden">
                <img
                  src={img(file as string)}
                  alt={name as string}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  style={{ filter: "saturate(0.9) contrast(1.02)" }}
                />
              </div>
              <div className="px-4 py-5" style={{ background: tint as string }}>
                <div className="flex items-start justify-between gap-3">
                  <p style={{ ...sans, color: C.ink, fontSize: "1.55rem", lineHeight: 1 }}>nimra</p>
                  <p style={{ ...mono, color: "rgba(35,35,31,0.6)", fontSize: 8 }}>{no as string}</p>
                </div>
                <p className="mt-2" style={{ ...body, color: C.ink, fontSize: 13 }}>{name as string}</p>
                <div className="mt-3 flex justify-between" style={{ ...mono, color: "rgba(35,35,31,0.6)", fontSize: 7.5 }}>
                  <span>{size as string}</span>
                  <span>Batch 04</span>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* 06 — campaign */}
      <section data-reveal suppressHydrationWarning className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-eastbay/15 pt-5">
          <p className="mono-label text-eastbay/45">Fig. 06 — Campaign</p>
          <p className="mono-label text-eastbay/45">Shot on the shop counter</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {[
            ["face", "On skin, at 7 in the morning", "01 — Face"],
            ["wash", "Cleanse, rinse, repeat", "02 — Ritual"],
            ["petals", "Petals, pulled for the batch", "03 — Rose"],
          ].map(([file, line, tag]) => (
            <figure key={file} className="group relative overflow-hidden bg-cream">
              <img
                src={img(file)}
                alt={line}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                style={{ filter: "saturate(0.9) contrast(1.03)" }}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4" style={{ background: "linear-gradient(180deg, rgba(35,35,31,0) 0%, rgba(35,35,31,0.6) 100%)" }}>
                <span className="block" style={{ ...mono, color: C.white, fontSize: 7, opacity: 0.75 }}>{tag}</span>
                <span className="mt-1 block" style={{ ...body, color: C.white, fontSize: "1.02rem", lineHeight: 1.25 }}>{line}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 07 — feed */}
      <section data-reveal suppressHydrationWarning className="shell mt-16 sm:mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-eastbay/15 pt-5">
          <p className="mono-label text-eastbay/45">Fig. 07 — Feed</p>
          <p className="mono-label text-eastbay/45">Nine posts, one grid</p>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            ["jar", ""],
            ["cucumber", ""],
            ["", "label"],
            ["water", ""],
            ["tube", ""],
            ["lemon", ""],
            ["", "wordmark"],
            ["serum", ""],
            ["face", ""],
          ].map(([file, special], i) => (
            <figure key={i} className="relative overflow-hidden" style={{ aspectRatio: "1 / 1", background: i % 2 === 0 ? C.aqua : C.sage }}>
              {file ? (
                <img src={img(file)} alt="" className="h-full w-full object-cover" style={{ filter: "saturate(0.9)" }} />
              ) : (
                <div className="flex h-full w-full items-center justify-center px-4 text-center">
                  {special === "wordmark" ? (
                    <p style={{ ...sans, color: C.ink, fontSize: "clamp(1.4rem, 4vw, 2.6rem)", lineHeight: 0.9 }}>
                      nimra
                    </p>
                  ) : (
                    <p style={{ ...mono, color: C.ink, fontSize: "clamp(6px, 0.8vw, 9px)", lineHeight: 2 }}>
                      ROSE MILK
                      <br />
                      ₹1,240
                      <br />
                      SHOP 04
                    </p>
                  )}
                </div>
              )}
            </figure>
          ))}
        </div>
      </section>

      {/* 08 — the shop */}
      <section data-reveal suppressHydrationWarning className="shell mt-16 sm:mt-24">
        <div className="grid gap-4 border-t border-eastbay/15 pt-5 sm:grid-cols-12 sm:gap-8">
          <p className="mono-label sm:col-span-4 text-eastbay/45">Fig. 08 — The shop</p>
          <div className="sm:col-span-8">
            <h2 className="display-soft text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.12]">
              One room, one window, one sign
            </h2>
            <p className="mt-4 max-w-[54ch] text-[1.02rem] leading-[1.65] text-eastbay/85">
              The storefront is the identity at full size — the wordmark painted straight onto plaster, a
              striped awning for shade, and a single plinth in the window so there is never more than two
              products to look at.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-12">
          <figure className="sm:col-span-8">
            <div className="paper-grain overflow-hidden border border-eastbay/15 p-2 shadow-[0_24px_50px_-34px_rgba(42,33,30,0.5)] sm:p-3" style={{ background: "#e7e3d5" }}>
              <svg viewBox="0 0 1000 560" className="block w-full" role="img" aria-label="Nimra shopfront elevation">
                <rect width="1000" height="560" fill="#e2ddcd" />
                <rect x="56" y="48" width="888" height="400" fill="#fbf7ea" stroke="rgba(35,35,31,0.4)" strokeWidth="1.6" />
                <path d="M56 92h888" stroke="rgba(35,35,31,0.14)" strokeWidth="1.2" />
                <text x="500" y="168" textAnchor="middle" fill={C.ink} fontFamily="var(--font-label)" fontWeight="600" fontSize="86" letterSpacing="-4">
                  nimra
                </text>
                <text x="500" y="192" textAnchor="middle" fill="rgba(35,35,31,0.55)" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="4.6">
                  ROSE MILK / CUCUMBER / CITRUS — HAUZ KHAS
                </text>
                <path d="M140 206h720" stroke="rgba(35,35,31,0.22)" strokeWidth="1" />

                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
                  const x = 100 + i * 66;
                  const fill = i % 2 === 0 ? C.aqua : "#e9e3d1";
                  return (
                    <path
                      key={i}
                      d={"M" + String(x) + " 214h66v30a33 33 0 0 1-66 0z"}
                      fill={fill}
                      stroke="rgba(35,35,31,0.14)"
                      strokeWidth="1"
                    />
                  );
                })}
                <rect x="100" y="206" width="792" height="10" fill={C.aquaDeep} />
                <path d="M100 206h792" stroke="rgba(35,35,31,0.3)" strokeWidth="1.2" />
                <path d="M100 216h792" stroke="rgba(35,35,31,0.26)" strokeWidth="1" />
                <rect x="100" y="274" width="792" height="9" fill="rgba(35,35,31,0.05)" />

                <rect x="120" y="292" width="330" height="144" fill="#dcd6c4" stroke="rgba(35,35,31,0.4)" strokeWidth="1.4" />
                <rect x="134" y="306" width="302" height="116" fill="#f4efe1" stroke="rgba(35,35,31,0.16)" strokeWidth="1" />
                <line x1="285" y1="306" x2="285" y2="422" stroke="rgba(35,35,31,0.16)" strokeWidth="1" />
                <rect x="140" y="404" width="290" height="6" fill="#cfc9b6" />
                {[168, 232, 300].map((x, i) => (
                  <g key={x}>
                    <rect x={x} y={i === 1 ? 332 : 344} width="30" height={i === 1 ? 72 : 60} rx="2" fill="#fffdf6" stroke="rgba(35,35,31,0.28)" strokeWidth="1" />
                    <rect x={x + 4} y={i === 1 ? 325 : 337} width="22" height="8" rx="1" fill={i === 0 ? C.aqua : i === 1 ? C.sage : C.lemon} stroke="rgba(35,35,31,0.18)" />
                    <rect x={x + 8} y={i === 1 ? 352 : 364} width="14" height="18" fill="none" stroke="rgba(35,35,31,0.18)" />
                  </g>
                ))}

                <rect x="500" y="280" width="150" height="170" fill="#efe9db" stroke="rgba(35,35,31,0.42)" strokeWidth="1.4" />
                <rect x="516" y="296" width="118" height="96" fill="#e5ded0" stroke="rgba(35,35,31,0.22)" strokeWidth="1" />
                <rect x="516" y="404" width="118" height="30" fill="none" stroke="rgba(35,35,31,0.2)" strokeWidth="1" />
                <line x1="640" y1="356" x2="640" y2="384" stroke="#a8915f" strokeWidth="4" strokeLinecap="round" />
                <rect x="478" y="450" width="194" height="6" fill="#d3ccb8" />

                <rect x="700" y="292" width="200" height="144" fill="#f1ecde" stroke="rgba(35,35,31,0.4)" strokeWidth="1.4" />
                <path d="M716 346h168M716 394h168" stroke="rgba(35,35,31,0.2)" strokeWidth="1" />
                {[728, 762, 796, 830].map((x) => (
                  <rect key={x} x={x} y="320" width="20" height="26" rx="1" fill="#fffdf6" stroke="rgba(35,35,31,0.22)" />
                ))}
                {[728, 762, 796, 830].map((x) => (
                  <rect key={"b" + String(x)} x={x} y="368" width="20" height="26" rx="1" fill="#eae4d4" stroke="rgba(35,35,31,0.2)" />
                ))}

                <rect x="0" y="450" width="1000" height="110" fill="#d9d3c0" />
                <path d="M0 450h1000" stroke="rgba(35,35,31,0.32)" strokeWidth="1.6" />
                <path d="M0 494h1000" stroke="rgba(35,35,31,0.09)" strokeWidth="1" />

                <g transform="rotate(-4 220 488)">
                  <rect x="182" y="464" width="78" height="54" fill={C.ink} />
                  <text x="221" y="485" textAnchor="middle" fill="#f6f1e4" fontFamily="var(--font-label)" fontWeight="600" fontSize="13">
                    rose milk
                  </text>
                  <text x="221" y="503" textAnchor="middle" fill="#c9c4b4" fontFamily="var(--font-mono)" fontSize="6" letterSpacing="1.4">
                    NEW / 30 ML
                  </text>
                </g>

                <g>
                  <path d="M760 494h62l-8 44h-46Z" fill="#cfc8b2" stroke="rgba(35,35,31,0.25)" />
                  <ellipse cx="791" cy="478" rx="20" ry="23" fill={C.sage} opacity="0.9" />
                  <ellipse cx="774" cy="488" rx="12" ry="17" fill={C.sageDeep} opacity="0.7" />
                  <ellipse cx="806" cy="488" rx="11" ry="15" fill={C.lemon} opacity="0.55" />
                </g>

                <text x="56" y="546" fill="rgba(35,35,31,0.5)" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="3">
                  STREET ELEVATION — 1:50
                </text>
                <text x="944" y="546" textAnchor="end" fill="rgba(35,35,31,0.5)" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="3">
                  SHOP 04 / HAUZ KHAS / DELHI
                </text>
              </svg>
            </div>
            <figcaption className="mono-label mt-3 text-eastbay/45">Storefront — painted sign, striped awning, single plinth</figcaption>
          </figure>

          <figure className="sm:col-span-4">
            <div className="paper-grain overflow-hidden border border-eastbay/15 p-2 shadow-[0_24px_50px_-34px_rgba(42,33,30,0.5)] sm:p-3" style={{ background: "#fbf7ea" }}>
              <svg viewBox="0 0 360 520" className="block w-full" role="img" aria-label="Nimra pavement sign">
                <rect width="360" height="520" fill="#fbf7ea" />
                <line x1="112" y1="96" x2="86" y2="466" stroke="#b9a268" strokeWidth="11" strokeLinecap="round" />
                <line x1="248" y1="96" x2="274" y2="466" stroke="#b9a268" strokeWidth="11" strokeLinecap="round" />
                <line x1="100" y1="332" x2="260" y2="332" stroke="#b9a268" strokeWidth="9" strokeLinecap="round" />
                <line x1="70" y1="470" x2="128" y2="470" stroke="#b9a268" strokeWidth="9" strokeLinecap="round" />
                <line x1="232" y1="470" x2="290" y2="470" stroke="#b9a268" strokeWidth="9" strokeLinecap="round" />
                <rect x="104" y="108" width="152" height="236" fill={C.ink} stroke="#8a7645" strokeWidth="3" />
                <text x="180" y="196" textAnchor="middle" fill="#f6f1e4" fontFamily="var(--font-label)" fontWeight="600" fontSize="40" letterSpacing="-2">
                  nimra
                </text>
                <text x="180" y="222" textAnchor="middle" fill="rgba(246,241,228,0.7)" fontFamily="var(--font-mono)" fontSize="6.5" letterSpacing="2">
                  ROSE MILK / CUCUMBER
                </text>
                <path d="M126 238h108" stroke="rgba(246,241,228,0.3)" />
                <text x="180" y="268" textAnchor="middle" fill="#f6f1e4" fontFamily="var(--font-label)" fontSize="17">
                  Face &amp; body
                </text>
                <text x="180" y="300" textAnchor="middle" fill="#c9c4b4" fontFamily="var(--font-mono)" fontSize="7" letterSpacing="2">
                  OPEN 11.00 — 20.00
                </text>
                <text x="180" y="320" textAnchor="middle" fill="#c9c4b4" fontFamily="var(--font-mono)" fontSize="7" letterSpacing="2">
                  HAUZ KHAS, DELHI
                </text>
              </svg>
            </div>
            <figcaption className="mono-label mt-3 text-eastbay/45">Pavement sign — chalked daily</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
