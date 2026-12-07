"use client";

import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  SEARCH_SUGGESTION_MIN_CHARS,
  SEARCH_SUGGESTION_TYPE_LABELS,
  type SearchSuggestion,
} from "@/lib/search-suggestion-shared";

interface SearchFormProps {
  initialQuery?: string;
  variant?: "hero" | "page";
  className?: string;
}

const DEBOUNCE_MS = 200;

export function SearchForm({
  initialQuery = "",
  variant = "hero",
  className = "",
}: SearchFormProps) {
  const router = useRouter();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const q = query.trim();
    if (q.length < SEARCH_SUGGESTION_MIN_CHARS) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search-suggestions?q=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as { suggestions?: SearchSuggestion[] };
        const next = Array.isArray(data.suggestions) ? data.suggestions : [];
        setSuggestions(next);
        setActiveIndex(-1);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }, DEBOUNCE_MS);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const canShowSuggestions =
    query.trim().length >= SEARCH_SUGGESTION_MIN_CHARS && suggestions.length > 0;
  const showList = focused && open && canShowSuggestions;

  function updateQuery(next: string) {
    setQuery(next);
    setOpen(true);
    if (next.trim().length < SEARCH_SUGGESTION_MIN_CHARS) {
      setSuggestions([]);
      setActiveIndex(-1);
    }
  }

  function goToSuggestion(suggestion: SearchSuggestion) {
    setOpen(false);
    setActiveIndex(-1);
    setQuery(suggestion.title);
    router.push(suggestion.href);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (showList && activeIndex >= 0 && suggestions[activeIndex]) {
      goToSuggestion(suggestions[activeIndex]);
      return;
    }
    const q = query.trim();
    setOpen(false);
    router.push(q ? `/opskrifter?q=${encodeURIComponent(q)}` : "/opskrifter");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      if (showList) {
        e.preventDefault();
        setOpen(false);
        setActiveIndex(-1);
      }
      return;
    }

    if (!showList && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      if (canShowSuggestions) {
        e.preventDefault();
        setOpen(true);
        setActiveIndex(e.key === "ArrowDown" ? 0 : suggestions.length - 1);
      }
      return;
    }

    if (!showList) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    }
  }

  const isHero = variant === "hero";

  return (
    <form onSubmit={onSubmit} className={`w-full ${className}`} role="search">
      <label htmlFor="recipe-search" className="sr-only">
        Søg efter opskrift, guide eller grej
      </label>
      <div ref={wrapRef} className="relative z-30 w-full">
        <div
          className={`flex overflow-hidden rounded-2xl border-2 ${
            isHero
              ? "border-bone/40 bg-iron/70 shadow-[4px_4px_0_0_rgba(212,255,0,0.85)] backdrop-blur-sm"
              : "border-bone/25 bg-ash shadow-[3px_3px_0_0_rgba(255,92,57,0.55)]"
          }`}
        >
          <input
            id="recipe-search"
            type="search"
            name="q"
            role="combobox"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              showList && activeIndex >= 0
                ? `${listId}-option-${activeIndex}`
                : undefined
            }
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            onFocus={() => {
              setFocused(true);
              setOpen(true);
            }}
            onBlur={() => setFocused(false)}
            onKeyDown={onKeyDown}
            placeholder="Søg efter opskrift, guide eller grej…"
            className={`min-w-0 flex-1 bg-transparent px-4 py-3.5 text-bone outline-none placeholder:text-smoke ${
              isHero ? "text-base md:text-lg" : "text-sm"
            }`}
            autoComplete="off"
          />
          <button
            type="submit"
            className={`shrink-0 border-l-2 px-5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors ${
              isHero
                ? "border-bone/40 bg-herb text-iron hover:bg-bone"
                : "border-bone/25 bg-wood text-bone hover:bg-herb hover:text-iron"
            }`}
          >
            Søg
          </button>
        </div>

        {showList ? (
          <ul
            id={listId}
            role="listbox"
            className={`absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-2xl border-2 ${
              isHero
                ? "border-bone/40 bg-iron/95 shadow-[4px_4px_0_0_rgba(212,255,0,0.55)]"
                : "border-bone/25 bg-ash shadow-[3px_3px_0_0_rgba(255,92,57,0.4)]"
            }`}
          >
            {suggestions.map((suggestion, index) => {
              const active = index === activeIndex;
              return (
                <li
                  key={`${suggestion.type}-${suggestion.href}`}
                  role="presentation"
                >
                  <button
                    type="button"
                    id={`${listId}-option-${index}`}
                    role="option"
                    aria-selected={active}
                    className={`flex w-full items-baseline gap-3 px-4 py-3 text-left transition-colors ${
                      active ? "bg-bone/10" : "hover:bg-bone/8"
                    }`}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => goToSuggestion(suggestion)}
                  >
                    <span
                      className={`min-w-0 flex-1 leading-snug ${
                        isHero ? "text-base text-bone" : "text-sm text-bone"
                      }`}
                    >
                      {suggestion.title}
                    </span>
                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-smoke">
                      {SEARCH_SUGGESTION_TYPE_LABELS[suggestion.type]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </form>
  );
}
