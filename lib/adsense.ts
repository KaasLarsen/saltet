/** Client-safe AdSense constants. Slot IDs come from env so units can be created in AdSense later. */

export const ADSENSE_CLIENT = "ca-pub-7373148222153531";

export type AdSenseFormat = "in-article" | "in-feed" | "multiplex" | "display";

export interface AdSenseSlots {
  inArticle?: string;
  inFeed?: string;
  inFeedLayoutKey?: string;
  multiplex?: string;
  display?: string;
}

export function readSlot(value: string | undefined): string | undefined {
  const slot = value?.trim();
  return slot ? slot : undefined;
}

// NEXT_PUBLIC_* must be referenced literally so Next.js inlines them.
export const adsenseSlots: AdSenseSlots = {
  inArticle: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE),
  inFeed: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_FEED),
  inFeedLayoutKey: readSlot(process.env.NEXT_PUBLIC_ADSENSE_IN_FEED_LAYOUT_KEY),
  multiplex: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_MULTIPLEX),
  display: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_DISPLAY),
};

/** In-feed needs the layout key AdSense generates with the unit. */
export function adsenseSlotFor(
  format: AdSenseFormat,
  slots: AdSenseSlots = adsenseSlots
): string | undefined {
  switch (format) {
    case "in-article":
      return slots.inArticle;
    case "in-feed":
      return slots.inFeedLayoutKey ? slots.inFeed : undefined;
    case "multiplex":
      return slots.multiplex;
    case "display":
      return slots.display;
  }
}

/** Inserts an in-article placeholder before the second top-level section. */
export function withInArticleAd(source: string): string {
  const headings = [...source.matchAll(/^## /gm)];
  const target = headings[1]?.index;
  if (target === undefined) return source;
  return `${source.slice(0, target)}<AdSenseInArticle />\n\n${source.slice(target)}`;
}
