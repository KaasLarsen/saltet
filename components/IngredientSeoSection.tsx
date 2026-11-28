import { PriceRunnerWidget } from "@/components/PriceRunnerWidget";
import type { IngredientSeoEntry } from "@/lib/ingredient-seo";

interface IngredientSeoSectionProps {
  name: string;
  seo: IngredientSeoEntry;
}

export function IngredientSeoSection({ name, seo }: IngredientSeoSectionProps) {
  const heading = seo.heading ?? `Om ${name.toLowerCase()}`;

  return (
    <section className="mx-auto mt-16 max-w-2xl border-t-2 border-bone/15 pt-12 text-left md:mt-20 md:pt-14">
      <h2 className="text-center font-serif text-2xl uppercase tracking-wide text-bone md:text-3xl">
        {heading}
      </h2>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-bone/60 md:text-base">
        {seo.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
      {seo.priceRunner ? (
        <div className="mt-8">
          <PriceRunnerWidget
            query={seo.priceRunner.query}
            label={seo.priceRunner.label}
            productId={seo.priceRunner.productId}
          />
        </div>
      ) : null}
    </section>
  );
}
