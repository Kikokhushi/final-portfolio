import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PLANS? — product prototype",
  description: "Activity-first social discovery. Meet through plans, not profiles.",
};

export default function PlansLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
      />
      {children}
    </>
  );
}
