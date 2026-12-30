import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AffiliateCta } from "@/components/AffiliateCta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeFaqSection } from "@/components/RecipeFaq";
import { WinePicks } from "@/components/WinePicks";
import { GuideContent } from "@/components/mdx/GuideContent";
import { formatDate } from "@/lib/format";
import { getGuide } from "@/lib/guides";
import { toRecipeListItem } from "@/lib/recipes";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildWineArticleJsonLd,
  buildWineMetadata,
} from "@/lib/seo";
import {
  getAllWineSlugs,
  getRelatedWineRecipes,
  getWinePairing,
} from "@/lib/wine";

interface WinePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllWineSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WinePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pairing = getWinePairing(slug);
  if (!pairing) return {};
  return buildWineMetadata(pairing);
}

export default async function WinePairingPage({ params }: WinePageProps) {
  const { slug } = await params;
  const pairing = getWinePairing(slug);
  if (!pairing) notFound();

  const recipes = getRelatedWineRecipes(pairing).map(toRecipeListItem);
  const relatedGuides = (pairing.relatedGuides ?? [])
    .map((guideSlug) => getGuide(guideSlug))
    .filter((guide) => Boolean(guide));
  const pageUrl = absoluteUrl(`/vin/${pairing.slug}`);
  const breadcrumbItems = [
    { name: "Forside", url: absoluteUrl("/") },
    { name: "Vin", url: absoluteUrl("/vin") },
    { name: pairing.title, url: pageUrl },
  ];
  const faqJsonLd = buildFaqJsonLd(pairing.faq);
  const jsonLd = [
    buildWineArticleJsonLd(pairing),
    buildBreadcrumbJsonLd(breadcrumbItems),
    ...(faqJsonLd ? [faqJsonLd] : []),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <article>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-iron md:aspect-[21/9] md:max-h-[520px]">
          <Image
            src={pairing.image}
            alt={pairing.imageAlt}
            fill
            quality={75}
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone via-transparent to-iron/40" />
        </div>

        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl py-10 md:py-14">
            <div className="flex justify-center">
              <Breadcrumbs
                items={[
                  { label: "Forside", href: "/" },
                  { label: "Vin", href: "/vin" },
                  { label: pairing.title },
                ]}
              />
            </div>

            <header className="text-center">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
                Vin til {pairing.dish.toLowerCase()}
              </p>
              <h1 className="break-words font-serif text-3xl uppercase leading-tight tracking-wide text-bone sm:text-4xl md:text-5xl md:leading-[1.05]">
                {pairing.title}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-bone/60">
                {pairing.description}
              </p>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-smoke">
                Opdateret {formatDate(pairing.updatedAt ?? pairing.publishedAt)}
              </p>
            </header>

            {pairing.content ? (
              <div className="mt-10 text-left">
                <GuideContent source={pairing.content} />
              </div>
            ) : null}

            <div className="mt-10">
              <WinePicks pairing={pairing} showPriceRunner />
            </div>

            {pairing.blendOfferId ? (
              <section className="mt-14 text-left">
                <h2 className="mb-2 text-center font-serif text-2xl uppercase tracking-wide text-bone">
                  Bland selv
                </h2>
                <p className="mb-2 text-center text-sm text-bone/55">
                  Flere flasker til resten af sæsonen — ikke en af de tre bud
                  ovenfor.
                </p>
                <AffiliateCta id={pairing.blendOfferId} />
              </section>
            ) : null}

            {relatedGuides.length > 0 ? (
              <section className="mt-14 text-center">
                <h2 className="mb-4 font-serif text-2xl uppercase tracking-wide text-bone">
                  Længere guides
                </h2>
                <ul className="space-y-2">
                  {relatedGuides.map((guide) =>
                    guide ? (
                      <li key={guide.slug}>
                        <Link
                          href={`/guides/${guide.slug}`}
                          className="text-sm font-semibold text-herb underline decoration-herb/40 underline-offset-2 hover:text-pool"
                        >
                          {guide.title}
                        </Link>
                      </li>
                    ) : null
                  )}
                </ul>
              </section>
            ) : null}

            {recipes.length > 0 ? (
              <section className="mt-14 text-left">
                <h2 className="mb-6 text-center font-serif text-2xl uppercase tracking-wide text-bone">
                  Opskrifter til vinen
                </h2>
                <div className="grid gap-10 sm:grid-cols-2">
                  {recipes.map((recipe) => (
                    <RecipeCard
                      key={`${recipe.category}-${recipe.slug}`}
                      recipe={recipe}
                    />
                  ))}
                </div>
              </section>
            ) : null}

            <RecipeFaqSection items={pairing.faq ?? []} />
          </div>
        </div>
      </article>
    </>
  );
}
