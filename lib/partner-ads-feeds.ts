import { PARTNER_ADS_PARTNER_ID } from "@/lib/partners";

/**
 * Partner-ads produktfeeds (XML med billedurl).
 * Feed-bannerid ≠ tracking-bannerid i partners.ts — begge hører til partner 57393.
 */
export interface PartnerAdsFeed {
  /** Kort navn til logs / scripts */
  id: string;
  bannerId: string;
  feedId: string;
  merchant: string;
}

export const PARTNER_ADS_FEEDS: readonly PartnerAdsFeed[] = [
  {
    id: "homeshop",
    bannerId: "67428",
    feedId: "1383",
    merchant: "Homeshop",
  },
  {
    id: "proshop",
    bannerId: "67757",
    feedId: "1399",
    merchant: "Proshop",
  },
  {
    id: "kitchenone",
    bannerId: "79283",
    feedId: "1862",
    merchant: "KitchenOne",
  },
  {
    id: "boligcenter",
    bannerId: "106581",
    feedId: "3324",
    merchant: "Boligcenter.dk",
  },
  {
    id: "boligcenter-alt",
    bannerId: "112106",
    feedId: "3794",
    merchant: "Boligcenter.dk",
  },
  {
    id: "fredstone",
    bannerId: "109359",
    feedId: "3559",
    merchant: "Fredstone",
  },
  {
    id: "rito",
    bannerId: "30371",
    feedId: "218",
    merchant: "Rito.dk",
  },
  {
    id: "dh-wines",
    bannerId: "108173",
    feedId: "3461",
    merchant: "DH Wines",
  },
  {
    id: "oko-supermarked",
    bannerId: "99972",
    feedId: "2863",
    merchant: "Økologisk-Supermarked",
  },
  {
    id: "helsebixen",
    bannerId: "28715",
    feedId: "181",
    merchant: "Helsebixen.dk",
  },
  {
    id: "med24",
    bannerId: "42807",
    feedId: "522",
    merchant: "Med24",
  },
  {
    id: "freehand-coffee",
    bannerId: "106500",
    feedId: "3312",
    merchant: "Freehand Coffee Club",
  },
  {
    id: "matchacha",
    bannerId: "112117",
    feedId: "3795",
    merchant: "Matchacha",
  },
  {
    id: "kaffekoncept",
    bannerId: "114884",
    feedId: "4098",
    merchant: "Kaffekoncept",
  },
  {
    id: "espresso-tools",
    bannerId: "118105",
    feedId: "4449",
    merchant: "Espresso Tools",
  },
  {
    id: "muscle-supplements",
    bannerId: "117096",
    feedId: "4337",
    merchant: "Muscle Supplements DK",
  },
  {
    id: "buus-vine",
    bannerId: "118149",
    feedId: "4450",
    merchant: "Buus Vine",
  },
  {
    id: "johnsen-wine",
    bannerId: "114732",
    feedId: "4073",
    merchant: "Johnsen Wine",
  },
  {
    id: "otto-suenson",
    bannerId: "117927",
    feedId: "4434",
    merchant: "Otto Suenson",
  },
  {
    id: "lauridsen-vine",
    bannerId: "116085",
    feedId: "4230",
    merchant: "Lauridsen Vine",
  },
  {
    id: "winther-vin",
    bannerId: "76708",
    feedId: "1766",
    merchant: "Winther Vin",
  },
  {
    id: "beer-me",
    bannerId: "74625",
    feedId: "1666",
    merchant: "Beer Me",
  },
] as const;

export function partnerAdsFeedUrl(
  feed: Pick<PartnerAdsFeed, "bannerId" | "feedId">,
  partnerId: string = PARTNER_ADS_PARTNER_ID
): string {
  const params = new URLSearchParams({
    partnerid: partnerId,
    bannerid: feed.bannerId,
    feedid: feed.feedId,
  });
  return `https://www.partner-ads.com/dk/feed_udlaes.php?${params.toString()}`;
}
