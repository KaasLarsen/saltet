import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PaginatedRecipeGrid } from "@/components/PaginatedRecipeGrid";
import { holidayForTagSlug } from "@/lib/holiday-nav";
import { seasonForTagSlug } from "@/lib/season-nav";
import { topicForTagSlug } from "@/lib/topic-nav";
import {
  getIndexableBrowseTags,
  getRecipesByTagSlug,
  getTagBySlug,
  isIndexableBrowseTag,
  MIN_BROWSE_TAG_COUNT,
} from "@/lib/tags";
import { toRecipeListItem } from "@/lib/recipes";
import { absoluteUrl, siteConfig } from "@/lib/seo";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  return getIndexableBrowseTags().map((t) => ({ tag: t.slug }));
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { tag: tagSlug } = await params;
  const holiday = holidayForTagSlug(tagSlug);
  if (holiday) {
    redirect(`/hoejtider/${holiday.slug}`);
  }

  const season = seasonForTagSlug(tagSlug);
  if (season) {
    redirect(`/saeson/${season.slug}`);
  }

  const topic = topicForTagSlug(tagSlug);
  if (topic) {
    redirect(`/emner/${topic.slug}`);
  }

  const tag = getTagBySlug(tagSlug);
  if (!tag || !isIndexableBrowseTag(tag)) return {};

  const title = `Opskrifter med tagget “${tag.label}”`;
  const description = `Se alle opskrifter på ${siteConfig.name} tagged med ${tag.label}.`;
  const url = absoluteUrl(`/tags/${tag.slug}`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag: tagSlug } = await params;
  const holiday = holidayForTagSlug(tagSlug);
  if (holiday) redirect(`/hoejtider/${holiday.slug}`);

  const season = seasonForTagSlug(tagSlug);
  if (season) redirect(`/saeson/${season.slug}`);

  const topic = topicForTagSlug(tagSlug);
  if (topic) redirect(`/emner/${topic.slug}`);

  const tag = getTagBySlug(tagSlug);
  if (!tag) notFound();

  // Tynde tags (1 opskrift) holdes ude af crawl-fladen — stadig OK via direkte link.
  if (tag.count < MIN_BROWSE_TAG_COUNT) {
    notFound();
  }

  const recipes = getRecipesByTagSlug(tagSlug).map(toRecipeListItem);

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 text-center md:px-8 md:py-16">
      <div className="flex justify-center">
        <Breadcrumbs
          items={[
            { label: "Forside", href: "/" },
            { label: "Tags", href: "/tags" },
            { label: tag.label },
          ]}
        />
      </div>
      <p className="mb-3 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
        Tag
      </p>
      <h1 className="break-words font-serif text-3xl uppercase tracking-wide text-bone sm:text-4xl md:text-5xl">
        {tag.label}
      </h1>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-bone/55">
        {recipes.length} opskrift{recipes.length === 1 ? "" : "er"} med dette
        tag.
      </p>
      <PaginatedRecipeGrid recipes={recipes} />
    </div>
  );
}
