import type { Metadata } from "next";
import Link from "next/link";
import { FacebookGroupLink } from "@/components/FacebookGroupLink";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Samarbejde",
  description:
    "Samarbejd med Saltet. Én eksklusiv januar-plads for elektrolytter og hydration, plus affiliate, produkttests, banner og nyhedsbrev.",
  alternates: { canonical: absoluteUrl("/samarbejde") },
};

const textLink =
  "font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb";

const packages = [
  {
    name: "Januar Basis",
    price: "1.495 kr.",
    points: [
      "Fast, eksklusiv banner- og produktplacering på saltet.dk/januar hele måneden.",
      "Synlighed på opskrifter og guides om elektrolytter, keto og højprotein.",
    ],
    featured: false,
  },
  {
    name: "Januar Plus",
    price: "2.995 kr.",
    points: [
      "Alt i Basis.",
      "To artikler eller opskrifter med jeres elektrolytter: billeder, tekst og links til webshoppen.",
      "Indholdet bliver liggende efter januar.",
    ],
    featured: true,
  },
] as const;

export default function PartnershipPage() {
  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Samarbejde")}`;
  const januaryMailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Januar-samarbejde")}`;

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
      <div className="text-center">
        <p className="mb-4 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
          For partnere
        </p>
        <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
          Samarbejde
        </h1>
      </div>

      <section className="mt-10" aria-labelledby="januar-tilbud">
        <h2
          id="januar-tilbud"
          className="text-center font-serif text-xl uppercase tracking-wide text-bone"
        >
          Januar
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-bone/65">
          Januar er den store måned for træning, keto og en sundere hverdag. Vi
          tager én partner ind inden for elektrolytter og hydration, med fast
          plads på{" "}
          <Link href="/januar" className={textLink}>
            saltet.dk/januar
          </Link>{" "}
          hele måneden.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {packages.map((pack) => (
            <article
              key={pack.name}
              className={
                pack.featured
                  ? "rounded-2xl border-2 border-herb/40 bg-herb/10 p-5 text-left shadow-[4px_4px_0_0_rgba(212,255,0,0.25)]"
                  : "rounded-2xl border-2 border-bone/20 bg-ash/40 p-5 text-left"
              }
            >
              <h3 className="font-serif text-lg uppercase tracking-wide text-bone">
                {pack.name}
              </h3>
              <p className="mt-2 font-serif text-3xl tracking-wide text-bone">
                {pack.price}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-bone/45">
                ekskl. moms
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-bone/65">
                {pack.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-bone/55">
          Én partner i kategorien, først til mølle. Vi tager standardformater
          (930×180, 300×250 og 300×600) og UTM- eller affiliate-sporingslinks.
        </p>
        <p className="mt-6 text-center">
          <a
            href={januaryMailHref}
            className="inline-flex items-center justify-center rounded-xl border-2 border-herb bg-herb px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-iron transition-colors hover:border-bone hover:bg-bone"
          >
            Reserver pladsen
          </a>
        </p>
      </section>

      <div className="mt-12 space-y-5 text-left leading-relaxed text-bone/65 md:text-center">
        <p>
          {siteConfig.name} læses af madnørder og grejfolk, der går op i
          kvalitet og teknik. De er ofte tæt på et køb: airfryer, støbejern,
          pizzaovn og det øvrige køkken, opskrifterne kræver.
        </p>

        <h2 className="pt-2 font-serif text-xl uppercase tracking-wide text-bone">
          Hvem der læser med
        </h2>
        <p>
          En opskrift ender tit i et grejvalg. På siden kan man vælge
          airfryer, støbejernspande eller pizzaovn på få spørgsmål, med priser
          ved siden af. Vi matcher vin til retten. Det er læsere med en
          beslutning foran sig.
        </p>

        <h2 className="pt-2 font-serif text-xl uppercase tracking-wide text-bone">
          Rækkevidde
        </h2>
        <p>
          Vi møder dem på sitet (opskrifter, grej, vin og anmeldelser), i
          nyhedsbrevet og i vores <FacebookGroupLink variant="cta" />. Aktuelle
          tal for sidevisninger, nyhedsbrev og gruppen sender vi på{" "}
          <a href={mailHref} className={textLink}>
            mail
          </a>
          .
        </p>

        <h2 className="pt-2 font-serif text-xl uppercase tracking-wide text-bone">
          Samarbejdsformer
        </h2>
        <p>
          Direkte affiliate-aftale, produkttest eller købsguide, vin der
          matcher en opskrift, banner på sitet eller omtale i nyhedsbrevet.
          Sig hvad I vil, så siger vi, om det passer.
        </p>

        <h2 className="pt-2 font-serif text-xl uppercase tracking-wide text-bone">
          Redaktionelle principper
        </h2>
        <p>
          Vi anbefaler det, vi kan stå inde for, i Saltets tone. Kommercielt
          indhold markeres tydeligt, og affiliate-links oplyses. Vurderingerne
          er redaktionelle. En personlig langtidstest står i teksten, når vi
          har lavet den. Hele rammen ligger i vores{" "}
          <Link href="/vilkaar" className={textLink}>
            vilkår
          </Link>
          .
        </p>

        <h2 className="pt-2 font-serif text-xl uppercase tracking-wide text-bone">
          Kontakt
        </h2>
        <p>
          Skriv til{" "}
          <a href={mailHref} className={textLink}>
            {siteConfig.email}
          </a>
          . Kort mail er nok: hvem I er, og hvad I vil.
        </p>
      </div>
    </div>
  );
}
