import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import { getAffiliateOffer } from "@/lib/affiliate";

const GUIDE_CARDS = [
  {
    href: "/grej/vaelg-blender",
    title: "Vælg blender",
    hint: "To-go eller kande — ét spørgsmål, så lander du på den blender der passer til glasset.",
  },
  {
    href: "/grej/blender",
    title: "Blender",
    hint: "Kande, frossen frugt og opvask — hvad en smoothie-blender faktisk skal kunne.",
  },
] as const;

interface SmoothieHubModuleProps {
  className?: string;
}

/**
 * Intro + grej-links + partner-CTA på /opskrifter/smoothies.
 */
export function SmoothieHubModule({ className = "" }: SmoothieHubModuleProps) {
  const blastOffer = getAffiliateOffer("kitchenone-ninja-blast");
  const detectProOffer = getAffiliateOffer("kitchenone-ninja-detect-pro");
  const nutribulletOffer = getAffiliateOffer("kitchenone-nutribullet-power-core");

  return (
    <section
      className={`mx-auto mt-10 max-w-3xl text-left ${className}`}
      aria-labelledby="smoothie-hub-intro"
    >
      <h2 id="smoothie-hub-intro" className="sr-only">
        Om smoothies på Saltet
      </h2>
      <p className="leading-relaxed text-bone/70">
        En smoothie vil have mere end en stav i et højt glas. Frossen frugt,
        bowls og større portioner kræver en kandeblender — eller en trådløs
        to-go, når glasset skal med. Her samler vi opskrifter, grej og tre
        blendere der matcher jobbet.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {GUIDE_CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col rounded-2xl border-2 border-bone/20 bg-ash/40 p-4 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-wood"
          >
            <span className="font-serif text-base uppercase tracking-wide text-bone group-hover:text-wood">
              {card.title}
            </span>
            <span className="mt-2 text-sm leading-snug text-bone/55">
              {card.hint}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {blastOffer ? <AffiliateCta offer={blastOffer} /> : null}
        {detectProOffer ? <AffiliateCta offer={detectProOffer} /> : null}
        {nutribulletOffer ? <AffiliateCta offer={nutribulletOffer} /> : null}
      </div>
    </section>
  );
}
