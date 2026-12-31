export interface PartnerBannerConfig {
  href: string;
  imgSrc: string;
  alt: string;
}

export const PARTNER_ADS_PARTNER_ID = "57393";

/** Adtraction publisher / site-id (as=) for Saltet */
export const ADTRACTION_SITE_ID = "2106259690";

/** Betterfeast via Adtraction — to creatives / tracking-URL’er */
export const BETTERFEAST_TRACKING = {
  familiekasse1:
    "https://in.betterfeast.dk/t/t?a=2095901116&as=2106259690&t=2&tk=1",
  familiekasse2:
    "https://in.betterfeast.dk/t/t?a=2095901118&as=2106259690&t=2&tk=1",
} as const;

/** HelloFresh via Adtraction (go.adt231.net) */
export const HELLOFRESH_TRACKING =
  "https://go.adt231.net/t/t?a=1499774533&as=2106259690&t=2&tk=1";

/** Skagenfood via Adtraction (go.adt246.net) — ingen banner-creative */
export const SKAGENFOOD_TRACKING =
  "https://go.adt246.net/t/t?a=1728897977&as=2106259690&t=2&tk=1";

/**
 * Beer Me — specialøl til opskrifter (feed 74625/1666).
 * Tracking-banner = feed-banner. Vare-URL’er i feedet er allerede klikbanner.
 */
export const BEER_ME_BANNER_ID = "74625";
export const BEER_ME_SHOP_URL = "https://www.beer-me.dk/";

/** DH Wines — deep link via htmlurl=produktlink */
export const DH_WINES_BANNER_ID = "108257";
/** DH Wines — display-banner (Partner-ads creative 108310) */
export const DH_WINES_DISPLAY_BANNER_ID = "108310";
export const DH_WINES_SHOP_URL = "https://dhwines.dk/";

/**
 * Winther Vin — display + kategori-deep links.
 * Produktfeed er banner 76708 / feed 1766. Konkrete flasker bruger det banner.
 */
export const WINTHER_BANNER_ID = "76692";
export const WINTHER_PRODUCT_BANNER_ID = "76708";
export const WINTHER_SHOP_URL = "https://winthervin.dk/";

/** Johnsen Wine — produktfeed 114732/4073. Samme banner i vareurl. */
export const JOHNSEN_WINE_BANNER_ID = "114732";

/** Lauridsen Vine — produktfeed 116085/4230. Samme banner i vareurl. */
export const LAURIDSEN_VINE_BANNER_ID = "116085";

/** Buus Vine — produktfeed 118149/4450. Samme banner i vareurl. */
export const BUUS_VINE_BANNER_ID = "118149";

/**
 * Sablen.dk — personligt graverede champagnesabler.
 * Display-banner 110928; intet produktfeed endnu — shop/collection-URL’er.
 */
export const SABLEN_BANNER_ID = "110928";
export const SABLEN_SHOP_URL = "https://sablen.dk/";

/** Fredstone pizza- og bagesten — deep link via htmlurl=produktlink */
export const FREDSTONE_BANNER_ID = "109380";
export const FREDSTONE_SHOP_URL = "https://fredstone.dk/";

/** Økologisk-Supermarked — deep link via htmlurl=produktlink */
export const OKO_SUPERMARKED_BANNER_ID = "100052";
export const OKO_SUPERMARKED_SHOP_URL =
  "https://www.okologisk-supermarked.dk/";

/** Rito.dk — kun sylteglas (butikken er ellers garn/hobby) */
export const RITO_BANNER_ID = "30292";
export const RITO_SHOP_URL = "https://rito.dk/";

/** Homeshop — airfryere, termometre og køkkenudstyr */
export const HOMESHOP_BANNER_ID = "74171";
export const HOMESHOP_SHOP_URL = "https://www.homeshop.dk/";

/**
 * Proshop — MEATER, Woodfire, smart grillgrej.
 * Feed: bannerid=67757 feedid=1399 (samme bannerid til klikbanner/htmlurl).
 */
export const PROSHOP_BANNER_ID = "67757";
export const PROSHOP_SHOP_URL = "https://www.proshop.dk/";

/**
 * Smart-køkken / probe-udvidelse (endnu ikke live):
 * - ComputerSalg (Adtraction)
 * - KitchenOne-probe-udvidelse (Partner-ads feed findes; probe-sortiment begrænset)
 */
export const PENDING_SMART_KITCHEN_NETWORKS = [
  "ComputerSalg",
  "KitchenOne-probe-udvidelse",
] as const;

/** KitchenOne — Instant Pot / trykkogere */
export const KITCHENONE_BANNER_ID = "18776";
export const KITCHENONE_SHOP_URL = "https://www.kitchenone.dk/";

/** Boligcenter.dk — gryder, pander, køkkenudstyr */
export const BOLIGCENTER_BANNER_ID = "106381";
export const BOLIGCENTER_SHOP_URL = "https://www.boligcenter.dk/";

/** Helsebixen — MCT, elektrolytter, kosttilskud */
export const HELSEBIXEN_BANNER_ID = "28715";
export const HELSEBIXEN_SHOP_URL = "https://www.helsebixen.dk/";

/** Med24 — proteinpulver, elektrolytter, sportsernæring */
export const MED24_BANNER_ID = "42807";
export const MED24_SHOP_URL = "https://www.med24.dk/";

/**
 * Muscle Supplements DK — proteinpulver, kasein, kollagen.
 * Feed + tracking: bannerid=117096 feedid=4337.
 */
export const MUSCLE_SUPPLEMENTS_BANNER_ID = "117096";
export const MUSCLE_SUPPLEMENTS_SHOP_URL = "https://musclesupplements.dk/";

/** Freehand Coffee Club — 1 kg bønner/filter (feed 106500/3312) */
export const FREEHAND_BANNER_ID = "106500";
export const FREEHAND_SHOP_URL = "https://freehandcoffeeclub.dk/";

/** Matchacha — ceremonial matcha (feed 112117/3795) */
export const MATCHACHA_BANNER_ID = "112117";
export const MATCHACHA_SHOP_URL = "https://matchacha.dk/";

/**
 * Kaffekoncept (KaffeImperiet) — kontor/kaffe + bønner (feed 114884/4098).
 * Tracking-banner = feed-banner.
 */
export const KAFFE_KONCEPT_BANNER_ID = "114884";
export const KAFFE_KONCEPT_SHOP_URL = "https://kaffekoncept.dk/";

/**
 * Espresso Tools — portafiltre, tampere og barista-tilbehør.
 * Feed + produktlinks: bannerid=118105 feedid=4449.
 * Display: 117990 (930×180) og 117989 (728×90).
 */
export const ESPRESSO_TOOLS_BANNER_ID = "118105";
export const ESPRESSO_TOOLS_DISPLAY_BANNER_ID = "117990";
export const ESPRESSO_TOOLS_DISPLAY_BANNER_SLIM_ID = "117989";
export const ESPRESSO_TOOLS_SHOP_URL = "https://espressotools.dk/";

/**
 * Kaffepro via Adtraction — bønner (product feed pfid=2557).
 * Tracking-program a=1772052715, site as=2106259690.
 */
export const KAFFEPRO_TRACKING = {
  shop: "https://to.kaffepro.dk/t/t?a=1772052715&as=2106259690&t=2&tk=1",
  goldenHarvest1kg:
    "https://to.kaffepro.dk/t/t?a=1772052715&as=2106259690&t=2&tk=1&cupa_sku=50876607201611&fid=2557&url=https://kaffepro.dk/products/kaffepro-golden-harvest-1kg-kaffebonner?variant=50876607201611",
  morningBloom1kg:
    "https://to.kaffepro.dk/t/t?a=1772052715&as=2106259690&t=2&tk=1&cupa_sku=50876609036619&fid=2557&url=https://kaffepro.dk/products/kaffepro-morning-bloom-1kg-kaffebonner?variant=50876609036619",
  arcticShine1kg:
    "https://to.kaffepro.dk/t/t?a=1772052715&as=2106259690&t=2&tk=1&cupa_sku=50876606873931&fid=2557&url=https://kaffepro.dk/products/kaffepro-artic-shine-1kg-kaffebonner?variant=50876606873931",
  nordicDawn500g:
    "https://to.kaffepro.dk/t/t?a=1772052715&as=2106259690&t=2&tk=1&cupa_sku=50876609364299&fid=2557&url=https://kaffepro.dk/products/kaffepro-nordic-dawn-500g-kaffebonner?variant=50876609364299",
} as const;

/**
 * Partner-ads produktlink:
 * klikbanner.php?partnerid=…&bannerid=…&htmlurl=PRODUKTLINK
 */
export function partnerAdsProductUrl(
  bannerId: string,
  productUrl: string,
  partnerId: string = PARTNER_ADS_PARTNER_ID
): string {
  const params = new URLSearchParams({
    partnerid: partnerId,
    bannerid: bannerId,
    htmlurl: productUrl,
  });
  return `https://www.partner-ads.com/dk/klikbanner.php?${params.toString()}`;
}

/** Mellem opskrifter og guides */
export const oaterBanner: PartnerBannerConfig = {
  href: "https://www.partner-ads.com/dk/klikbanner.php?partnerid=57393&bannerid=116078",
  imgSrc:
    "https://www.partner-ads.com/dk/visbanner.php?partnerid=57393&bannerid=116078",
  alt: "Oater 2.0 — frisk havremælk på få minutter",
};

/** Mellem guides og grej */
export const barsetBanner: PartnerBannerConfig = {
  href: "https://www.partner-ads.com/dk/klikbanner.php?partnerid=57393&bannerid=34571",
  imgSrc:
    "https://www.partner-ads.com/dk/visbanner.php?partnerid=57393&bannerid=34571",
  alt: "Få dit eget barsæt",
};

/** Betterfeast — bred banner (854×165) */
export const betterfeastBanner: PartnerBannerConfig = {
  href: BETTERFEAST_TRACKING.familiekasse1,
  imgSrc: "/affiliate/betterfeast/familiekasse-1.png",
  alt: "Betterfeast — færdigtilberedte måltidskasser lavet af kokke. 2×25% rabat på de første Familiekasser",
};

/** Betterfeast — alternativ creative (580×300) */
export const betterfeastBannerAlt: PartnerBannerConfig = {
  href: BETTERFEAST_TRACKING.familiekasse2,
  imgSrc: "/affiliate/betterfeast/familiekasse-2.png",
  alt: "Betterfeast Familiekasse — 2×25% rabat. Færdigtilberedte måltidskasser lavet af kokke",
};

/** HelloFresh — produktbanner */
export const hellofreshBanner: PartnerBannerConfig = {
  href: HELLOFRESH_TRACKING,
  imgSrc: "/affiliate/hellofresh/box.png",
  alt: "HelloFresh — måltidskasse med friske råvarer og opskrift",
};

/** DH Wines — display-banner (108310), lokal creative */
export const dhWinesBanner: PartnerBannerConfig = {
  href: `https://www.partner-ads.com/dk/klikbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${DH_WINES_DISPLAY_BANNER_ID}`,
  imgSrc: "/affiliate/dh-wines/banner-108310.png",
  alt: "DH Wines — eksklusive vine fra hele verden. Sublim service og hurtig levering",
};

/** Winther Vin — display-banner (76692), lokal creative */
export const wintherBanner: PartnerBannerConfig = {
  href: `https://www.partner-ads.com/dk/klikbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${WINTHER_BANNER_ID}`,
  imgSrc: "/affiliate/winther/banner-76692.png",
  alt: "Winther Vin — bland vin fra hele webshoppen og opnå rabat",
};

/** Sablen.dk — display-banner (110928), lokal creative */
export const sablenBanner: PartnerBannerConfig = {
  href: `https://www.partner-ads.com/dk/klikbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${SABLEN_BANNER_ID}`,
  imgSrc: "/affiliate/sablen/banner-110928.png",
  alt: "Sablen.dk — personligt graverede champagnesabler. Bestil din her",
};

/** JPKNIVE — japanske kokkeknive (display-banner 49431) */
export const JPKNIVE_BANNER_ID = "49431";
export const jpkniveBanner: PartnerBannerConfig = {
  href: `https://www.partner-ads.com/dk/klikbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${JPKNIVE_BANNER_ID}`,
  imgSrc: `https://www.partner-ads.com/dk/visbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${JPKNIVE_BANNER_ID}`,
  alt: "Japanske knive med op til 300 lag stål. Tid til nye knive? Find din drømmekniv på JPKNIVE.dk — fra 499 kr.",
};

/** Espresso Tools — display-banner 117990 (930×180) */
export const espressoToolsBanner: PartnerBannerConfig = {
  href: `https://www.partner-ads.com/dk/klikbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${ESPRESSO_TOOLS_DISPLAY_BANNER_ID}`,
  imgSrc: `https://www.partner-ads.com/dk/visbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${ESPRESSO_TOOLS_DISPLAY_BANNER_ID}`,
  alt: "Espresso Tools — gør dit kaffehjørne komplet. Udstyr til hjemmeespresso",
};

/** Espresso Tools — slank display-banner 117989 (728×90) */
export const espressoToolsBannerSlim: PartnerBannerConfig = {
  href: `https://www.partner-ads.com/dk/klikbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${ESPRESSO_TOOLS_DISPLAY_BANNER_SLIM_ID}`,
  imgSrc: `https://www.partner-ads.com/dk/visbanner.php?partnerid=${PARTNER_ADS_PARTNER_ID}&bannerid=${ESPRESSO_TOOLS_DISPLAY_BANNER_SLIM_ID}`,
  alt: "Espresso Tools — udstyret der løfter hjemmeespresso til cafékvalitet",
};

/**
 * Lookup til MDX: `<PartnerBanner bannerId="betterfeast" />`
 * Forside bruger stadig `banner={oaterBanner}` direkte.
 */
export const PARTNER_BANNERS: Record<string, PartnerBannerConfig> = {
  oater: oaterBanner,
  barset: barsetBanner,
  betterfeast: betterfeastBanner,
  "betterfeast-alt": betterfeastBannerAlt,
  hellofresh: hellofreshBanner,
  "dh-wines": dhWinesBanner,
  winther: wintherBanner,
  sablen: sablenBanner,
  jpknive: jpkniveBanner,
  "espresso-tools": espressoToolsBanner,
  "espresso-tools-slim": espressoToolsBannerSlim,
};

export function getPartnerBanner(
  id: string
): PartnerBannerConfig | undefined {
  return PARTNER_BANNERS[id];
}

/** Kuraterede produkt-URL’er: se lib/affiliate-products.ts */
/** Produkt-CTA’er og affiliate:id-links: se lib/affiliate.ts */
