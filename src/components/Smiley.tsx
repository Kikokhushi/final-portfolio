import type { CSSProperties } from "react";

export default function Smiley({
  className = "",
  filled = false,
  style,
}: {
  className?: string;
  filled?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`draw text-eastbay ${className}`}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M62 9c22-2 42 11 47 33 5 23-6 47-26 56-20 9-45 3-57-14C14 68 15 45 27 30 36 19 49 12 62 9Z"
        fill={filled ? "var(--color-rum)" : "none"}
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        style={{ ["--dash" as string]: "340", ["--delay" as string]: "220ms" }}
      />
      <path
        d="M44 44v10M76 44v10"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        style={{ ["--dash" as string]: "20", ["--delay" as string]: "760ms" }}
      />
      <path
        d="M40 72c6 10 14 15 24 15s18-5 22-15"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        style={{ ["--dash" as string]: "90", ["--delay" as string]: "900ms" }}
      />
    </svg>
  );
}