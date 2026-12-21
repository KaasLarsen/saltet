"use client";

import { FormEvent, useId, useState } from "react";
import { useRouter } from "next/navigation";

interface WineSearchFormProps {
  initialQuery?: string;
  variant?: "home" | "page";
  className?: string;
  autoFocus?: boolean;
}

export function WineSearchForm({
  initialQuery = "",
  variant = "page",
  className = "",
  autoFocus = false,
}: WineSearchFormProps) {
  const router = useRouter();
  const inputId = useId();
  const [query, setQuery] = useState(initialQuery);
  const isHome = variant === "home";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/vin?q=${encodeURIComponent(q)}` : "/vin");
  }

  return (
    <form onSubmit={onSubmit} className={`w-full ${className}`} role="search">
      <label htmlFor={inputId} className="sr-only">
        Hvad skal I have at spise?
      </label>
      <div
        className={`flex overflow-hidden rounded-2xl border-2 ${
          isHome
            ? "border-bone/40 bg-iron/80 shadow-[4px_4px_0_0_rgba(255,92,57,0.75)]"
            : "border-bone/25 bg-ash shadow-[3px_3px_0_0_rgba(255,92,57,0.55)]"
        }`}
      >
        <input
          id={inputId}
          type="search"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Flæskesteg, bøf, laks, pizza…"
          className={`min-w-0 flex-1 bg-transparent px-4 py-3.5 text-bone outline-none placeholder:text-smoke ${
            isHome ? "text-base md:text-lg" : "text-sm"
          }`}
          autoComplete="off"
          autoFocus={autoFocus}
        />
        <button
          type="submit"
          className={`shrink-0 border-l-2 px-5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors ${
            isHome
              ? "border-bone/40 bg-wood text-bone hover:bg-herb hover:text-iron"
              : "border-bone/25 bg-wood text-bone hover:bg-herb hover:text-iron"
          }`}
        >
          Find vin
        </button>
      </div>
    </form>
  );
}
