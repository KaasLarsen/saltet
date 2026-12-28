import type { Metadata } from "next";
import Link from "next/link";
import { ConsentSettingsButton } from "@/components/ConsentSettingsButton";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privatlivspolitik",
  description: `Privatlivspolitik for ${siteConfig.name}.`,
  alternates: { canonical: absoluteUrl("/privatliv") },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12 text-center md:px-8 md:py-16">
      <p className="mb-4 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
        Privatliv
      </p>
      <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
        Privatlivspolitik
      </h1>
      <div className="mt-8 space-y-5 text-left leading-relaxed text-bone/65 md:text-center">
        <p>
          {siteConfig.name} respekterer dit privatliv. Vi indsamler kun de
          personoplysninger, der er nødvendige for de funktioner, du bruger —
          fx kontaktmail og nyhedsbrev.
        </p>
        <p>
          Tilmelder du dig nyhedsbrevet, gemmer vi din e-mailadresse hos
          Supabase (EU, når projektet er sat op der) for at sende dig
          opskrifter og tips. Vi sælger ikke din e-mail. Vil du afmeldes,
          skriv til{" "}
          <a
            href={`mailto:${siteConfig.email}?subject=Afmeld%20nyhedsbrev`}
            className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <p>
          Skriver du til os på{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
          >
            {siteConfig.email}
          </a>
          , behandler vi din mail kun for at kunne svare dig. Vi sælger eller
          deler ikke dine oplysninger.
        </p>
        <p>
          Sitet hostes hos en hostingudbyder, som kan logge tekniske data
          (fx IP-adresse og tidspunkt) af hensyn til drift og sikkerhed.
        </p>
        <p>
          Når du stemmer på en opskrift, gemmer vi en anonym stemme (stjerne
          1–5) sammen med en hash af en browser-cookie og en hash af din IP —
          kun for at undgå misbrug og sikre én stemme pr. browser pr.
          opskrift. Vi kan ikke identificere dig ud fra det. Data gemmes hos
          Supabase (EU, når projektet er sat op der).
        </p>
        <p>
          Når du gemmer en opskrift som favorit (hjertet), lagres oplysningerne
          kun lokalt i din browser. Vi modtager ikke listen over dine
          favoritter.
        </p>
        <p>
          På grej-sider vises prissammenligning fra PriceRunner. Hvis du
          klikker videre til en butik, behandler PriceRunner og butikken data
          efter deres egne politikker. Vi kan modtage provision på køb. Vi
          sælger ikke din e-mail eller opretter profiler selv.
        </p>
        <p>
          Via Google Tag Manager bruger vi Google Analytics til statistik om
          brugen af sitet (fx sidevisninger). Google kan behandle data efter{" "}
          <a
            href="https://policies.google.com/privacy"
            className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
            target="_blank"
            rel="noopener noreferrer"
          >
            Googles privatlivspolitik
          </a>
          .
        </p>
        <p>
          Google AdSense kan vise annoncer på sitet. Når det sker, kan Google
          sætte cookies og behandle data til annoncer efter samme politik.
          Besøgende fra EØS, Storbritannien og Schweiz bliver spurgt om
          samtykke, før personlige annoncer vises.
        </p>
        <ConsentSettingsButton
          prefix="Du kan altid ændre eller trække dit samtykke tilbage under "
          suffix="."
          className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
        />
        <p>
          Vi samarbejder også med Partner-ads, Adtraction og andre
          affiliate-partnere.
          Produktanbefalinger og links på opskrifter og grej-sider kan være
          betalte eller provisionsbaserede. Når du klikker videre, behandler
          partneren og butikken data efter deres egne politikker; vi kan
          modtage kommission. Anbefalingerne er redaktionelt udvalgt efter
          relevans for indholdet.
        </p>
        <p>
          Om cookies: se vores{" "}
          <Link
            href="/cookies"
            className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
          >
            cookiepolitik
          </Link>
          .
        </p>
        <p>
          Spørgsmål om privatliv? Skriv til{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
