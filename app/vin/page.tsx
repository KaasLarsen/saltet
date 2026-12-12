import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard } from "@/components/GuideCard";
import { WinePicks } from "@/components/WinePicks";
import { WineSearchForm } from "@/components/WineSearchForm";
import { getGuide } from "@/lib/guides";
import { absoluteUrl } from "@/lib/seo";
import { getAllWinePairings, matchWinePairing } from "@/lib/wine";

export const metadata: Metadata = {
  title: "Vin",
  description:
    "Skriv hvad I skal have at spise, og få tre konkrete vine fra vores partnere — med link til opskrifterne der passer.",
  alternates: { canonical: absoluteUrl("/vin") },
};

interface VinPageProps {
  searchParams: Promise<{ q?: string }>;
}

const LONG_GUIDES = ["roedvin-til-juleaften", "champagne-til-nytaarsaften"] as const;

export default async function VinPage({ searchParams }: VinPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const match = query ? matchWinePairing(query) : null;
  const pairings = getAllWinePairings();
  const longGuides = LONG_GUIDES.map((slug) => getGuide(slug)).filter(
    (guide) => Boolean(guide)
  );

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-wood px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-bone">
          Retten først · Flasken bagefter
        </p>
        <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
          Vin
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-bone/55">
          Skriv hvad I skal have at spise. Vi matcher tre flasker fra
          vinpartnerne — og linker til opskrifterne bagefter.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-xl">
        <WineSearchForm key={query} initialQuery={query} />
      </div>

      {query ? (
        <section className="mt-12" aria-live="polite">
          {match ? (
            <>
              <div className="mb-8 text-center">
                <h2 className="font-serif text-3xl uppercase tracking-wide text-bone">
                  Tre bud til {match.dish.toLowerCase()}
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm text-bone/55">
                  {match.description}
                </p>
              </div>
              <WinePicks pairing={match} />
              <p className="mt-8 text-center">
                <Link
                  href={`/vin/${match.slug}`}
                  className="inline-flex rounded-lg border-2 border-wood/60 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
                >
                  Se vin til {match.dish.toLowerCase()}
                </Link>
              </p>
            </>
          ) : (
            <div className="rounded-2xl border-2 border-bone/15 bg-ash/40 px-5 py-8 text-center">
              <h2 className="font-serif text-2xl uppercase tracking-wide text-bone">
                Ingen fast trio til «{query}»
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-bone/60">
                Vi matcher kun retter, hvor vi har tre rigtige flasker. Prøv
                flæskesteg, bøf, kylling, laks, pizza eller nytår — eller vælg
                en guide herunder.
              </p>
            </div>
          )}
        </section>
      ) : null}

      <section className="mt-16">
        <h2 className="mb-8 text-center font-serif text-3xl uppercase tracking-wide text-bone">
          Vin til retten
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {pairings.map((pairing) => (
            <GuideCard
              key={pairing.slug}
              href={`/vin/${pairing.slug}`}
              guide={{
                title: pairing.title,
                slug: pairing.slug,
                description: pairing.description,
                tags: [pairing.dish],
                image: pairing.image,
                imageAlt: pairing.imageAlt,
              }}
            />
          ))}
        </div>
      </section>

      {longGuides.length > 0 ? (
        <section className="mt-16 text-center">
          <h2 className="font-serif text-2xl uppercase tracking-wide text-bone">
            Længere vin-guides
          </h2>
          <ul className="mt-6 flex flex-col items-center gap-3">
            {longGuides.map((guide) =>
              guide ? (
                <li key={guide.slug}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="text-sm font-semibold text-herb underline decoration-herb/40 underline-offset-2 hover:text-pool"
                  >
                    {guide.title}
                  </Link>
                </li>
              ) : null
            )}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
