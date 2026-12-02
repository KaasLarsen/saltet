import type { Metadata } from "next";
import { FavoritesPageClient } from "@/components/FavoritesPageClient";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Favoritter",
  description: `Dine gemte opskrifter på ${siteConfig.name} — lagret lokalt i din browser.`,
  alternates: { canonical: absoluteUrl("/favoritter") },
  robots: { index: false, follow: true },
};

export default function FavoritterPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <div className="text-center">
        <p className="mb-4 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
          Gemt lokalt
        </p>
        <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
          Favoritter
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-bone/55">
          Opskrifter du har gemt med hjertet. De ligger kun i denne browser —
          ikke på en konto.
        </p>
      </div>
      <FavoritesPageClient />
    </div>
  );
}
