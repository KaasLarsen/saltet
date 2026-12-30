import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import { PartnerBanner } from "@/components/PartnerBanner";
import { getAffiliateOffer } from "@/lib/affiliate";
import { espressoToolsBanner } from "@/lib/partners";

const GUIDE_CARDS = [
  {
    href: "/grej/espresso-vs-moccamaster",
    title: "Espresso vs. Moccamaster",
    hint: "Hvilken koffein-motor passer til dit køkken — tryk, filter eller begge dele.",
  },
  {
    href: "/grej/maelkeskummer-mikroskum",
    title: "Mælkeskummer & mikroskum",
    hint: "Teknik til saltet latte, dirty chai og matcha — mikroskum under 65 °C.",
  },
  {
    href: "/opskrifter/drikke",
    title: "Alle drikke",
    hint: "Filter med salt, Irish coffee, shakerato og cold brew under metoden Drikke.",
  },
] as const;

interface KaffeHubModuleProps {
  className?: string;
}

/**
 * Intro + grej-links + partner-CTA på /emner/kaffe.
 * Espresso Tools står først — tilbehør til maskinen, før bønnerne.
 */
export function KaffeHubModule({ className = "" }: KaffeHubModuleProps) {
  const espressoToolsOffer = getAffiliateOffer("espresso-tools");
  const espressoToolsKitOffer = getAffiliateOffer("espresso-tools-barista-saet");
  const espressoToolsScaleOffer = getAffiliateOffer("espresso-tools-kaffevaegt");
  const freehandOffer = getAffiliateOffer("freehand-buono");
  const kaffekonceptOffer = getAffiliateOffer("kaffekoncept-shop");
  const kaffeproOffer = getAffiliateOffer("kaffepro");

  return (
    <section
      className={`mx-auto mt-10 max-w-3xl text-left ${className}`}
      aria-labelledby="kaffe-hub-intro"
    >
      <h2 id="kaffe-hub-intro" className="sr-only">
        Om kaffe på Saltet
      </h2>
      <p className="leading-relaxed text-bone/70">
        Kaffe hører hjemme i samme univers som sous vide og støbejern: præcision,
        temperatur og grej med kant. Her samler vi drikke, teknik og bønner —
        med et nip salt eller umami, når bitterheden skal tæmmes.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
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

      <PartnerBanner banner={espressoToolsBanner} layout="inline" />

      <div className="mt-8 space-y-4">
        {espressoToolsOffer ? <AffiliateCta offer={espressoToolsOffer} /> : null}
        {espressoToolsKitOffer ? (
          <AffiliateCta offer={espressoToolsKitOffer} />
        ) : null}
        {espressoToolsScaleOffer ? (
          <AffiliateCta offer={espressoToolsScaleOffer} />
        ) : null}
        {freehandOffer ? <AffiliateCta offer={freehandOffer} /> : null}
        {kaffekonceptOffer ? <AffiliateCta offer={kaffekonceptOffer} /> : null}
        {kaffeproOffer ? <AffiliateCta offer={kaffeproOffer} /> : null}
      </div>
    </section>
  );
}
