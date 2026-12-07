import Link from "next/link";
import { slugifyTag } from "@/lib/slug";

const PROTEIN_TAG_SLUGS = new Set([
  "protein",
  "proteinrig",
  "proats",
  "proteinpandekager",
  "proteinboller",
  "proteinpulver",
  "whey",
  "kasein",
  "kollagen",
  "funktionel-bagning",
  "protein-bark",
]);

export function recipeMatchesProteinFunktionelt(
  tags: readonly string[]
): boolean {
  return tags.some((tag) => PROTEIN_TAG_SLUGS.has(slugifyTag(tag)));
}

interface ProteinFunktioneltCtaProps {
  className?: string;
}

/**
 * Soft cross-sell til Protein & Funktionelt-hubben — vises på matching opskrifter.
 */
export function ProteinFunktioneltCta({
  className = "",
}: ProteinFunktioneltCtaProps) {
  return (
    <aside
      className={`my-10 overflow-hidden rounded-2xl border-2 border-wood/40 bg-wood/10 text-left shadow-[4px_4px_0_0_rgba(255,92,57,0.25)] ${className}`}
      aria-labelledby="protein-funktionelt-cta-heading"
    >
      <div className="border-b border-wood/25 px-4 py-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-wood">
          Protein &amp; Funktionelt
        </p>
      </div>
      <div className="px-5 py-5">
        <h2
          id="protein-funktionelt-cta-heading"
          className="font-serif text-xl uppercase tracking-wide text-bone"
        >
          Tør kage, gummiagtig krumme, klumper i kaffen?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-bone/65">
          Proteinpulver og sunde bage-alternativer opfører sig anderledes end
          hvedemel og sukker. Se teknikken bag whey, kasein og sødemidler — uden
          pegefinger.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/emner/protein"
            className="inline-flex items-center justify-center rounded-xl border-2 border-wood bg-wood px-4 py-2 text-sm font-bold uppercase tracking-wide text-iron transition-colors hover:bg-bone hover:border-bone"
          >
            Se Protein &amp; Funktionelt
          </Link>
          <Link
            href="/guides/bage-med-proteinpulver"
            className="inline-flex items-center justify-center rounded-xl border-2 border-bone/25 bg-ash/40 px-4 py-2 text-sm font-bold uppercase tracking-wide text-bone transition-colors hover:border-wood hover:text-wood"
          >
            Bag uden tør kage
          </Link>
        </div>
      </div>
    </aside>
  );
}
