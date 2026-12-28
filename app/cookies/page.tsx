import type { Metadata } from "next";
import Link from "next/link";
import { ConsentSettingsButton } from "@/components/ConsentSettingsButton";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cookies",
  description: `Sådan bruger ${siteConfig.name} cookies.`,
  alternates: { canonical: absoluteUrl("/cookies") },
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12 text-center md:px-8 md:py-16">
      <p className="mb-4 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
        Cookiepolitik
      </p>
      <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
        Cookies
      </h1>
      <div className="mt-8 space-y-5 text-left leading-relaxed text-bone/65 md:text-center">
        <p>
          {siteConfig.name} bruger teknisk nødvendige cookies, der får sitet
          til at virke — fx i forbindelse med hosting og sikkerhed. Når du
          giver en opskrift stjerner, sætter vi cookien{" "}
          <span className="text-bone/80">sl_voter</span>, så den samme browser
          kun tæller én gang og kan ændre sin stemme. Den kræver ikke login og
          bruges ikke til annoncer eller statistik.
        </p>
        <p>
          Favorit-opskrifter (hjertet) gemmes lokalt i din browsers{" "}
          <span className="text-bone/80">localStorage</span> — ikke som cookies
          og ikke på vores server. De forsvinder, hvis du rydder sidens data i
          browseren.
        </p>
        <p>
          På grej-, guide- og udvalgte opskriftssider indlejrer vi
          PriceRunner-widgets, så du kan se aktuelle priser. PriceRunner kan
          sætte egne cookies og måle klik, når du interagerer med widgetten
          eller åbner deres site. Vi bruger adrunner-id{" "}
          <span className="text-bone/80">adrunner_dk_online-opskrift</span>, så
          provision kan tilskrives Saltet.
        </p>
        <p>
          Vi linker også til produkter via Partner-ads, Adtraction og andre
          affiliate-partnere. Når du klikker på et mærket link eller en
          produktanbefaling (fx under “Grejet bag retten” eller måltidskasse-
          annoncer), kan partneren registrere klikket med cookies eller
          tracking-parametre, så vi kan få kommission ved køb. Links er
          mærket som annonce, hvor det er relevant.
        </p>
        <p>
          Vi bruger Google Tag Manager til at indlæse Google Analytics, så vi
          kan se, hvordan sitet bruges (fx sidevisninger). Det kan sætte cookies
          eller lignende lagring til statistik. Google AdSense kan desuden
          indlæse tredjepartsscripts på sider, hvor annoncer vises.
        </p>
        <p>
          Besøger du sitet fra EØS, Storbritannien eller Schweiz, spørger vi om
          dit samtykke, før Google bruger cookies til personlige annoncer.
        </p>
        <ConsentSettingsButton
          prefix="Du kan altid ændre eller trække dit samtykke tilbage under "
          suffix="."
          className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
        />
        <p>
          Du kan altid slette eller blokere cookies i din browsers
          indstillinger. Bemærk, at sitet kan fungere dårligere, hvis
          nødvendige cookies blokeres.
        </p>
        <p>
          Læs også vores{" "}
          <Link
            href="/privatliv"
            className="font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb"
          >
            privatlivspolitik
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
