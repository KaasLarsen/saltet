"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { PriceRunnerOfficialWidget } from "@/components/PriceRunnerOfficialWidget";
import {
  DAILY_FIND_DELAY_MS,
  dismissDailyFind,
  resolveDailyFind,
  shouldShowDailyFind,
  type ResolvedDailyFind,
} from "@/lib/daily-find";

export function DailyFindPopup() {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [find, setFind] = useState<ResolvedDailyFind | null>(null);

  useEffect(() => {
    if (!shouldShowDailyFind()) return;
    const resolved = resolveDailyFind();
    if (!resolved) return;

    const timer = window.setTimeout(() => {
      if (!shouldShowDailyFind()) return;
      setFind(resolved);
    }, DAILY_FIND_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!find) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [find]);

  function close() {
    dismissDailyFind();
    setFind(null);
  }

  if (!find) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-iron/75"
        onClick={close}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-rise relative z-10 flex max-h-[min(92vh,46rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-bone/20 bg-ash shadow-[6px_6px_0_0_rgba(212,255,0,0.55)]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-bone/10 px-5 py-4">
          <div className="min-w-0">
            <p className="mb-2 inline-flex rotate-[-1.5deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-iron">
              Dagens fund
            </p>
            <h2
              id={titleId}
              className="font-serif text-2xl uppercase tracking-wide text-bone"
            >
              {find.label}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-bone/60">{find.blurb}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="shrink-0 rounded-lg border-2 border-bone/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/70 transition-colors hover:border-herb hover:text-herb"
          >
            Luk
          </button>
        </div>

        <div className="overflow-y-auto px-3 py-4 sm:px-5">
          <div className="daily-find-widget overflow-hidden rounded-xl bg-white">
            <PriceRunnerOfficialWidget
              productId={find.productId}
              fallbackHref={find.fallbackHref}
              offerLimit={3}
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px]">
            <a
              href={find.fallbackHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="font-semibold text-herb underline-offset-2 hover:underline"
            >
              Åbn på PriceRunner
            </a>
            {find.href && find.hrefLabel ? (
              <Link
                href={find.href}
                className="text-bone/55 underline-offset-2 hover:text-herb hover:underline"
                onClick={close}
              >
                {find.hrefLabel}
              </Link>
            ) : null}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-bone/40">
            Links kan give Saltet provision. Priser kommer fra PriceRunner.
          </p>
        </div>
      </div>
    </div>
  );
}
