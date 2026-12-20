import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import { PriceRunnerWidget } from "@/components/PriceRunnerWidget";
import { getAffiliateOffer, type AffiliateOffer } from "@/lib/affiliate";
import { PRICERUNNER_PRODUCTS } from "@/lib/pricerunner-products";
import type { WinePairing, WinePick } from "@/lib/types";

function WineBottleImage({
  offer,
  className = "",
}: {
  offer: AffiliateOffer;
  className?: string;
}) {
  if (!offer.image) return null;

  return (
    <a
      href={offer.href}
      target="_blank"
      rel="nofollow noopener sponsored"
      className={`block overflow-hidden rounded-xl bg-white ${className}`}
    >
      {/* Partner-CDN — native img undgår Vercel Image Optimization. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={offer.image}
        alt={offer.imageAlt ?? offer.label}
        width={320}
        height={400}
        className="aspect-[4/5] w-full object-contain p-3"
        loading="lazy"
        decoding="async"
      />
    </a>
  );
}

interface WinePicksProps {
  pairing: WinePairing;
  /** Lang layout på pairing-siden, med PriceRunner under buddene. */
  showPriceRunner?: boolean;
  /** Søgeresultat: én flaske pr. shop, PriceRunner under griddet. */
  showHubExtras?: boolean;
}

function hubGridClass(count: number): string {
  if (count <= 1) return "mx-auto max-w-sm";
  if (count === 2) return "mx-auto max-w-3xl md:grid-cols-2";
  if (count === 3) return "md:grid-cols-2 lg:grid-cols-3";
  return "md:grid-cols-2 xl:grid-cols-4";
}

function WinePickCard({
  pick,
  offer,
  eyebrow,
}: {
  pick: WinePick;
  offer: AffiliateOffer;
  eyebrow?: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border-2 border-bone/15 bg-ash/40 p-4">
      <WineBottleImage offer={offer} className="mb-4" />
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-herb">
        {eyebrow ?? pick.style}
      </p>
      <h3 className="mt-2 font-serif text-xl uppercase leading-tight tracking-wide text-bone">
        {offer.label}
      </h3>
      <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.12em] text-smoke">
        {eyebrow ? `${pick.style} · ${pick.priceHint}` : pick.priceHint}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-bone/70">
        {pick.why}
      </p>
      <a
        href={offer.href}
        target="_blank"
        rel="nofollow noopener sponsored"
        className="mt-5 inline-flex items-center justify-center rounded-xl border-2 border-herb bg-herb px-3 py-2.5 text-center text-sm font-semibold text-iron transition-colors hover:bg-bone"
      >
        {offer.ctaLabel}
      </a>
      <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-bone/35">
        Annonce · {offer.merchant}
      </p>
    </article>
  );
}

function ExtraWinePick({ pick }: { pick: WinePairing["extraPick"] }) {
  if (!pick) return null;
  const offer = getAffiliateOffer(pick.offerId);
  if (!offer) return null;

  return (
    <section aria-labelledby={`vin-extra-${pick.offerId}`}>
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-herb">
        Også hos {offer.merchant} · {pick.style}
      </p>
      <h2
        id={`vin-extra-${pick.offerId}`}
        className="mt-2 font-serif text-2xl uppercase tracking-wide text-bone md:text-3xl"
      >
        {offer.label}
      </h2>
      <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.12em] text-smoke">
        {offer.merchant} · {pick.priceHint}
      </p>
      <p className="mt-4 leading-relaxed text-bone/75">{pick.why}</p>
      <AffiliateCta id={pick.offerId} />
    </section>
  );
}

function PriceRunnerWine({ pairing }: { pairing: WinePairing }) {
  const spec = pairing.priceRunner;
  if (!spec) return null;
  const mapped = PRICERUNNER_PRODUCTS[spec.query];
  if (!mapped?.productId || !mapped.categoryId) return null;

  return (
    <section aria-labelledby="vin-pricerunner">
      <h2
        id="vin-pricerunner"
        className="font-serif text-2xl uppercase tracking-wide text-bone md:text-3xl"
      >
        Én flaske hos PriceRunner
      </h2>
      <p className="mt-4 leading-relaxed text-bone/75">{spec.note}</p>
      <PriceRunnerWidget query={spec.query} label={spec.label} />
    </section>
  );
}

export function WinePicks({
  pairing,
  showPriceRunner = false,
  showHubExtras = false,
}: WinePicksProps) {
  const picks = pairing.picks.flatMap((pick) => {
    const offer = getAffiliateOffer(pick.offerId);
    return offer ? [{ pick, offer }] : [];
  });
  const extraOffer = pairing.extraPick
    ? getAffiliateOffer(pairing.extraPick.offerId)
    : undefined;

  if (picks.length === 0) return null;

  if (!showPriceRunner) {
    const seen = new Set<string>();
    const hubCards = showHubExtras
      ? [
          ...picks.flatMap(({ pick, offer }) => {
            if (seen.has(offer.merchant)) return [];
            seen.add(offer.merchant);
            return [{ pick, offer, eyebrow: undefined as string | undefined }];
          }),
          ...(pairing.extraPick && extraOffer && !seen.has(extraOffer.merchant)
            ? [
                {
                  pick: pairing.extraPick,
                  offer: extraOffer,
                  eyebrow: `Også hos ${extraOffer.merchant}`,
                },
              ]
            : []),
        ]
      : picks.map(({ pick, offer }) => ({
          pick,
          offer,
          eyebrow: undefined as string | undefined,
        }));

    const cards = (
      <div
        className={`grid gap-6 text-left ${
          showHubExtras ? hubGridClass(hubCards.length) : "md:grid-cols-3"
        }`}
      >
        {hubCards.map(({ pick, offer, eyebrow }) => (
          <WinePickCard
            key={pick.offerId}
            pick={pick}
            offer={offer}
            eyebrow={eyebrow}
          />
        ))}
      </div>
    );

    if (!showHubExtras) return cards;

    return (
      <div className="space-y-10">
        {cards}
        <PriceRunnerWine pairing={pairing} />
      </div>
    );
  }

  return (
    <div className="space-y-12 text-left">
      {picks.map(({ pick, offer }, index) => (
        <section key={pick.offerId} aria-labelledby={`vin-${pick.offerId}`}>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-herb">
            Bud {index + 1} · {pick.style}
          </p>
          <h2
            id={`vin-${pick.offerId}`}
            className="mt-2 font-serif text-2xl uppercase tracking-wide text-bone md:text-3xl"
          >
            {offer.label}
          </h2>
          <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.12em] text-smoke">
            {offer.merchant} · {pick.priceHint}
          </p>
          <p className="mt-4 leading-relaxed text-bone/75">{pick.why}</p>
          <AffiliateCta id={pick.offerId} />
        </section>
      ))}
      {pairing.extraPick ? (
        <ExtraWinePick pick={pairing.extraPick} />
      ) : null}
      {showPriceRunner ? <PriceRunnerWine pairing={pairing} /> : null}
      <p className="text-center">
        <Link
          href="/vin"
          className="text-[12px] font-bold uppercase tracking-[0.14em] text-pool transition-colors hover:text-herb"
        >
          Søg en anden ret
        </Link>
      </p>
    </div>
  );
}
