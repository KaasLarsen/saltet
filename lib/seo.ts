import type { Metadata } from "next";
import type {
  Anmeldelse,
  Fejlfinding,
  Grej,
  Guide,
  Recipe,
  WinePairing,
} from "./types";
import { getCategoryName } from "./categories";
import { getFejlfindingGearName } from "./fejlfinding-nav";
import { absoluteUrl, siteConfig } from "./site-config";

export { absoluteUrl, siteConfig };

export function buildRecipeMetadata(recipe: Recipe): Metadata {
  const url = absoluteUrl(`/opskrifter/${recipe.category}/${recipe.slug}`);

  return {
    title: recipe.title,
    description: recipe.description,
    alternates: { canonical: url },
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: recipe.publishedAt,
      images: [
        {
          url: absoluteUrl(recipe.image),
          alt: recipe.imageAlt,
          width: 1200,
          height: 800,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: recipe.title,
      description: recipe.description,
      images: [absoluteUrl(recipe.image)],
    },
  };
}

export function buildCategoryMetadata(
  categorySlug: string,
  headline: string,
  description: string
): Metadata {
  const url = absoluteUrl(`/opskrifter/${categorySlug}`);

  return {
    title: headline,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${headline} | Saltet`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export function buildHolidayMetadata(
  holidaySlug: string,
  headline: string,
  description: string
): Metadata {
  const url = absoluteUrl(`/hoejtider/${holidaySlug}`);

  return {
    title: headline,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${headline} | Saltet`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export function buildSeasonMetadata(
  seasonSlug: string,
  headline: string,
  description: string
): Metadata {
  const url = absoluteUrl(`/saeson/${seasonSlug}`);

  return {
    title: headline,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${headline} | Saltet`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export function buildTopicMetadata(
  topicSlug: string,
  headline: string,
  description: string
): Metadata {
  const url = absoluteUrl(`/emner/${topicSlug}`);

  return {
    title: headline,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${headline} | Saltet`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export function buildIngredientMetadata(
  ingredientSlug: string,
  headline: string,
  description: string
): Metadata {
  const url = absoluteUrl(`/raavare-indeks/${ingredientSlug}`);

  return {
    title: headline,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${headline} | Saltet`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildRecipeJsonLd(
  recipe: Recipe,
  aggregateRating?: { ratingValue: number; ratingCount: number }
): object {
  const url = absoluteUrl(`/opskrifter/${recipe.category}/${recipe.slug}`);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    image: [absoluteUrl(recipe.image)],
    datePublished: recipe.publishedAt,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    recipeYield: `${recipe.servings} portioner`,
    recipeCategory: getCategoryName(recipe.category),
    recipeCuisine: "Dansk",
    keywords: recipe.tags.join(", "),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((text, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text,
    })),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  if (
    aggregateRating &&
    aggregateRating.ratingCount > 0 &&
    Number.isFinite(aggregateRating.ratingValue)
  ) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: aggregateRating.ratingValue,
      ratingCount: aggregateRating.ratingCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return data;
}

export function buildFaqJsonLd(
  faq: { question: string; answer: string }[] | undefined
): object | null {
  if (!faq?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildGuideMetadata(guide: Guide): Metadata {
  const url = absoluteUrl(`/guides/${guide.slug}`);

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt ?? guide.publishedAt,
      images: [
        {
          url: absoluteUrl(guide.image),
          alt: guide.imageAlt,
          width: 1200,
          height: 800,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: [absoluteUrl(guide.image)],
    },
  };
}

export function buildWineMetadata(pairing: WinePairing): Metadata {
  const url = absoluteUrl(`/vin/${pairing.slug}`);

  return {
    title: pairing.title,
    description: pairing.description,
    alternates: { canonical: url },
    openGraph: {
      title: pairing.title,
      description: pairing.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: pairing.publishedAt,
      modifiedTime: pairing.updatedAt ?? pairing.publishedAt,
      images: [
        {
          url: absoluteUrl(pairing.image),
          alt: pairing.imageAlt,
          width: 1200,
          height: 800,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pairing.title,
      description: pairing.description,
      images: [absoluteUrl(pairing.image)],
    },
  };
}

export function buildWineArticleJsonLd(pairing: WinePairing): object {
  const url = absoluteUrl(`/vin/${pairing.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pairing.title,
    description: pairing.description,
    image: [absoluteUrl(pairing.image)],
    datePublished: pairing.publishedAt,
    dateModified: pairing.updatedAt ?? pairing.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "da-DK",
    keywords: [pairing.dish, ...pairing.aliases].join(", "),
  };
}

export function buildArticleJsonLd(guide: Guide): object {
  const url = absoluteUrl(`/guides/${guide.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: [absoluteUrl(guide.image)],
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt ?? guide.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "da-DK",
    keywords: guide.tags.join(", "),
  };
}

export function buildGrejMetadata(item: Grej): Metadata {
  const url = absoluteUrl(`/grej/${item.slug}`);

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: url },
    openGraph: {
      title: item.title,
      description: item.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: item.publishedAt,
      modifiedTime: item.updatedAt ?? item.publishedAt,
      images: [
        {
          url: absoluteUrl(item.image),
          alt: item.imageAlt,
          width: 1200,
          height: 800,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: [absoluteUrl(item.image)],
    },
  };
}

export function buildGrejArticleJsonLd(item: Grej): object {
  const url = absoluteUrl(`/grej/${item.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.description,
    image: [absoluteUrl(item.image)],
    datePublished: item.publishedAt,
    dateModified: item.updatedAt ?? item.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "da-DK",
    keywords: item.tags.join(", "),
  };
}

export function buildAnmeldelseMetadata(item: Anmeldelse): Metadata {
  const url = absoluteUrl(`/anmeldelser/${item.slug}`);

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: url },
    openGraph: {
      title: item.title,
      description: item.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: item.publishedAt,
      modifiedTime: item.updatedAt ?? item.publishedAt,
      images: [
        {
          url: absoluteUrl(item.image),
          alt: item.imageAlt,
          width: 1200,
          height: 800,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: [absoluteUrl(item.image)],
    },
  };
}

export function buildAnmeldelseArticleJsonLd(item: Anmeldelse): object {
  const url = absoluteUrl(`/anmeldelser/${item.slug}`);

  const article: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.description,
    image: [absoluteUrl(item.image)],
    datePublished: item.publishedAt,
    dateModified: item.updatedAt ?? item.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "da-DK",
    keywords: item.tags.join(", "),
  };

  const ratingCount = item.ratingCount ?? 0;
  if (
    item.rating != null &&
    item.rating > 0 &&
    ratingCount > 0 &&
    Number.isFinite(item.rating)
  ) {
    article.about = {
      "@type": "Product",
      name: item.productName,
      ...(item.modelNumber ? { model: item.modelNumber } : {}),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: item.rating,
        ratingCount,
        bestRating: 5,
        worstRating: 1,
      },
    };
  }

  return article;
}

export function buildWebsiteJsonLd(): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "da-DK",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      sameAs: [siteConfig.facebookGroupUrl],
    },
  };
}

export function buildFejlfindingIndexMetadata(): Metadata {
  const url = absoluteUrl("/fejlfinding");
  const title = "SOS: Red min mad — Fejlfinding";
  const description =
    "Hjælp, min session fejlede! Ultra-scannbare fejlfindings-guides til airfryer, støbejern, plancha og trykkoger — symptom, fysik og action-plan. Drop panikken, red maden.";

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Saltet`,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}

export function buildFejlfindingMetadata(item: Fejlfinding): Metadata {
  const url = absoluteUrl(`/fejlfinding/${item.slug}`);

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: url },
    openGraph: {
      title: item.title,
      description: item.description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: item.publishedAt,
      modifiedTime: item.updatedAt ?? item.publishedAt,
      images: [
        {
          url: absoluteUrl(item.image),
          alt: item.imageAlt,
          width: 1200,
          height: 800,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: [absoluteUrl(item.image)],
    },
  };
}

export function buildFejlfindingArticleJsonLd(item: Fejlfinding): object {
  const url = absoluteUrl(`/fejlfinding/${item.slug}`);
  const gearName = getFejlfindingGearName(item.gear);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.description,
    image: [absoluteUrl(item.image)],
    datePublished: item.publishedAt,
    dateModified: item.updatedAt ?? item.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "da-DK",
    keywords: ["fejlfinding", gearName, item.symptom].join(", "),
    articleSection: gearName,
  };
}
