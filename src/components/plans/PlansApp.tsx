"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const T = {
  lime: "#D9F000",
  pink: "#FF168B",
  ink: "#151515",
  cream: "#FFF7E8",
  soft: "#F6A6D2",
  blue: "#B7C5FF",
  grey: "#E8E5DE",
  lilac: "#C8B6FF",
  white: "#FFFFFF",
};

const ant = { fontFamily: "Anton, Impact, sans-serif" };
const sg = { fontFamily: "\"Space Grotesk\", ui-sans-serif, system-ui, sans-serif" };
const inter = { fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" };

type Plan = {
  id: string;
  title: string;
  cat: string;
  date: string;
  time: string;
  area: string;
  budget: string;
  img: string;
  spots: number;
  going: number;
  host: { name: string; verified: boolean; plans: number; tint: string };
  desc: string;
  tags: string[];
};

const PLANS: Plan[] = [
  {
    id: "rooftop",
    title: "Rooftop Beats & Sunset",
    cat: "Concerts",
    date: "Sat, 14 Dec",
    time: "5:00 PM",
    area: "Saket, Delhi",
    budget: "₹800 approx.",
    img: "/images/plans/concert.jpg",
    spots: 2,
    going: 4,
    host: { name: "Aarav", verified: true, plans: 12, tint: T.blue },
    desc:
      "Two hours of live sets on a rooftop that faces west, so we get the sunset for free. We meet at the gate at 4:45, grab the corner table, and stay until the music stops. Low-key crowd, no cover charge beyond your drinks.",
    tags: ["Live music", "Sunset", "Outdoors"],
  },
  {
    id: "cafe",
    title: "Cafe Hopping This Saturday",
    cat: "Cafés",
    date: "Sun, 15 Dec",
    time: "11:00 AM",
    area: "Hauz Khas, Delhi",
    budget: "₹500 approx.",
    img: "/images/plans/cafe.jpg",
    spots: 3,
    going: 3,
    host: { name: "Meher", verified: true, plans: 7, tint: T.soft },
    desc:
      "Three cafes, one street, four hours. We start with filter coffee, walk ten minutes, split two desserts, and end at the place with the good window light. Come alone or bring a friend.",
    tags: ["Coffee", "Walkable", "Sunday"],
  },
  {
    id: "badminton",
    title: "Badminton Doubles, All Levels",
    cat: "Sports",
    date: "Tue, 17 Dec",
    time: "7:30 PM",
    area: "Saket Sports Complex",
    budget: "₹200 court share",
    img: "/images/plans/badminton.jpg",
    spots: 2,
    going: 2,
    host: { name: "Rohan", verified: true, plans: 23, tint: T.lime },
    desc:
      "Court is booked for 90 minutes. Two of us are beginners, one plays club level, so we rotate partners every game. Rackets available if you do not own one. Bring water.",
    tags: ["Racket sport", "Indoor", "Weekly"],
  },
  {
    id: "streetfood",
    title: "Night Street Food Walk",
    cat: "Food",
    date: "Fri, 20 Dec",
    time: "8:00 PM",
    area: "Chandni Chowk, Delhi",
    budget: "₹400 approx.",
    img: "/images/plans/streetfood.jpg",
    spots: 1,
    going: 5,
    host: { name: "Zoya", verified: true, plans: 9, tint: T.lilac },
    desc:
      "Six stalls, one lane, everything under a hundred rupees. We eat standing up and finish with kulfi. Vegetarian route available, just say so when you request.",
    tags: ["Street food", "Vegetarian route", "Night"],
  },
  {
    id: "gallery",
    title: "Late Night at the Gallery",
    cat: "Art",
    date: "Thu, 19 Dec",
    time: "6:30 PM",
    area: "Triveni Kala Sangam",
    budget: "₹150 entry",
    img: "/images/plans/gallery.jpg",
    spots: 4,
    going: 3,
    host: { name: "Ishaan", verified: false, plans: 2, tint: T.blue },
    desc:
      "The print biennale closes this week. We walk it slowly, argue about two pieces, and sit in the courtyard after. No art degree required.",
    tags: ["Exhibition", "Quiet", "Weeknight"],
  },
  {
    id: "picnic",
    title: "Sunday Picnic, Bring Nothing",
    cat: "Outdoors",
    date: "Sun, 22 Dec",
    time: "4:00 PM",
    area: "Lodhi Garden",
    budget: "₹150 split",
    img: "/images/plans/picnic.jpg",
    spots: 2,
    going: 6,
    host: { name: "Tara", verified: true, plans: 15, tint: T.soft },
    desc:
      "I bring the mat, the speaker and a flask of chai. You bring whatever you want to eat. We sit until the light goes, then walk to the gate together.",
    tags: ["Picnic", "Chill", "Sunday"],
  },
];

const CATEGORIES = [
  { label: "Cafés", icon: "cafe" },
  { label: "Concerts", icon: "music" },
  { label: "Sports", icon: "sport" },
  { label: "Food", icon: "food" },
  { label: "Art", icon: "art" },
  { label: "Outdoors", icon: "outdoor" },
];

const INTERESTS = [
  "Live music", "Coffee", "Badminton", "Street food", "Galleries", "Hiking",
  "Board games", "Cinema", "Pottery", "Cycling", "Photography", "Bookshops",
];

type Screen =
  | "splash" | "welcome" | "phone" | "otp" | "age" | "verify"
  | "interests" | "photo" | "budget" | "location" | "safety"
  | "plans" | "matches" | "create" | "inbox" | "me"
  | "detail" | "chat" | "hosting" | "settings" | "blocked";

type Join = "open" | "pending" | "approved" | "declined" | "full" | "cancelled";

const STATUS: Record<Join, { label: string; bg: string; fg: string }> = {
  open: { label: "Open plan", bg: T.lime, fg: T.ink },
  pending: { label: "Request sent", bg: T.blue, fg: T.ink },
  approved: { label: "You are in", bg: T.pink, fg: T.white },
  declined: { label: "Declined", bg: T.grey, fg: T.ink },
  full: { label: "Plan is full", bg: T.ink, fg: T.cream },
  cancelled: { label: "Cancelled", bg: T.grey, fg: T.ink },
};

function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? T.cream : T.ink;
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1" style={{ ...inter, color: c }}>
      <span className="text-[13px] font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5 opacity-90">
        <span className="text-[10px]">●●●</span>
        <span className="text-[10px]">5G</span>
        <span className="inline-block h-[9px] w-[18px] rounded-[2px] border" style={{ borderColor: c }} />
      </div>
    </div>
  );
}

function Btn({
  children, bg = T.ink, fg = T.cream, onClick, disabled, className = "", full = true, outline = false,
}: {
  children: React.ReactNode; bg?: string; fg?: string; onClick?: () => void;
  disabled?: boolean; className?: string; full?: boolean; outline?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={(full ? "w-full " : "") + "rounded-full px-5 py-3.5 text-[15px] font-semibold transition active:scale-[0.985] disabled:opacity-40 " + className}
      style={{ ...sg, background: outline ? "transparent" : bg, color: outline ? bg : fg, border: outline ? "1.5px solid " + bg : "none" }}
    >
      {children}
    </button>
  );
}

function Chip({ children, active, onClick }: { children: React.ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition"
      style={{
        ...inter,
        borderColor: active ? T.ink : "rgba(21,21,21,0.16)",
        background: active ? T.ink : "transparent",
        color: active ? T.cream : T.ink,
      }}
    >
      {children}
    </button>
  );
}

function Avatar({ name, tint, size = 34 }: { name: string; tint: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{ width: size, height: size, background: tint, color: T.ink, ...sg, fontSize: size * 0.36 }}
    >
      {name.slice(0, 1)}
    </span>
  );
}

export default function PlansApp() {
  /* ?screen=detail&tab=me opens the prototype straight on one screen, so a
     single screen can be linked to, screenshotted or reviewed on its own. */
  const initial = useMemo<Screen>(() => {
    if (typeof window === "undefined") return "splash";
    const wanted = new URLSearchParams(window.location.search).get("screen");
    const known: Screen[] = [
      "splash", "welcome", "phone", "otp", "age", "verify", "interests", "photo",
      "budget", "location", "safety", "plans", "matches", "create", "inbox", "me",
      "detail", "chat", "hosting", "settings", "blocked",
    ];
    return known.includes(wanted as Screen) ? (wanted as Screen) : "splash";
  }, []);
  const [screen, setScreen] = useState<Screen>(initial);
  const [plan, setPlan] = useState<Plan>(PLANS[0]);
  const [join, setJoin] = useState<Join>("open");
  const [joining, setJoining] = useState(false);
  const [picked, setPicked] = useState<string[]>(["Live music", "Coffee", "Street food"]);
  const [budget, setBudget] = useState(800);
  const [group, setGroup] = useState("4–6 people");
  const [city, setCity] = useState("Delhi");
  const [draft, setDraft] = useState({ cat: "Cafés", title: "", desc: "", date: "Sat, 14 Dec", budget: 600, limit: 5 });
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [tab, setTab] = useState<Screen>("plans");
  const [detailState, setDetailState] = useState<Join>("open");
  const [step, setStep] = useState(0);
  const [draftPlan, setDraftPlan] = useState<"draft" | "live">("draft");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [screen]);

  useEffect(() => {
    if (screen !== "splash") return;
    const t = setTimeout(() => setScreen("welcome"), 1500);
    return () => clearTimeout(t);
  }, [screen]);

  useEffect(() => {
    if (screen === "detail") setJoin(detailState);
  }, [detailState, screen]);

  function openPlan(p: Plan) {
    setPlan(p);
    setScreen("detail");
  }

  function request() {
    setJoining(true);
    setTimeout(() => {
      setJoining(false);
      setJoin("pending");
      setDetailState("pending");
    }, 900);
  }

  const isApp = ["plans", "matches", "inbox", "me"].includes(screen);

  return (
    <>
    <style>{`.plans-device{zoom:.56}@media(min-height:700px){.plans-device{zoom:.62}}@media(min-height:820px){.plans-device{zoom:.78}}@media(min-height:940px){.plans-device{zoom:1}}body:has([data-plans-root]) .grain, body:has([data-plans-root]) .cursor, body:has([data-plans-root]) > header, body:has([data-plans-root]) > footer { display: none !important; }[data-plans-root] ::-webkit-scrollbar{width:0;height:0}[data-plans-root]{scrollbar-width:none}`}</style>
    <main data-plans-root style={{ background: T.ink }} className="fixed inset-0 z-[240] overflow-y-auto px-4 py-10 text-ink sm:py-16">
      <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-14">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-12 lg:sticky lg:top-10 lg:mb-0 lg:flex-col lg:items-start lg:justify-start lg:gap-8">
          <div className="lg:max-w-[38ch]">
            <p style={{ ...inter, color: T.lime }} className="text-[11px] font-semibold uppercase tracking-[0.24em]">
              Product prototype — v1
            </p>
            <h1 style={{ ...ant, color: T.cream }} className="mt-2 text-[clamp(2.6rem,7vw,5rem)] uppercase leading-[0.86]">
              Plans<span style={{ color: T.pink }}>?</span>
            </h1>
            <p style={{ ...inter, color: "rgba(255,247,232,0.6)" }} className="mt-3 max-w-[38ch] text-[14px] leading-relaxed">
              Meet through plans, not profiles. Tap through the flow — every control on this page is live.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:max-w-[420px]">
            {(["open", "pending", "approved", "declined", "full", "cancelled"] as Join[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => { setDetailState(s); setScreen("detail"); }}
                className="rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize"
                style={{ ...inter, background: detailState === s ? T.lime : "rgba(255,247,232,0.1)", color: detailState === s ? T.ink : T.cream }}
              >
                {s === "open" ? "plan state: open" : s}
              </button>
            ))}
          </div>
        </header>

        <div ref={scroller} className="plans-device relative mx-auto overflow-hidden" style={{ width: 390, height: 844, borderRadius: 46, background: T.cream, boxShadow: "0 40px 120px -40px rgba(0,0,0,0.9)", border: "1px solid rgba(255,247,232,0.14)" }}>
          {screen === "splash" ? (
            <div className="flex h-full flex-col items-center justify-center" style={{ background: T.lime }}>
              <p style={{ ...ant, color: T.ink }} className="text-[86px] uppercase leading-none">
                Plans<span style={{ color: T.pink }}>?</span>
              </p>
              <p style={{ ...sg, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px]">
                Stop saying someday.
              </p>
            </div>
          ) : null}

          {screen === "welcome" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="px-6 pt-4">
                <div className="flex items-start justify-between">
                  <p style={{ ...ant, color: T.ink }} className="text-[46px] uppercase leading-[0.86]">
                    Plans<span style={{ color: T.pink }}>?</span>
                  </p>
                  <span style={{ ...inter, color: T.ink }} className="mt-2 text-[11px] uppercase tracking-[0.18em] opacity-50">
                    Delhi
                  </span>
                </div>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13.5px] leading-snug">
                  Meet ppl. Make plans. Go out.
                </p>
              </div>
              <div className="relative mt-5 flex-1 overflow-hidden px-4">
                <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
                  <img src="/images/plans/friends.jpg" alt="" className="h-full w-full rotate-[-1.5deg] rounded-[18px] object-cover" />
                  <img src="/images/plans/concert.jpg" alt="" className="h-full w-full rotate-[1.5deg] rounded-[18px] object-cover" />
                  <img src="/images/plans/cafe.jpg" alt="" className="h-full w-full rotate-[1deg] rounded-[18px] object-cover" />
                  <img src="/images/plans/streetfood.jpg" alt="" className="h-full w-full rotate-[-1deg] rounded-[18px] object-cover" />
                </div>
              </div>
              <div className="px-6 pb-8 pt-4">
                <div className="mb-4 flex items-center justify-between rounded-full px-3.5 py-2" style={{ background: T.white }}>
                  <span style={{ ...inter, color: T.ink, opacity: 0.6 }} className="text-[10.5px]">372 plans this week in Delhi</span>
                  <span style={{ ...inter, color: T.ink }} className="text-[10.5px] font-semibold">See all →</span>
                </div>
                <Btn bg={T.ink} onClick={() => setScreen("phone")}>Make my first plan</Btn>
                <button type="button" onClick={() => setScreen("plans")} className="mt-3 w-full py-2 text-[13px] font-medium opacity-60" style={{ ...inter, color: T.ink }}>
                  Just looking for now
                </button>
              </div>
            </div>
          ) : null}

          {screen === "phone" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex items-center gap-2 px-6 pt-3">
                <button type="button" onClick={() => setScreen("welcome")} style={{ ...inter, color: T.ink }} className="text-[13px] opacity-60">← Back</button>
              </div>
              <div className="px-6 pt-8">
                <p style={{ ...ant, color: T.ink }} className="text-[38px] uppercase leading-[0.9]">What’s<br />your number?</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px] leading-relaxed">
                  Only used to verify you. Never shown on your profile.
                </p>
                <div className="mt-8 flex items-center gap-3 rounded-2xl border px-4 py-4" style={{ borderColor: "rgba(21,21,21,0.2)" }}>
                  <span style={{ ...sg, color: T.ink }} className="text-[16px] font-semibold">+91</span>
                  <span className="h-5 w-px" style={{ background: "rgba(21,21,21,0.2)" }} />
                  <span style={{ ...sg, color: T.ink }} className="text-[16px] tracking-[0.08em]">98765 43210</span>
                </div>
                <p style={{ ...inter, color: T.ink, opacity: 0.45 }} className="mt-3 text-[11.5px]">
                  By continuing you agree to our terms and community rules.
                </p>
              </div>
              <div className="mt-auto px-6 pb-8">
                <Btn bg={T.pink} fg={T.white} onClick={() => setScreen("otp")}>Send code</Btn>
              </div>
            </div>
          ) : null}

          {screen === "otp" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="px-6 pt-8">
                <button type="button" onClick={() => setScreen("phone")} style={{ ...inter, color: T.ink }} className="text-[13px] opacity-60">← Back</button>
                <p style={{ ...ant, color: T.ink }} className="mt-6 text-[38px] uppercase leading-[0.9]">Enter the<br />4-digit code</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px]">Sent to +91 98765 43210</p>
                <div className="mt-8 flex gap-2.5">
                  {otp.map((d, i) => (
                    <div key={i} className="flex h-[58px] flex-1 items-center justify-center rounded-2xl border" style={{ ...sg, borderColor: d ? T.ink : "rgba(21,21,21,0.2)", background: d ? T.lime : "transparent", color: T.ink, fontSize: 22 }}>
                      {d || "·"}
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => setOtp(["4", "1", "0", "2"])} style={{ ...inter, color: T.ink }} className="mt-4 text-[12.5px] font-semibold underline underline-offset-4">
                  Autofill demo code
                </button>
              </div>
              <div className="mt-auto px-6 pb-8">
                <Btn bg={T.ink} disabled={otp.some((d) => !d)} onClick={() => setScreen("age")}>Verify</Btn>
                <p style={{ ...inter, color: T.ink, opacity: 0.45 }} className="mt-3 text-center text-[11.5px]">Resend in 0:24</p>
              </div>
            </div>
          ) : null}

          {screen === "age" ? (
            <div className="flex h-full flex-col px-6">
              <StatusBar />
              <div className="pt-14">
                <p style={{ ...ant, color: T.ink }} className="text-[40px] uppercase leading-[0.88]">Are you<br />18 or older?</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-4 text-[13.5px] leading-relaxed">
                  PLANS? is for adults only. We ask once and never show this on your profile.
                </p>
              </div>
              <div className="mt-auto pb-10">
                <Btn bg={T.lime} onClick={() => setScreen("verify")}>Yes, I’m 18+</Btn>
                <button type="button" onClick={() => setScreen("blocked" as Screen)} style={{ ...inter, color: T.ink }} className="mt-3 w-full py-3 text-[13px] opacity-60">
                  Not yet
                </button>
              </div>
            </div>
          ) : null}
          {screen === "verify" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex-1 overflow-y-auto px-6 pt-6">
                <p style={{ ...inter, color: T.ink }} className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-45">Step 3 of 8</p>
                <p style={{ ...ant, color: T.ink }} className="mt-3 text-[36px] uppercase leading-[0.9]">Prove you’re<br />a real person</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px] leading-relaxed">
                  Every host and guest is checked once. Your ID is not stored on your profile and never shared with other people.
                </p>
                <div className="mt-6 rounded-[24px] p-5" style={{ background: T.ink }}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full text-[18px]" style={{ background: T.lime, color: T.ink }}>▣</span>
                    <div>
                      <p style={{ ...sg, color: T.cream }} className="text-[14px] font-semibold">Government ID</p>
                      <p style={{ ...inter, color: "rgba(255,247,232,0.55)" }} className="text-[11.5px]">Passport, driving licence or Aadhaar</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {["Take or upload a photo", "We match the name to your profile", "The file is deleted after review"].map((t, i) => (
                      <div key={t} className="flex items-start gap-2.5">
                        <span style={{ ...inter, color: T.lime }} className="mt-[1px] text-[10px]">●</span>
                        <p style={{ ...inter, color: "rgba(255,247,232,0.78)" }} className="text-[12px] leading-snug">{t}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 rounded-2xl border px-4 py-3.5" style={{ borderColor: "rgba(21,21,21,0.14)" }}>
                  <p style={{ ...inter, color: T.ink }} className="text-[12px] leading-snug opacity-70">
                    Verification takes 24–48 hours. You can join plans and get approved while it’s pending — hosts just see a “verifying” badge.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-7 pt-3">
                <Btn bg={T.lime} onClick={() => setScreen("interests")}>Verify with ID</Btn>
                <button type="button" onClick={() => setScreen("interests")} style={{ ...inter, color: T.ink }} className="mt-3 w-full py-2 text-[12.5px] opacity-55">
                  Do it later
                </button>
              </div>
            </div>
          ) : null}

          {screen === "interests" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex-1 overflow-y-auto px-6 pt-6">
                <p style={{ ...inter, color: T.ink }} className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-45">Step 4 of 8</p>
                <p style={{ ...ant, color: T.ink }} className="mt-3 text-[36px] uppercase leading-[0.9]">What are<br />you into?</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px]">
                  Pick at least three. These decide which plans you see first — you can change them any time.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {INTERESTS.map((i) => (
                    <Chip key={i} active={picked.includes(i)} onClick={() => setPicked((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i])}>{i}</Chip>
                  ))}
                </div>
                <p style={{ ...inter, color: T.ink }} className="mt-4 text-[11.5px] opacity-50">{picked.length} selected</p>
              </div>
              <div className="px-6 pb-7 pt-3">
                <Btn bg={T.ink} disabled={picked.length < 3} onClick={() => setScreen("photo")}>Continue</Btn>
              </div>
            </div>
          ) : null}

          {screen === "photo" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex-1 overflow-y-auto px-6 pt-6">
                <p style={{ ...inter, color: T.ink }} className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-45">Step 5 of 8</p>
                <p style={{ ...ant, color: T.ink }} className="mt-3 text-[36px] uppercase leading-[0.9]">Put a face<br />to the plan</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px]">
                  One clear photo. No group shots — people need to spot you at the venue.
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full border-2 border-dashed" style={{ borderColor: "rgba(21,21,21,0.3)" }}>
                    <span style={{ ...inter, color: T.ink }} className="text-[11px] opacity-50">Add photo</span>
                  </div>
                  <div className="flex-1">
                    <p style={{ ...inter, color: T.ink }} className="text-[11px] uppercase tracking-[0.14em] opacity-45">Your name</p>
                    <div className="mt-1 border-b pb-1.5" style={{ borderColor: "rgba(21,21,21,0.25)" }}>
                      <span style={{ ...sg, color: T.ink }} className="text-[19px] font-semibold">Khushi</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl p-4" style={{ background: T.grey }}>
                  <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">Why we ask</p>
                  <p style={{ ...inter, color: T.ink, opacity: 0.65 }} className="mt-1 text-[12px] leading-snug">
                    Plans happen in person. A photo is how the group recognises each other at the gate.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-7 pt-3">
                <Btn bg={T.ink} onClick={() => setScreen("budget")}>Continue</Btn>
              </div>
            </div>
          ) : null}

          {screen === "budget" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex-1 overflow-y-auto px-6 pt-6">
                <p style={{ ...inter, color: T.ink }} className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-45">Step 6 of 8</p>
                <p style={{ ...ant, color: T.ink }} className="mt-3 text-[36px] uppercase leading-[0.9]">What’s a normal<br />night out?</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px]">
                  We use this to filter plans by cost — never to charge you.
                </p>
                <div className="mt-7 rounded-[22px] p-5" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.12)" }}>
                  <p style={{ ...ant, color: T.ink }} className="text-[44px] leading-none">₹{budget}</p>
                  <p style={{ ...inter, color: T.ink }} className="mt-1 text-[11.5px] opacity-50">per plan, on average</p>
                  <input
                    type="range"
                    min={100}
                    max={2000}
                    step={100}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="mt-4 w-full accent-[#151515]"
                  />
                  <div className="mt-1 flex justify-between">
                    <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-40">₹100</span>
                    <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-40">₹2000</span>
                  </div>
                </div>
                <p style={{ ...inter, color: T.ink }} className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] opacity-45">Comfortable group size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["2–3 people", "4–6 people", "7–10 people", "No preference"].map((g) => (
                    <Chip key={g} active={group === g} onClick={() => setGroup(g)}>{g}</Chip>
                  ))}
                </div>
              </div>
              <div className="px-6 pb-7 pt-3">
                <Btn bg={T.ink} onClick={() => setScreen("location")}>Continue</Btn>
              </div>
            </div>
          ) : null}

          {screen === "location" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex-1 overflow-y-auto px-6 pt-6">
                <p style={{ ...inter, color: T.ink }} className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-45">Step 7 of 8</p>
                <p style={{ ...ant, color: T.ink }} className="mt-3 text-[36px] uppercase leading-[0.9]">Where should<br />we look?</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-3 text-[13px] leading-relaxed">
                  We show the neighbourhood, never your exact location. Hosts share the meeting point only after you’re approved.
                </p>
                <div className="mt-6 space-y-2">
                  {["Delhi", "Mumbai", "Bengaluru", "Pune"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCity(c)}
                      className="flex w-full items-center justify-between rounded-2xl border px-4 py-3.5"
                      style={{ borderColor: city === c ? T.ink : "rgba(21,21,21,0.14)", background: city === c ? T.lime : "transparent" }}
                    >
                      <span style={{ ...sg, color: T.ink }} className="text-[14px] font-semibold">{c}</span>
                      <span style={{ ...inter, color: T.ink }} className="text-[13px]">{city === c ? "✓" : ""}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between rounded-2xl px-4 py-3.5" style={{ background: T.grey }}>
                  <div>
                    <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">Use my location</p>
                    <p style={{ ...inter, color: T.ink, opacity: 0.55 }} className="text-[11px]">Optional — improves nearby results</p>
                  </div>
                  <span className="relative inline-flex h-6 w-11 items-center rounded-full" style={{ background: T.ink }}>
                    <span className="ml-auto mr-1 h-4 w-4 rounded-full" style={{ background: T.cream }} />
                  </span>
                </div>
              </div>
              <div className="px-6 pb-7 pt-3">
                <Btn bg={T.ink} onClick={() => setScreen("safety")}>Continue</Btn>
              </div>
            </div>
          ) : null}

          {screen === "safety" ? (
            <div className="flex h-full flex-col">
              <StatusBar />
              <div className="flex-1 overflow-y-auto px-6 pt-6">
                <p style={{ ...inter, color: T.ink }} className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-45">Step 8 of 8</p>
                <p style={{ ...ant, color: T.ink }} className="mt-3 text-[36px] uppercase leading-[0.9]">Three rules,<br />then we go</p>
                <div className="mt-5 space-y-3">
                  {[
                    ["Meet in public", "Every plan starts somewhere busy. Coffee shops, parks, venues — not homes."],
                    ["You approve everyone", "Nobody joins your plan without you saying yes. You can remove anyone, any time."],
                    ["Leave whenever", "No explanation needed. Leaving a plan cancels the chat too."],
                  ].map(([t, d], i) => (
                    <div key={t} className="flex gap-3 rounded-2xl p-4" style={{ background: i === 0 ? T.ink : T.white, border: i === 0 ? "none" : "1.5px solid rgba(21,21,21,0.1)" }}>
                      <span style={{ ...ant, color: i === 0 ? T.lime : T.ink }} className="text-[26px] leading-none">{i + 1}</span>
                      <div>
                        <p style={{ ...sg, color: i === 0 ? T.cream : T.ink }} className="text-[13px] font-semibold">{t}</p>
                        <p style={{ ...inter, color: i === 0 ? "rgba(255,247,232,0.7)" : T.ink, opacity: i === 0 ? 1 : 0.6 }} className="mt-1 text-[11.5px] leading-snug">{d}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ ...inter, color: T.ink }} className="mt-4 text-[11.5px] leading-snug opacity-50">
                  Report and block live on every profile and every plan. We read every report.
                </p>
              </div>
              <div className="px-6 pb-7 pt-3">
                <Btn bg={T.pink} fg={T.white} onClick={() => setScreen("plans")}>Agree and start</Btn>
              </div>
            </div>
          ) : null}

          {screen === "blocked" ? (
            <div className="flex h-full flex-col justify-center px-7">
              <p style={{ ...ant, color: T.ink }} className="text-[46px] uppercase leading-[0.88]">Come back<br />when you’re 18</p>
              <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-4 text-[13px] leading-relaxed">
                PLANS? is only for adults. We’d rather turn you away now than put you in a room you shouldn’t be in.
              </p>
              <button type="button" onClick={() => setScreen("age")} style={{ ...inter, color: T.ink }} className="mt-6 self-start text-[12.5px] underline underline-offset-4 opacity-60">
                I made a mistake, go back
              </button>
            </div>
          ) : null}

          {screen === "plans" ? (
            <div className="flex h-full flex-col overflow-y-auto pb-24 [&>*]:shrink-0">
              <StatusBar />
              <div className="flex items-center justify-between px-5 pt-2">
                <p style={{ ...ant, color: T.ink }} className="text-[24px] uppercase leading-none">Plans<span style={{ color: T.pink }}>?</span></p>
                <div className="flex items-center gap-2">
                  <span style={{ ...inter, color: T.ink, background: T.white }} className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold">Delhi · 5 km</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: T.ink, color: T.cream }}>
                    <span style={{ ...inter }} className="text-[11px]">◉</span>
                  </span>
                </div>
              </div>

              <div className="px-5 pt-4">
                <p style={{ ...ant, color: T.ink }} className="text-[34px] uppercase leading-[0.88]">What’s the<br />plan today?</p>
                <div className="mt-3 flex items-center gap-2 rounded-full border px-4 py-2.5" style={{ borderColor: "rgba(21,21,21,0.18)" }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.45 }}><circle cx="5" cy="5" r="3.4" stroke={T.ink} strokeWidth="1.3"/><path d="M7.6 7.6 10.5 10.5" stroke={T.ink} strokeWidth="1.3" strokeLinecap="round"/></svg>
                  <span style={{ ...inter, color: T.ink, opacity: 0.4 }} className="text-[12.5px]">Search cafés, gigs, courts…</span>
                </div>
              </div>

              <div className="mt-4 flex gap-1.5 overflow-x-auto px-5 pb-1">
                {CATEGORIES.map((c, i) => (
                  <span key={c.label} className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2" style={{ background: i === 0 ? T.lime : T.white, border: i === 0 ? "none" : "1.5px solid rgba(21,21,21,0.1)" }}>
                    <span style={{ color: T.ink }} className="flex items-center"><CatIcon name={c.icon} size={12} /></span>
                    <span style={{ ...inter, color: T.ink }} className="text-[11.5px] font-medium">{c.label}</span>
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between px-5">
                <p style={{ ...sg, color: T.ink }} className="text-[13px] font-semibold">Tonight near you</p>
                <p style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-40">14 plans</p>
              </div>

              <div className="mt-2.5 space-y-3 px-5">
                {PLANS.slice(0, 3).map((pl) => (
                  <button key={pl.id} type="button" onClick={() => openPlan(pl)} className="block w-full text-left">
                    <PlanCard plan={pl} />
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-baseline justify-between px-5">
                <p style={{ ...sg, color: T.ink }} className="text-[13px] font-semibold">Because you like live music</p>
                <p style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-40">See all</p>
              </div>
              <div className="mt-2.5 flex gap-3 overflow-x-auto px-5 pb-2">
                {PLANS.slice(3).map((pl) => (
                  <button key={pl.id} type="button" onClick={() => openPlan(pl)} className="w-[220px] shrink-0 text-left">
                    <div className="relative overflow-hidden rounded-[18px]">
                      <img src={pl.img} alt="" className="h-[126px] w-full object-cover" />
                      <span className="absolute left-2.5 top-2.5 rounded-full px-2 py-0.5" style={{ background: T.cream, ...inter, fontSize: 9.5, fontWeight: 600, color: T.ink }}>{pl.cat}</span>
                    </div>
                    <p style={{ ...sg, color: T.ink }} className="mt-2 text-[13px] font-semibold leading-tight">{pl.title}</p>
                    <p style={{ ...inter, color: T.ink }} className="mt-1 text-[10.5px] opacity-55">{pl.date} · {pl.area.split(",")[0]} · {pl.going} going</p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {screen === "matches" ? (
            <div className="flex h-full flex-col overflow-y-auto pb-24 [&>*]:shrink-0">
              <StatusBar />
              <div className="px-5 pt-3">
                <p style={{ ...ant, color: T.ink }} className="text-[34px] uppercase leading-[0.9]">Matches</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.55 }} className="mt-2 text-[11.5px] leading-snug">
                  Plans that line up with your interests, free evenings and budget. No scores, no swiping — just reasons.
                </p>
                <div className="mt-3 flex gap-1.5">
                  <span className="rounded-full px-3 py-1.5" style={{ background: T.ink }}><span style={{ ...inter, color: T.cream }} className="text-[11px] font-semibold">Strong fit</span></span>
                  <span className="rounded-full border px-3 py-1.5" style={{ borderColor: "rgba(21,21,21,0.16)" }}><span style={{ ...inter, color: T.ink }} className="text-[11px]">Nearby</span></span>
                  <span className="rounded-full border px-3 py-1.5" style={{ borderColor: "rgba(21,21,21,0.16)" }}><span style={{ ...inter, color: T.ink }} className="text-[11px]">Free</span></span>
                </div>
              </div>

              <div className="mt-4 space-y-3 px-5">
                {PLANS.slice(0, 4).map((pl, i) => (
                  <button key={pl.id} type="button" onClick={() => openPlan(pl)} className="flex w-full items-stretch gap-3 rounded-[18px] p-2 text-left" style={{ background: i === 0 ? T.white : "transparent", border: i === 0 ? "1.5px solid rgba(21,21,21,0.1)" : "1.5px solid transparent" }}>
                    <img src={pl.img} alt="" className="h-[92px] w-[76px] rounded-[12px] object-cover" />
                    <div className="min-w-0 flex-1 py-1">
                      <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold leading-tight">{pl.title}</p>
                      <p style={{ ...inter, color: T.ink }} className="mt-0.5 text-[10.5px] opacity-55">{pl.date} · {pl.time}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {pl.tags.slice(0, 2).map((t) => (
                          <span key={t} className="rounded-full px-1.5 py-0.5" style={{ background: i === 0 ? T.lime : T.grey, ...inter, fontSize: 9, fontWeight: 600, color: T.ink }}>{t}</span>
                        ))}
                        <span className="rounded-full px-1.5 py-0.5" style={{ background: T.grey, ...inter, fontSize: 9, color: T.ink }}>{pl.spots} spots left</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {screen === "inbox" ? (
            <div className="flex h-full flex-col overflow-y-auto pb-24 [&>*]:shrink-0">
              <StatusBar />
              <div className="px-5 pt-3">
                <div className="flex items-baseline justify-between">
                  <p style={{ ...ant, color: T.ink }} className="text-[34px] uppercase leading-[0.9]">Inbox</p>
                  <span className="rounded-full px-2 py-0.5" style={{ background: T.pink, ...inter, fontSize: 10, fontWeight: 700, color: T.white }}>2 new</span>
                </div>
                <div className="mt-3 flex gap-1.5">
                  {["Requests", "Chats", "Alerts"].map((t, i) => (
                    <span key={t} className="rounded-full px-3 py-1.5" style={{ background: i === 0 ? T.ink : "transparent", border: i === 0 ? "none" : "1.5px solid rgba(21,21,21,0.14)" }}>
                      <span style={{ ...inter, color: i === 0 ? T.cream : T.ink }} className="text-[11px] font-medium">{t}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 px-5">
                <p style={{ ...inter, color: T.ink }} className="text-[10.5px] font-semibold uppercase tracking-[0.16em] opacity-40">Wants to join your plan</p>
                <div className="mt-2 rounded-[18px] p-3.5" style={{ background: T.lime }}>
                  <div className="flex items-center gap-2.5">
                    <Avatar name="Nikhil" tint={T.white} size={36} />
                    <div className="flex-1">
                      <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">Nikhil wants to join</p>
                      <p style={{ ...inter, color: T.ink, opacity: 0.65 }} className="text-[10.5px]">Rooftop Beats & Sunset · 2 spots left</p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <button type="button" onClick={() => setScreen("hosting")} className="flex-1 rounded-full py-2" style={{ background: T.ink }}><span style={{ ...inter, color: T.cream }} className="text-[11.5px] font-semibold">Review</span></button>
                    <button type="button" className="flex-1 rounded-full py-2" style={{ border: "1.5px solid rgba(21,21,21,0.35)" }}><span style={{ ...inter, color: T.ink }} className="text-[11.5px] font-semibold">Decline</span></button>
                  </div>
                </div>
              </div>

              <div className="mt-5 px-5">
                <p style={{ ...inter, color: T.ink }} className="text-[10.5px] font-semibold uppercase tracking-[0.16em] opacity-40">Your request</p>
                <div className="mt-2 flex items-center gap-3 rounded-[18px] border px-3.5 py-3" style={{ borderColor: "rgba(21,21,21,0.12)" }}>
                  <img src="/images/plans/gallery.jpg" alt="" className="h-11 w-11 rounded-[10px] object-cover" />
                  <div className="flex-1">
                    <p style={{ ...sg, color: T.ink }} className="text-[12px] font-semibold">Late Night at the Gallery</p>
                    <p style={{ ...inter, color: T.ink, opacity: 0.55 }} className="text-[10.5px]">Waiting on Ishaan · sent 2h ago</p>
                  </div>
                  <span className="rounded-full px-2 py-1" style={{ background: T.blue, ...inter, fontSize: 9.5, fontWeight: 600, color: T.ink }}>Pending</span>
                </div>
              </div>

              <div className="mt-5 px-5">
                <p style={{ ...inter, color: T.ink }} className="text-[10.5px] font-semibold uppercase tracking-[0.16em] opacity-40">Group chats</p>
                {[{ n: "Rooftop Beats crew", m: "Aarav: gate at 4:45, I’ll have the table", t: "12m" }, { n: "Badminton doubles", m: "You: bringing one spare racket", t: "1h" }].map((c, i) => (
                  <button key={c.n} type="button" onClick={() => setScreen("chat")} className="mt-2 flex w-full items-center gap-3 rounded-[16px] px-1 py-2.5 text-left">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: i === 0 ? T.ink : T.grey, color: i === 0 ? T.lime : T.ink }}><span style={{ ...inter }} className="text-[13px]">◉</span></span>
                    <div className="min-w-0 flex-1">
                      <p style={{ ...sg, color: T.ink }} className="truncate text-[12.5px] font-semibold">{c.n}</p>
                      <p style={{ ...inter, color: T.ink, opacity: 0.55 }} className="truncate text-[10.5px]">{c.m}</p>
                    </div>
                    <span style={{ ...inter, color: T.ink }} className="text-[9.5px] opacity-40">{c.t}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {screen === "me" ? (
            <div className="flex h-full flex-col overflow-y-auto pb-24 [&>*]:shrink-0">
              <StatusBar />
              <div className="px-5 pt-3">
                <p style={{ ...ant, color: T.ink }} className="text-[34px] uppercase leading-[0.9]">Me</p>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar name="Khushi" tint={T.lime} size={62} />
                  <div>
                    <p style={{ ...sg, color: T.ink }} className="text-[17px] font-semibold">Khushi, 24</p>
                    <p style={{ ...inter, color: T.ink }} className="text-[11px] opacity-55">Delhi · joined Nov 2026</p>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5" style={{ background: T.lime }}>
                      <span style={{ ...inter, color: T.ink }} className="text-[9px]">✓</span>
                      <span style={{ ...inter, color: T.ink }} className="text-[9.5px] font-semibold">Verified</span>
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[["04", "created"], ["11", "joined"], ["02", "hosting"]].map(([n, l]) => (
                    <div key={l} className="rounded-2xl px-3 py-2.5" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
                      <p style={{ ...ant, color: T.ink }} className="text-[22px] leading-none">{n}</p>
                      <p style={{ ...inter, color: T.ink }} className="mt-0.5 text-[9.5px] uppercase tracking-[0.12em] opacity-45">{l}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {picked.slice(0, 5).map((i) => (
                    <span key={i} className="rounded-full px-2.5 py-1" style={{ background: T.grey }}><span style={{ ...inter, color: T.ink }} className="text-[10.5px]">{i}</span></span>
                  ))}
                  <span className="rounded-full px-2.5 py-1" style={{ border: "1.5px solid rgba(21,21,21,0.14)" }}><span style={{ ...inter, color: T.ink }} className="text-[10.5px]">Edit</span></span>
                </div>
              </div>

              <div className="mt-5 px-5">
                {[
                  ["Your plans", "Created, joined, hosting"],
                  ["Interests & preferences", "Activities, budget, group size"],
                  ["Privacy & safety", "Visibility, blocking, reports"],
                  ["Verification", "ID check — verified"],
                  ["Settings & support", "Notifications, account"],
                ].map(([t, d]) => (
                  <button key={t} type="button" onClick={() => setScreen("settings")} className="flex w-full items-center justify-between border-b py-3 text-left" style={{ borderColor: "rgba(21,21,21,0.09)" }}>
                    <div>
                      <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">{t}</p>
                      <p style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-50">{d}</p>
                    </div>
                    <span style={{ ...inter, color: T.ink }} className="text-[13px] opacity-30">›</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {screen === "detail" ? <PlanDetail plan={plan} join={join} joining={joining} onBack={() => { setTab("plans"); setScreen("plans"); }} onRequest={request} onChat={() => setScreen("chat")} /> : null}

          {screen === "chat" ? (
            <div className="flex h-full flex-col" style={{ background: T.cream }}>
              <StatusBar />
              <div className="flex items-center gap-3 border-b px-4 py-2.5" style={{ borderColor: "rgba(21,21,21,0.1)" }}>
                <button type="button" onClick={() => setScreen("inbox")} style={{ ...inter, color: T.ink }} className="text-[14px] opacity-60">←</button>
                <div className="min-w-0 flex-1">
                  <p style={{ ...sg, color: T.ink }} className="truncate text-[12.5px] font-semibold">Rooftop Beats crew</p>
                  <p style={{ ...inter, color: T.ink }} className="text-[10px] opacity-50">5 people · Sat 14 Dec</p>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: T.ink, color: T.cream }}><span style={{ ...inter }} className="text-[10px]">⋯</span></span>
              </div>
              <div className="flex flex-1 flex-col justify-end space-y-3 overflow-y-auto px-4 py-4">
                <div className="mx-auto w-fit rounded-full px-3 py-1" style={{ background: T.grey }}><span style={{ ...inter, color: T.ink }} className="text-[9.5px]">You were approved by Aarav · today</span></div>
                {[
                  ["Aarav", "Gate at 4:45, I’ll have the corner table.", T.blue, "12m"],
                  ["Meher", "Coming from Saket, 10 min late max", T.soft, "9m"],
                  ["You", "Perfect. Bringing a friend? No — solo, see you there.", T.lime, "6m"],
                ].map(([n, m, tint, t]) => (
                  <div key={String(t)} className={"flex gap-2 " + (n === "You" ? "flex-row-reverse" : "")}>
                    <div className={"max-w-[78%] " + (n === "You" ? "text-right" : "")}>
                      <div className="rounded-[14px] px-3 py-2" style={{ background: n === "You" ? T.ink : T.white, border: n === "You" ? "none" : "1px solid rgba(21,21,21,0.08)" }}>
                        <p style={{ ...inter, color: n === "You" ? T.cream : T.ink }} className="text-[11.5px] leading-snug">{m}</p>
                      </div>
                      <p style={{ ...inter, color: T.ink }} className="mt-0.5 text-[9px] opacity-35">{(n === "You" ? "You · " : String(n) + " · ") + t}</p>
                    </div>
                  </div>
                ))}
                <div className="rounded-[14px] p-3" style={{ background: T.white, border: "1px dashed rgba(21,21,21,0.2)" }}>
                  <p style={{ ...inter, color: T.ink }} className="text-[10px] leading-snug opacity-55">
                    Chat opens only after you’re approved and closes when the plan ends. You can leave at any time without explaining.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t px-3 py-2.5" style={{ borderColor: "rgba(21,21,21,0.1)" }}>
                <div className="flex-1 rounded-full border px-4 py-2.5" style={{ borderColor: "rgba(21,21,21,0.16)" }}>
                  <span style={{ ...inter, color: T.ink, opacity: 0.4 }} className="text-[11.5px]">Message the group</span>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: T.pink, color: T.white }}><span style={{ ...inter }} className="text-[13px]">↑</span></span>
              </div>
            </div>
          ) : null}

          {screen === "hosting" ? (
            <div className="flex h-full flex-col overflow-y-auto pb-10 [&>*]:shrink-0">
              <StatusBar />
              <div className="flex items-center gap-2 px-5 pt-2">
                <button type="button" onClick={() => setScreen("inbox")} style={{ ...inter, color: T.ink }} className="text-[14px] opacity-60">←</button>
                <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">Rooftop Beats & Sunset</p>
              </div>
              <div className="px-5 pt-4">
                <p style={{ ...ant, color: T.ink }} className="text-[30px] uppercase leading-[0.9]">3 requests<br />to review</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.55 }} className="mt-2 text-[11.5px]">2 spots left. Nobody is added until you approve.</p>
              </div>
              <div className="mt-4 space-y-2.5 px-5">
                {[
                  { n: "Nikhil", age: 26, note: "Saw them at the last edition. Free after 4.", tint: T.blue, state: "New" },
                  { n: "Aditi", age: 23, note: "First plan on here — into indie sets.", tint: T.soft, state: "New" },
                  { n: "Rehan", age: 28, note: "Can bring a speaker if needed.", tint: T.lime, state: "Approved" },
                ].map((r) => (
                  <div key={r.n} className="rounded-[18px] p-3.5" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
                    <div className="flex items-center gap-2.5">
                      <Avatar name={r.n} tint={r.tint} size={38} />
                      <div className="flex-1">
                        <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">{r.n}, {r.age}</p>
                        <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="text-[10.5px] leading-snug">{r.note}</p>
                      </div>
                      <span className="rounded-full px-2 py-0.5" style={{ background: r.state === "Approved" ? T.lime : T.grey, ...inter, fontSize: 9, fontWeight: 600, color: T.ink }}>{r.state}</span>
                    </div>
                    {r.state !== "Approved" ? (
                      <div className="mt-2.5 flex gap-2">
                        <button type="button" className="flex-1 rounded-full py-2" style={{ background: T.ink }}><span style={{ ...inter, color: T.cream }} className="text-[11px] font-semibold">Approve</span></button>
                        <button type="button" className="flex-1 rounded-full py-2" style={{ border: "1.5px solid rgba(21,21,21,0.25)" }}><span style={{ ...inter, color: T.ink }} className="text-[11px]">Decline</span></button>
                      </div>
                    ) : (
                      <p style={{ ...inter, color: T.ink }} className="mt-2 text-[10.5px] opacity-45">Added to group chat · can be removed any time</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 px-5">
                <button type="button" className="w-full rounded-full border py-3" style={{ borderColor: "rgba(21,21,21,0.2)" }}><span style={{ ...inter, color: T.ink }} className="text-[12px] font-semibold">Edit plan</span></button>
                <button type="button" className="mt-2 w-full rounded-full border py-3" style={{ borderColor: "rgba(255,22,139,0.4)" }}><span style={{ ...inter, color: T.pink }} className="text-[12px] font-semibold">Cancel plan</span></button>
              </div>
            </div>
          ) : null}

          {screen === "settings" ? (
            <div className="flex h-full flex-col overflow-y-auto pb-10">
              <StatusBar />
              <div className="flex items-center gap-2 px-5 pt-2">
                <button type="button" onClick={() => setScreen("me")} style={{ ...inter, color: T.ink }} className="text-[14px] opacity-60">←</button>
                <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">Privacy & safety</p>
              </div>
              <div className="mt-5 space-y-2 px-5">
                {[["Profile visible to", "People in my city"], ["Show my name", "First name only"], ["Who can request to join", "Anyone verified"], ["Read receipts", "On"]].map(([t, v]) => (
                  <div key={t} className="flex items-center justify-between rounded-2xl px-3.5 py-3" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.08)" }}>
                    <span style={{ ...sg, color: T.ink }} className="text-[12px]">{t}</span>
                    <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-50">{v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 px-5">
                <div className="rounded-[18px] p-4" style={{ background: T.ink }}>
                  <p style={{ ...sg, color: T.cream }} className="text-[12.5px] font-semibold">Report something</p>
                  <p style={{ ...inter, color: "rgba(255,247,232,0.6)" }} className="mt-1 text-[10.5px] leading-snug">Reports go to a human, not a bot. We reply within 24 hours.</p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-full px-3 py-1.5" style={{ background: T.lime }}><span style={{ ...inter, color: T.ink }} className="text-[10.5px] font-semibold">Report a user</span></span>
                    <span className="rounded-full px-3 py-1.5" style={{ border: "1px solid rgba(255,247,232,0.3)" }}><span style={{ ...inter, color: T.cream }} className="text-[10.5px]">Report a plan</span></span>
                  </div>
                </div>
                <p style={{ ...inter, color: T.ink }} className="mt-4 text-[10.5px] leading-snug opacity-45">
                  Your phone number is never visible to anyone. Legal identity is only seen by the verification team.
                </p>
              </div>
            </div>
          ) : null}

          {screen === "create" ? <CreatePlan step={step} setStep={setStep} draft={draft} setDraft={setDraft} status={draftPlan} setStatus={setDraftPlan} onDone={() => { setScreen("plans"); setStep(0); setDraftPlan("draft"); }} /> : null}

          {isApp ? (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-around border-t px-3 pb-5 pt-2.5" style={{ background: "rgba(255,247,232,0.96)", borderColor: "rgba(21,21,21,0.1)", backdropFilter: "blur(12px)" }}>
              {([
                ["plans", "Plans", "◈"],
                ["matches", "Matches", "◉"],
                ["create", "Create", "+"],
                ["inbox", "Inbox", "▣"],
                ["me", "Me", "○"],
              ] as const).map(([key, label, icon]) => {
                const active = tab === key;
                if (key === "create") {
                  return (
                    <button key={key} type="button" onClick={() => { setTab("create"); setStep(0); setScreen("create"); }} className="flex flex-col items-center gap-0.5" style={{ marginTop: -18 }}>
                      <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: T.pink, color: T.white, boxShadow: "0 8px 20px -6px rgba(255,22,139,0.7)" }}>
                        <span style={{ ...inter }} className="text-[22px] font-light leading-none">+</span>
                      </span>
                      <span style={{ ...inter, color: T.ink }} className="text-[9px] font-semibold">Create</span>
                    </button>
                  );
                }
                return (
                  <button key={key} type="button" onClick={() => { setTab(key); setScreen(key); }} className="flex flex-col items-center gap-0.5 px-2">
                    <span style={{ opacity: active ? 1 : 0.38 }}><TabIcon name={key} color={T.ink} size={20} /></span>
                    <span style={{ ...inter, color: T.ink, opacity: active ? 1 : 0.4 }} className="text-[9px] font-medium">{label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

        </div>
      </div>
    </main>
    </>
  );
}

function CatIcon({ name, size = 20 }: { name: string; size?: number }) {
  const c = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "cafe") return (<svg {...c}><path d="M4 9h12v5.5A4.5 4.5 0 0 1 11.5 19h-3A4.5 4.5 0 0 1 4 14.5z" /><path d="M16 10.2h1.6a2.4 2.4 0 0 1 0 4.8H16" /><path d="M3 21h15" /></svg>);
  if (name === "music") return (<svg {...c}><path d="M9 17.2V6.4l9-1.8v10.8" /><circle cx="6.6" cy="17.6" r="2.6" /><circle cx="15.6" cy="15.8" r="2.6" /></svg>);
  if (name === "sport") return (<svg {...c}><circle cx="12" cy="12" r="8.2" /><path d="M4.4 9.6c4.9.6 10.3 4 12.6 9.4M8.2 20.2c.7-5 4-9.4 11-10.6" /></svg>);
  if (name === "food") return (<svg {...c}><path d="M4 11h16a8 8 0 0 1-8 8 8 8 0 0 1-8-8z" /><path d="M4 11h16" /><path d="M9.5 7.5c.6-1.4-.6-2 .1-3.4M13.5 7.5c.6-1.4-.6-2 .1-3.4" /></svg>);
  if (name === "art") return (<svg {...c}><rect x="4.2" y="4.6" width="15.6" height="14.8" rx="1.6" /><path d="M8 16.4l2.6-4.2 2 3 1.8-2.4 1.8 3.6" /><circle cx="9.2" cy="8.8" r="1.1" /></svg>);
  return (<svg {...c}><path d="M3 18.5l5.6-8 3.6 4.6 2.6-3 5.2 6.4" /><path d="M3 18.5h18" /><path d="M15.6 5.2a2.4 2.4 0 1 0 2.4 2.6" /></svg>);
}
function TabIcon({ name, color, size = 20 }: { name: string; color: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "plans") return (<svg {...common}><circle cx="12" cy="12" r="8.2" /><path d="M14.8 9.2 13 13l-3.8 1.8L11 11z" /></svg>);
  if (name === "matches") return (<svg {...common}><circle cx="9" cy="12" r="5.4" /><circle cx="15.4" cy="12" r="5.4" /></svg>);
  if (name === "inbox") return (<svg {...common}><path d="M4.5 6.8h15v9.4a1.6 1.6 0 0 1-1.6 1.6H6.1a1.6 1.6 0 0 1-1.6-1.6z" /><path d="M4.5 12h4l1.4 2.2h4.2L15.5 12h4" /></svg>);
  if (name === "me") return (<svg {...common}><circle cx="12" cy="9" r="3.4" /><path d="M5.5 19.2c1-3 3.4-4.4 6.5-4.4s5.5 1.4 6.5 4.4" /></svg>);
  return null;
}
function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className="overflow-hidden rounded-[20px]" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
      <div className="relative">
        <img src={plan.img} alt="" className="h-[148px] w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full px-2.5 py-1" style={{ background: T.lime }}>
          <span style={{ ...inter, color: T.ink }} className="text-[9.5px] font-bold uppercase tracking-wide">{plan.cat}</span>
        </span>
        <span className="absolute right-3 top-3 rounded-full px-2.5 py-1" style={{ background: "rgba(21,21,21,0.75)" }}>
          <span style={{ ...inter, color: T.cream }} className="text-[9.5px] font-semibold">{plan.spots} spots left</span>
        </span>
      </div>
      <div className="p-3.5">
        <p style={{ ...sg, color: T.ink }} className="text-[14px] font-semibold leading-tight">{plan.title}</p>
        <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
          <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-60">{plan.date} · {plan.time}</span>
          <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-60">{plan.area}</span>
          <span style={{ ...inter, color: T.ink }} className="text-[10.5px] font-medium">{plan.budget}</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar name={plan.host.name} tint={plan.host.tint} size={24} />
            <span style={{ ...inter, color: T.ink }} className="text-[10px] opacity-60">{plan.host.name} · {plan.going} going</span>
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: T.lime, color: T.ink }}>
            <span style={{ ...inter }} className="text-[11px]">→</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function PlanDetail({ plan, join, joining, onBack, onRequest, onChat }: {
  plan: Plan; join: Join; joining: boolean; onBack: () => void; onRequest: () => void; onChat: () => void;
}) {
  const st = STATUS[join];
  return (
    <div className="flex h-full flex-col">
      <div className="relative shrink-0" style={{ height: 300 }}>
        <img src={plan.img} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(21,21,21,0.45) 0%, rgba(21,21,21,0) 40%, rgba(21,21,21,0.55) 100%)" }} />
        <div className="absolute inset-x-0 top-0">
          <StatusBar dark />
        </div>
        <button type="button" onClick={onBack} className="absolute left-4 top-14 flex h-9 w-9 items-center justify-center rounded-full" style={{ background: "rgba(255,247,232,0.92)" }}>
          <span style={{ ...inter, color: T.ink }} className="text-[13px]">←</span>
        </button>
        <span className="absolute right-4 top-14 rounded-full px-2.5 py-1" style={{ background: st.bg }}>
          <span style={{ ...inter, color: st.fg }} className="text-[9.5px] font-bold uppercase tracking-wide">{st.label}</span>
        </span>
        <div className="absolute inset-x-4 bottom-4">
          <p style={{ ...inter, color: T.lime }} className="text-[9.5px] font-bold uppercase tracking-[0.2em]">{plan.cat}</p>
          <p style={{ ...ant, color: T.white }} className="mt-1 text-[30px] uppercase leading-[0.9]">{plan.title}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 pt-4 [&>*]:shrink-0">
        <div className="flex gap-2">
          {[["◷", plan.date], ["◴", plan.time], ["◉", plan.budget.split(" ")[0]]].map(([i, v]) => (
            <div key={String(v)} className="flex flex-1 items-center gap-1.5 rounded-xl px-2.5 py-2" style={{ background: T.grey }}>
              <span style={{ ...inter, color: T.ink }} className="text-[10px] opacity-60">{i}</span>
              <span style={{ ...inter, color: T.ink }} className="text-[10.5px] font-medium">{v}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-2xl px-3 py-2.5" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.1)" }}>
          <Avatar name={plan.host.name} tint={plan.host.tint} size={36} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p style={{ ...sg, color: T.ink }} className="text-[12.5px] font-semibold">{plan.host.name}</p>
              {plan.host.verified ? (
                <span className="rounded-full px-1.5 py-0.5" style={{ background: T.lime, ...inter, fontSize: 8, fontWeight: 700, color: T.ink }}>✓ VERIFIED</span>
              ) : (
                <span style={{ ...inter, color: T.ink }} className="rounded-full px-1.5 text-[8.5px] opacity-40">verifying</span>
              )}
            </div>
            <p style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-55">Host · {plan.host.plans} plans · replies in ~2h</p>
          </div>
          <span className="rounded-full border px-2 py-1" style={{ borderColor: "rgba(21,21,21,0.18)" }}><span style={{ ...inter, color: T.ink }} className="text-[9.5px]">View</span></span>
        </div>

        <p style={{ ...inter, color: T.ink }} className="mt-4 text-[12px] leading-[1.65] opacity-75">{plan.desc}</p>

        <div className="mt-4">
          <p style={{ ...sg, color: T.ink }} className="text-[12px] font-semibold">Who’s going</p>
          <div className="mt-2 flex items-center gap-1.5">
            {["Ananya", "Veer", "Simran", "Kabir"].slice(0, plan.going).map((n, i) => (
              <Avatar key={n} name={n} tint={[T.soft, T.blue, T.lime, T.lilac][i % 4]} size={30} />
            ))}
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-dashed" style={{ borderColor: "rgba(21,21,21,0.3)" }}>
              <span style={{ ...inter, color: T.ink }} className="text-[9.5px]">{plan.spots}</span>
            </span>
            <span style={{ ...inter, color: T.ink }} className="ml-1 text-[10px] opacity-50">{plan.spots} spots left</span>
          </div>
        </div>

        <div className="mt-4 rounded-xl px-3 py-2.5" style={{ background: T.grey }}>
          <p style={{ ...inter, color: T.ink }} className="text-[10px] leading-snug opacity-65">
            Meeting point is shared in the group chat once you’re approved. The plan is in a public venue.
          </p>
        </div>
      </div>

      <div className="shrink-0 border-t px-4 pb-6 pt-3" style={{ borderColor: "rgba(21,21,21,0.1)", background: T.cream }}>
        {join === "open" ? (
          <Btn bg={T.pink} fg={T.white} onClick={onRequest} disabled={joining}>{joining ? "Sending request…" : "Request to join"}</Btn>
        ) : null}
        {join === "pending" ? (
          <div>
            <Btn bg={T.ink} outline disabled>Request sent — waiting on {plan.host.name}</Btn>
            <p style={{ ...inter, color: T.ink }} className="mt-2 text-center text-[10px] opacity-45">You can withdraw any time before approval</p>
          </div>
        ) : null}
        {join === "approved" ? (
          <div>
            <Btn bg={T.lime} onClick={onChat}>You’re in — open group chat</Btn>
            <button type="button" style={{ ...inter, color: T.ink }} className="mt-2 w-full py-1 text-[10.5px] opacity-50">Plan details & direction</button>
          </div>
        ) : null}
        {join === "declined" ? (
          <div>
            <Btn bg={T.ink} outline disabled>Not approved this time</Btn>
            <p style={{ ...inter, color: T.ink }} className="mt-2 text-center text-[10px] opacity-45">No reason required. Similar plans are below.</p>
          </div>
        ) : null}
        {join === "full" ? (
          <div>
            <Btn bg={T.ink} disabled>Plan is full</Btn>
            <button type="button" style={{ ...inter, color: T.ink }} className="mt-2 w-full py-1 text-[10.5px] underline underline-offset-4 opacity-60">Join the waitlist</button>
          </div>
        ) : null}
        {join === "cancelled" ? (
          <div>
            <Btn bg={T.ink} outline disabled>Host cancelled this plan</Btn>
            <p style={{ ...inter, color: T.ink }} className="mt-2 text-center text-[10px] opacity-45">Anyone who was approved has been notified.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function CreatePlan({ step, setStep, draft, setDraft, status, setStatus, onDone }: {
  step: number; setStep: (n: number) => void;
  draft: { cat: string; title: string; desc: string; date: string; budget: number; limit: number };
  setDraft: (d: { cat: string; title: string; desc: string; date: string; budget: number; limit: number }) => void;
  status: "draft" | "live"; setStatus: (s: "draft" | "live") => void; onDone: () => void;
}) {
  const titles = ["What are we doing?", "The details", "When and where", "Review"];
  return (
    <div className="flex h-full flex-col">
      <StatusBar />
      <div className="flex items-center justify-between px-5 pt-2">
        <button type="button" onClick={() => (step === 0 ? onDone() : setStep(step - 1))} style={{ ...inter, color: T.ink }} className="text-[12px] opacity-55">←</button>
        <div className="flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-1 w-6 rounded-full" style={{ background: i <= step ? T.ink : "rgba(21,21,21,0.15)" }} />
          ))}
        </div>
        <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-45">{step + 1}/4</span>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-4">
        <p style={{ ...ant, color: T.ink }} className="text-[28px] uppercase leading-[0.92]">{titles[step]}</p>

        {step === 0 ? (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {CATEGORIES.map((c) => (
              <button key={c.label} type="button" onClick={() => setDraft({ ...draft, cat: c.label })} className="rounded-2xl px-2 py-4 text-center" style={{ background: draft.cat === c.label ? T.lime : T.white, border: "1.5px solid " + (draft.cat === c.label ? T.ink : "rgba(21,21,21,0.1)") }}>
                <span style={{ color: T.ink }} className="mx-auto block"><CatIcon name={c.icon} size={22} /></span>
                <span style={{ ...inter, color: T.ink }} className="mt-1 block text-[10.5px] font-medium">{c.label}</span>
              </button>
            ))}
          </div>
        ) : null}

        {step === 1 ? (
          <div className="mt-4 space-y-4">
            <div>
              <p style={{ ...inter, color: T.ink }} className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-45">Title</p>
              <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Sunday picnic, bring nothing" className="mt-1.5 w-full border-b bg-transparent pb-2 outline-none" style={{ ...sg, color: T.ink, fontSize: 16, borderColor: "rgba(21,21,21,0.2)" }} />
            </div>
            <div>
              <p style={{ ...inter, color: T.ink }} className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-45">What happens</p>
              <textarea value={draft.desc} onChange={(e) => setDraft({ ...draft, desc: e.target.value })} rows={4} placeholder="Two hours, six people, one mat. Say what you’re bringing." className="mt-1.5 w-full resize-none rounded-2xl border bg-transparent p-3 outline-none" style={{ ...inter, color: T.ink, fontSize: 12, borderColor: "rgba(21,21,21,0.18)" }} />
            </div>
            <div className="rounded-2xl p-3" style={{ background: T.grey }}>
              <p style={{ ...inter, color: T.ink }} className="text-[10px] leading-snug opacity-60">A good title says the activity and the vibe: “Badminton doubles, all levels” beats “Let’s play!”</p>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl p-3.5" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
              <p style={{ ...inter, color: T.ink }} className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-45">Date</p>
              <div className="mt-2 flex gap-1.5">
                {["Sat 14", "Sun 15", "Tue 17", "Fri 20"].map((d) => (
                  <button key={d} type="button" onClick={() => setDraft({ ...draft, date: d })} className="flex-1 rounded-xl py-2" style={{ background: draft.date === d ? T.ink : T.grey }}>
                    <span style={{ ...inter, color: draft.date === d ? T.cream : T.ink }} className="text-[10.5px] font-medium">{d}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl px-3.5 py-3" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
              <div className="flex items-center justify-between">
                <span style={{ ...inter, color: T.ink }} className="text-[11px]">Budget per person</span>
                <span style={{ ...sg, color: T.ink }} className="text-[13px] font-semibold">₹{draft.budget}</span>
              </div>
              <input type="range" min={0} max={2000} step={100} value={draft.budget} onChange={(e) => setDraft({ ...draft, budget: Number(e.target.value) })} className="mt-1 w-full accent-[#151515]" />
            </div>
            <div className="rounded-2xl p-3.5" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
              <p style={{ ...inter, color: T.ink }} className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-45">People</p>
              <div className="mt-2 flex gap-1.5">
                {[3, 4, 5, 6, 8].map((n) => (
                  <button key={n} type="button" onClick={() => setDraft({ ...draft, limit: n })} className="flex-1 rounded-xl py-2" style={{ background: draft.limit === n ? T.ink : T.grey }}>
                    <span style={{ ...inter, color: draft.limit === n ? T.cream : T.ink }} className="text-[10.5px] font-medium">{n}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl px-3.5 py-3" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
              <div>
                <p style={{ ...inter, color: T.ink }} className="text-[11px]">Venue</p>
                <p style={{ ...inter, color: T.ink }} className="text-[10px] opacity-50">Lodhi Garden, Gate 2</p>
              </div>
              <span style={{ ...inter, color: T.ink }} className="text-[10px] underline underline-offset-4 opacity-60">Change</span>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-4">
            <div className="overflow-hidden rounded-[20px]" style={{ background: T.white, border: "1.5px solid rgba(21,21,21,0.09)" }}>
              <div className="p-3.5">
                <span className="rounded-full px-2 py-0.5" style={{ background: T.lime }}><span style={{ ...inter, color: T.ink }} className="text-[9px] font-bold uppercase">{draft.cat}</span></span>
                <p style={{ ...sg, color: T.ink }} className="mt-2 text-[15px] font-semibold leading-tight">{draft.title || "Sunday picnic, bring nothing"}</p>
                <p style={{ ...inter, color: T.ink, opacity: 0.6 }} className="mt-1.5 text-[11px] leading-snug">{draft.desc || "I bring the mat, the speaker and a flask of chai. You bring whatever you want to eat."}</p>
                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                  <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-60">{draft.date} · 4:00 PM</span>
                  <span style={{ ...inter, color: T.ink }} className="text-[10.5px] opacity-60">{draft.limit} people max</span>
                  <span style={{ ...inter, color: T.ink }} className="text-[10.5px] font-medium">₹{draft.budget} each</span>
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-2xl p-3.5" style={{ background: T.grey }}>
              <p style={{ ...inter, color: T.ink }} className="text-[10.5px] leading-snug opacity-70">
                You’ll approve every request yourself. Nobody sees the exact meeting point until then.
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="shrink-0 px-5 pb-7 pt-3">
        {step < 3 ? (
          <Btn bg={T.ink} onClick={() => setStep(step + 1)}>Continue</Btn>
        ) : (
          <Btn bg={T.pink} fg={T.white} onClick={() => { setStatus("live"); }}>Publish plan</Btn>
        )}
      </div>

      {status === "live" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-7 text-center" style={{ background: T.lime }}>
          <span className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: T.ink, color: T.lime }}><span style={{ ...inter }} className="text-[24px]">✓</span></span>
          <p style={{ ...ant, color: T.ink }} className="mt-5 text-[34px] uppercase leading-[0.9]">It’s live</p>
          <p style={{ ...inter, color: T.ink, opacity: 0.65 }} className="mt-2 text-[12.5px] leading-snug">
            People nearby can see it now. Requests land in your inbox — approve them yourself.
          </p>
          <div className="mt-6 w-full">
            <Btn bg={T.ink} onClick={onDone}>See my plan</Btn>
          </div>
        </div>
      ) : null}
    </div>
  );
}
