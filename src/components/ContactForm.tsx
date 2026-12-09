"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const projectTypes = ["Brand identity", "Website design", "Packaging & print", "Something else"];
const budgets = ["Under ₹50k", "₹50k – ₹1L", "₹1L – ₹3L", "Not sure yet"];

const fieldClass =
  "mt-2 w-full border-b border-eastbay/30 bg-transparent pb-2 text-[1.02rem] text-eastbay placeholder:text-eastbay/30 focus:border-eastbay focus:outline-none";

export default function ContactForm() {
  const [types, setTypes] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const toggleType = (type: string) => {
    setTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type],
    );
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const budget = String(data.get("budget") ?? "");
    const details = String(data.get("details") ?? "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project: ${types.length ? types.join(", ") : "Not specified"}`,
      `Budget: ${budget || "Not specified"}`,
      "",
      details,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Project enquiry — ${name || "new project"}`,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-10" noValidate={false}>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="mono-label text-eastbay/60">Name *</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mono-label text-eastbay/60">Email *</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@studio.com"
            className={fieldClass}
          />
        </label>
      </div>

      <fieldset>
        <legend className="mono-label text-eastbay/60">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {projectTypes.map((type) => {
            const active = types.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleType(type)}
                aria-pressed={active}
                className={`mono-label rounded-full border px-4 py-2 transition-colors duration-300 ${
                  active
                    ? "border-eastbay bg-eastbay text-rum"
                    : "border-eastbay/25 text-eastbay/70 hover:border-eastbay"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="mono-label text-eastbay/60">Approximate budget</span>
          <select name="budget" defaultValue="" className={`${fieldClass} cursor-pointer`}>
            <option value="" disabled>
              Pick a range
            </option>
            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </label>
        <div className="hidden sm:block" aria-hidden="true" />
      </div>

      <label className="block">
        <span className="mono-label text-eastbay/60">Share more details *</span>
        <textarea
          name="details"
          required
          rows={4}
          placeholder="What are you building, and what does good look like?"
          className={`${fieldClass} resize-none`}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="mono-label max-w-[42ch] text-eastbay/40">
          Opens your email app with everything filled in.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center gap-3 rounded-full bg-eastbay px-6 py-4 text-rum transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span className="mono-label">Send enquiry</span>
          <svg
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className="mono-label min-h-5 text-eastbay" role="status" aria-live="polite">
        {status === "sent"
          ? "Draft ready — send it from your mail app. If nothing opened, email me directly."
          : ""}
      </p>
    </form>
  );
}