import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import { JanuarCampaignLink } from "@/components/JanuarCampaignLink";
import { getAffiliateOffer } from "@/lib/affiliate";

const GUIDE_CARDS = [
  {
    href: "/guides/bage-med-proteinpulver",
    title: "Bagning med proteinpulver",
    hint: "Whey vs. kasein — hvorfor kagen bliver tør, og hvad du gør ved det.",
  },
  {
    href: "/guides/sunde-bage-alternativer",
    title: "Sunde bage-alternativer",
    hint: "Mandelmel, pofiber, HUSK og sødemidler — hvad erstatter hvad.",
  },
  {
    href: "/guides/proteinpulver-til-madlavning",
    title: "Pulver til madlavning",
    hint: "Neutral vs. aromatisert — pandekager, grød og bagværk vs. shaker.",
  },
] as const;

interface ProteinHubModuleProps {
  className?: string;
}

/**
 * Intro + teknik-guides + soft partner-CTA på /emner/protein.
 */
export function ProteinHubModule({ className = "" }: ProteinHubModuleProps) {
  const wheyOffer = getAffiliateOffer("ms-whey-neutral");
  const caseinOffer = getAffiliateOffer("ms-casein");

  return (
    <section
      className={`mx-auto mt-10 max-w-3xl text-left ${className}`}
      aria-labelledby="protein-hub-intro"
    >
      <h2 id="protein-hub-intro" className="sr-only">
        Om Protein &amp; Funktionelt
      </h2>
      <p className="leading-relaxed text-bone/70">
        Mange køber proteinpulver, kollagen eller sødemidler og ender med tørre,
        gummiagtige kager — fordi kemien er en anden end hvedemel og sukker.
        Her er vinklen funktionel madlavning og bageteknik: tekstur, mæthed og
        råvarer der faktisk virker i airfryer, ovn og på panden.
      </p>
      <JanuarCampaignLink className="mt-4" />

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

      <div className="mt-8 space-y-4">
        {wheyOffer ? <AffiliateCta offer={wheyOffer} /> : null}
        {caseinOffer ? <AffiliateCta offer={caseinOffer} /> : null}
      </div>
    </section>
  );
}
