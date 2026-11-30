import { LinkedText } from "@/components/mdx/RecipeMDX";

interface RecipeOutroProps {
  text?: string;
}

/** Splitter outro i afsnit (tom linje = nyt afsnit). */
function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

export function RecipeOutro({ text }: RecipeOutroProps) {
  if (!text?.trim()) return null;

  const parts = paragraphs(text);
  if (parts.length === 0) return null;

  return (
    <section className="mt-14 text-left" aria-labelledby="outro-heading">
      <h2
        id="outro-heading"
        className="mb-5 text-center font-serif text-2xl uppercase tracking-wide text-bone"
      >
        Klar til bordet
      </h2>
      <div className="space-y-4 text-base leading-relaxed text-bone/75 md:text-lg">
        {parts.map((part, index) => (
          <p key={index}>
            <LinkedText text={part} />
          </p>
        ))}
      </div>
    </section>
  );
}
