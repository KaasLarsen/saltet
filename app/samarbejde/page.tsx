import type { Metadata } from "next";
import Link from "next/link";
import { FacebookGroupLink } from "@/components/FacebookGroupLink";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Samarbejde",
  description:
    "Samarbejd med Saltet. Læsere tæt på køb af køkken og grej, direkte affiliate, produkttests, vin til opskrifter, banner og nyhedsbrev.",
  alternates: { canonical: absoluteUrl("/samarbejde") },
};

const textLink =
  "font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb";

export default function PartnershipPage() {
  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Samarbejde")}`;

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 text-center md:px-8 md:py-16">
      <p className="mb-4 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
        For partnere
      </p>
      <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
        Samarbejde
      </h1>
      <div className="mt-8 space-y-5 text-left leading-relaxed text-bone/65 md:text-center">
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
