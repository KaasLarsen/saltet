/** Client-safe AdSense constants. Slot IDs come from env so units can be created in AdSense later. */

export const ADSENSE_CLIENT = "ca-pub-7373148222153531";

export type AdSenseFormat = "in-article" | "in-feed" | "multiplex" | "display";

function readSlot(value: string | undefined): string | undefined {
  const slot = value?.trim();
  return slot ? slot : undefined;
}

export const adsenseSlots = {
  inArticle: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE),
  inFeed: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_FEED),
  inFeedLayoutKey: readSlot(process.env.NEXT_PUBLIC_ADSENSE_IN_FEED_LAYOUT_KEY),
  multiplex: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_MULTIPLEX),
  display: readSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_DISPLAY),
} as const;

export function adsenseSlotFor(format: AdSenseFormat): string | undefined {
  switch (format) {
    case "in-article":
      return adsenseSlots.inArticle;
    case "in-feed":
      return adsenseSlots.inFeed;
    case "multiplex":
      return adsenseSlots.multiplex;
    case "display":
      return adsenseSlots.display;
  }
}

/** In-feed needs the layout key AdSense generates with the unit. */
export function adsenseFormatReady(format: AdSenseFormat): boolean {
  if (!adsenseSlotFor(format)) return false;
  if (format === "in-feed") return Boolean(adsenseSlots.inFeedLayoutKey);
  return true;
}
