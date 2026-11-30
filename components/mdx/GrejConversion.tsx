import Link from "next/link";
import type { ReactNode } from "react";

interface TopPicksProps {
  title?: string;
  children: ReactNode;
}

/** TL;DR-overblik øverst i købsguides — widgets under hvert GrejPick. */
export function TopPicks({
  title = "Hurtigt overblik",
  children,
}: TopPicksProps) {
  return (
    <section
      aria-label={title}
      className="my-10 rounded-2xl border-2 border-herb/40 bg-ash/50 px-4 py-5 sm:px-6 sm:py-6"
    >
      <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
        {title}
      </p>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

interface GrejPickProps {
  badge: string;
  title: string;
  children: ReactNode;
}

/** Ét topvalg med badge, kort begrundelse og typisk PriceRunnerWidget. */
export function GrejPick({ badge, title, children }: GrejPickProps) {
  return (
    <div className="border-t border-bone/15 pt-5 first:border-t-0 first:pt-0">
      <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood">
        {badge}
      </p>
      <p className="mb-2 font-serif text-xl uppercase tracking-wide text-bone">
        {title}
      </p>
      <div className="[&>aside]:my-4 [&>p]:mb-3 [&>p]:leading-relaxed [&>p]:text-bone/70">
        {children}
      </div>
    </div>
  );
}

interface BuyIfProps {
  buy: ReactNode;
  skip: ReactNode;
}

/** Køb hvis / Lad være hvis — fjerner tvivl før prisklik. */
export function BuyIf({ buy, skip }: BuyIfProps) {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border-2 border-herb/35 bg-herb/10 px-4 py-3">
        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-herb">
          Køb hvis
        </p>
        <div className="text-sm leading-relaxed text-bone/75 [&_p]:mb-0">
          {buy}
        </div>
      </div>
      <div className="rounded-xl border-2 border-bone/20 bg-iron/40 px-4 py-3">
        <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/55">
          Lad være hvis
        </p>
        <div className="text-sm leading-relaxed text-bone/65 [&_p]:mb-0">
          {skip}
        </div>
      </div>
    </div>
  );
}

interface GrejPromoProps {
  href: string;
  label?: string;
  children: ReactNode;
}

/** Opskrifts-callout der sender læsere ind i en købsguide. */
export function GrejPromo({
  href,
  label = "Grej",
  children,
}: GrejPromoProps) {
  return (
    <aside className="my-8 rounded-2xl border-2 border-herb bg-herb/10 px-5 py-4 text-left shadow-[4px_4px_0_0_rgba(74,155,90,0.35)]">
      <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
        {label}
      </p>
      <div className="mb-3 leading-relaxed text-bone/75">{children}</div>
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-sm font-semibold text-herb underline decoration-herb/40 underline-offset-2 hover:text-pool hover:decoration-pool"
      >
        Læs guiden →
      </Link>
    </aside>
  );
}
