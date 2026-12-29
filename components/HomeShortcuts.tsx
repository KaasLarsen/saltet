import Link from "next/link";
import { CategoryIcon } from "@/components/EquipmentSvg";
import { CATEGORY_NAV, type CategoryNavSlug } from "@/lib/category-nav";

/** Bløde bindestreger, så lange navne brydes pænt på smalle skærme. */
const HYPHENATED_NAMES: Partial<Record<CategoryNavSlug, string>> = {
  dehydrator: "Dehy\u00addrator",
  fermentering: "Fermen\u00adtering",
  roeremaskine: "Røre\u00admaskine",
  stobejern: "Støbe\u00adjern",
  trykkoger: "Tryk\u00adkoger",
};

export function HomeShortcuts() {
  return (
    <section
      className="border-y border-bone/10 bg-ash/50"
      aria-label="Opskriftskategorier"
    >
      <div className="mx-auto max-w-5xl px-3 py-8 sm:px-5 md:px-8 md:py-10">
        <ul className="grid grid-cols-4 gap-1.5 sm:gap-3 md:grid-cols-5 md:gap-4">
          {CATEGORY_NAV.map((category, index) => (
            <li key={category.slug} className="min-w-0">
              <Link
                href={`/opskrifter/${category.slug}`}
                aria-label={category.name}
                className="group animate-rise flex h-full flex-col items-center gap-1.5 rounded-xl border-2 border-bone/20 bg-iron px-0.5 py-3 text-center shadow-[3px_3px_0_0_rgba(255,92,57,0.45)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-herb hover:shadow-[6px_6px_0_0_rgba(212,255,0,0.65)] md:gap-2 md:rounded-2xl md:px-2 md:py-4 md:shadow-[4px_4px_0_0_rgba(255,92,57,0.45)] md:hover:shadow-[6px_6px_0_0_rgba(212,255,0,0.65)]"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <CategoryIcon
                  slug={category.slug}
                  className="h-6 w-6 shrink-0 text-herb md:h-8 md:w-8"
                />
                <span className="w-full text-[11px] font-semibold leading-tight text-bone transition-colors group-hover:text-herb sm:text-sm md:text-base">
                  {HYPHENATED_NAMES[category.slug] ?? category.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center md:mt-8">
          <Link
            href="/opskrifter"
            className="text-[12px] font-bold uppercase tracking-[0.14em] text-pool transition-colors hover:text-herb"
          >
            Se alle opskrifter →
          </Link>
        </p>
      </div>
    </section>
  );
}
