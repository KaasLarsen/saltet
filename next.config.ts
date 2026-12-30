import type { NextConfig } from "next";
import { TOPIC_NAV } from "./lib/topic-nav";

const topicRedirects = TOPIC_NAV.flatMap((topic) => {
  const slugs = new Set([topic.slug, ...topic.matchTagSlugs]);
  return Array.from(slugs).map((tagSlug) => ({
    source: `/tags/${tagSlug}`,
    destination: `/emner/${topic.slug}`,
    permanent: true,
  }));
});

const nextConfig: NextConfig = {
  staticPageGenerationTimeout: 180,
  images: {
    // Hold optimizer-varianter i CDN længere — undgår gen-fetch ved crawl-bølger.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Én quality + færre widths = færre Image Optimization-varianter (lavere Vercel-regning).
    qualities: [75],
    deviceSizes: [640, 750, 1080, 1280],
    imageSizes: [96, 256, 384],
    // Ingen remotePatterns: affiliate/PriceRunner-billeder er unoptimized native <img>,
    // så bots ikke kan trigge /_next/image?url=https://… på tredjeparts-CDN’er.
    remotePatterns: [],
  },
  async redirects() {
    return [
      { source: "/tags/jul", destination: "/hoejtider/jul", permanent: true },
      {
        source: "/tags/nytaar",
        destination: "/hoejtider/nytaar",
        permanent: true,
      },
      {
        source: "/tags/paaske",
        destination: "/hoejtider/paaske",
        permanent: true,
      },
      {
        source: "/tags/halloween",
        destination: "/hoejtider/halloween",
        permanent: true,
      },
      {
        source: "/tags/mortensaften",
        destination: "/hoejtider/mortensaften",
        permanent: true,
      },
      {
        source: "/tags/sommerhoejtider",
        destination: "/hoejtider/sommerhoejtider",
        permanent: true,
      },
      {
        source: "/tags/sankt-hans",
        destination: "/hoejtider/sommerhoejtider",
        permanent: true,
      },
      {
        source: "/tags/pinse",
        destination: "/hoejtider/sommerhoejtider",
        permanent: true,
      },
      {
        source: "/tags/efteraar",
        destination: "/saeson/efteraar",
        permanent: true,
      },
      {
        source: "/tags/sommer",
        destination: "/saeson/sommer",
        permanent: true,
      },
      {
        source: "/tags/foraar",
        destination: "/saeson/foraar",
        permanent: true,
      },
      {
        source: "/tags/vinter",
        destination: "/saeson/vinter",
        permanent: true,
      },
      ...topicRedirects,
      // Stavefejl i slugs — kanonisk URL er den rettede
      ...[
        ["trykkoger", "floejsgoed-trykkoger", "floejlsgroed-trykkoger"],
        ["gryde", "gammeldags-floejsgoed", "gammeldags-floejlsgroed"],
        ["ovn", "torsaltet-flaeseand", "toersaltet-flaeskeand"],
        ["roeremaskine", "grydebroad-roeremaskine", "grydebroed-roeremaskine"],
      ].map(([category, fromSlug, toSlug]) => ({
        source: `/opskrifter/${category}/${fromSlug}`,
        destination: `/opskrifter/${category}/${toSlug}`,
        permanent: true,
      })),
      // Jordbærsmoothie flyttet fra Drikke til Smoothies
      {
        source: "/opskrifter/drikke/jordbaer-smoothie",
        destination: "/opskrifter/smoothies/jordbaer-smoothie",
        permanent: true,
      },
      // Drikke flyttet fra gryde/sous-vide til /opskrifter/drikke
      ...[
        ["gryde", "gloegg"],
        ["gryde", "hvid-gloegg"],
        ["gryde", "iskaffe-kollagen-vaniljeprotein"],
        ["gryde", "kir-royal"],
        ["gryde", "fransk-75"],
        ["gryde", "spansk-hot-chocolate"],
        ["sous-vide", "koldbryg-kaffe-sous-vide"],
      ].map(([fromCat, slug]) => ({
        source: `/opskrifter/${fromCat}/${slug}`,
        destination: `/opskrifter/drikke/${slug}`,
        permanent: true,
      })),
      // Produktanmeldelser flyttet fra /grej til /anmeldelser
      ...[
        "ninja-flexdrawer-af500",
        "ninja-double-stack-xl",
        "cosori-dual-blaze",
        "philips-na352-dual-basket",
        "onyx-airfryer-8l",
        "siemens-iq700-hb776",
        "bosch-series-8-hbg7741",
        "gorenje-pizza-go66",
        "miele-vitroline-h2863",
        "aeg-steamcrisp-bxs6400",
        "sage-fast-slow-pro",
        "tefal-secure-5-neo",
        "instant-pot-duo-crisp",
        "onyx-multicooker-11i1",
        "wmf-perfect-plus",
      ].map((slug) => ({
        source: `/grej/${slug}`,
        destination: `/anmeldelser/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
