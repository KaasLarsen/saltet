import { AFFILIATE_FEED_IMAGES } from "@/lib/affiliate-images";
import {
  DH_WINES_PRODUCTS,
  FREDSTONE_PRODUCTS,
  FREEHAND_PRODUCTS,
  HELSEBIXEN_PRODUCTS,
  HOMESHOP_PRODUCTS,
  KITCHENONE_PRODUCTS,
  BOLIGCENTER_PRODUCTS,
  MATCHACHA_PRODUCTS,
  MED24_PRODUCTS,
  MUSCLE_SUPPLEMENTS_PRODUCTS,
  OKO_PRODUCTS,
  PROSHOP_PRODUCTS,
  RITO_PRODUCTS,
  JOHNSEN_WINE_PRODUCTS,
  BUUS_VINE_PRODUCTS,
  KAFFE_KONCEPT_PRODUCTS,
  ESPRESSO_TOOLS_PRODUCTS,
  LAURIDSEN_VINE_PRODUCTS,
  WINTHER_PRODUCTS,
  SABLEN_PRODUCTS,
  BEER_ME_PRODUCTS,
  detectGroceryLanding,
  detectSupplementLanding,
} from "@/lib/affiliate-products";
import { PRICERUNNER_PRODUCTS } from "@/lib/pricerunner-products";
import {
  pricerunnerProductUrl,
  pricerunnerSearchUrl,
} from "@/lib/pricerunner";
import type { Recipe } from "@/lib/types";
import {
  BEER_ME_BANNER_ID,
  BETTERFEAST_TRACKING,
  BUUS_VINE_BANNER_ID,
  BOLIGCENTER_BANNER_ID,
  DH_WINES_BANNER_ID,
  DH_WINES_SHOP_URL,
  FREDSTONE_BANNER_ID,
  WINTHER_BANNER_ID,
  SABLEN_BANNER_ID,
  FREEHAND_BANNER_ID,
  HELLOFRESH_TRACKING,
  HELSEBIXEN_BANNER_ID,
  HOMESHOP_BANNER_ID,
  KAFFE_KONCEPT_BANNER_ID,
  KAFFE_KONCEPT_SHOP_URL,
  ESPRESSO_TOOLS_BANNER_ID,
  ESPRESSO_TOOLS_SHOP_URL,
  KAFFEPRO_TRACKING,
  JOHNSEN_WINE_BANNER_ID,
  KITCHENONE_BANNER_ID,
  LAURIDSEN_VINE_BANNER_ID,
  MATCHACHA_BANNER_ID,
  MED24_BANNER_ID,
  MUSCLE_SUPPLEMENTS_BANNER_ID,
  OKO_SUPERMARKED_BANNER_ID,
  PROSHOP_BANNER_ID,
  RITO_BANNER_ID,
  SKAGENFOOD_TRACKING,
  WINTHER_PRODUCT_BANNER_ID,
  barsetBanner,
  oaterBanner,
  partnerAdsProductUrl,
} from "@/lib/partners";

/** CTA-varianter — grocery / meal_kit aktiveres når partnere lander. */
export type AffiliateVariant = "grej" | "grocery" | "meal_kit" | "wine" | "beer";

export type WineStyle = "red" | "white" | "any";

export type BeerStyle = "dark" | "light" | "any";

export interface AffiliateOffer {
  id: string;
  href: string;
  label: string;
  merchant: string;
  description: string;
  ctaLabel: string;
  variant: AffiliateVariant;
  /**
   * Produktbillede (typisk Partner-ads feed `billedurl`).
   * Udfyldt via AFFILIATE_FEED_IMAGES når feltet mangler.
   */
  image?: string;
  /** Alt-tekst — default: offer.label */
  imageAlt?: string;
  /** Grej-slugs der auto-matcher denne anbefaling på opskrifter. */
  grejSlugs?: string[];
  /** Kategorier hvor tilbuddet er relevant (fallback). */
  categories?: string[];
  /** Sat til false for stub-partnere der endnu ikke er live. */
  enabled?: boolean;
}

function withFeedImage(offer: AffiliateOffer): AffiliateOffer {
  if (offer.image) return offer;
  const image = AFFILIATE_FEED_IMAGES[offer.id];
  if (!image) return offer;
  return { ...offer, image, imageAlt: offer.imageAlt ?? offer.label };
}

function fromPriceRunner(queryKey: string): string {
  const mapped = PRICERUNNER_PRODUCTS[queryKey];
  if (!mapped) return pricerunnerSearchUrl(queryKey);
  return pricerunnerProductUrl(
    mapped.categoryId,
    mapped.productId,
    mapped.slugPath
  );
}

/**
 * Centralt affiliate-register. Skift tracking-URL her — alle CTA’er og
 * `affiliate:id`-links følger med.
 */
export const AFFILIATE_OFFERS: Record<string, AffiliateOffer> = {
  "meater-plus": {
    id: "meater-plus",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.meaterPlus
    ),
    label: "MEATER Plus",
    merchant: "Proshop",
    description:
      "Trådløs sonde med base uden for grillen — så du rammer kernen uden at åbne låget.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
    grejSlugs: [
      "tradlost-stegetermometer",
      "instant-read-vs-bluetooth-termometer",
      "termometer-til-andesteg",
      "meater-plus-vs-pro",
      "meater-bluetooth-forbindelse",
      "stegetermometer-kalibrering-isvand",
      "restvarme-hviletid-app",
      "smart-ovn-vs-traditionel",
    ],
  },
  "meater-pro": {
    id: "meater-pro",
    href: partnerAdsProductUrl(PROSHOP_BANNER_ID, PROSHOP_PRODUCTS.meaterPro),
    label: "MEATER Pro",
    merchant: "Proshop",
    description:
      "Flere sonder og stærkere varme-tolerance — når du kører grill, rotisseri eller åben ild.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
    grejSlugs: [
      "tradlost-stegetermometer",
      "meater-plus-vs-pro",
      "meater-bluetooth-forbindelse",
      "restvarme-hviletid-app",
    ],
  },
  "meater-pro-duo": {
    id: "meater-pro-duo",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.meaterProDuo
    ),
    label: "MEATER Pro Duo",
    merchant: "Proshop",
    description:
      "To Pro-sonder — parallelle stege, gæster med forskellig doneness, eller kerne + andet stykke.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
    grejSlugs: ["meater-plus-vs-pro", "tradlost-stegetermometer"],
  },
  "ninja-woodfire": {
    id: "ninja-woodfire",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaWoodfire
    ),
    label: "Ninja Woodfire Electric BBQ",
    merchant: "Proshop",
    description:
      "El-grill med pellets-røg til altan og forbud mod åben ild — aroma, ikke Texas-pit.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
    grejSlugs: ["ninja-woodfire-el-grill"],
  },
  "weber-rotisserie": {
    id: "weber-rotisserie",
    href: fromPriceRunner("rotisseri grill universal"),
    label: "Weber rotisserie",
    merchant: "via PriceRunner",
    description:
      "Jævn rotation giver sprød svær hele vejen rundt — klassisk grej til flæskesteg og and.",
    ctaLabel: "Se aktuel pris",
    variant: "grej",
    grejSlugs: ["rotisseri-til-grillen"],
  },
  "lodge-dutch-oven": {
    id: "lodge-dutch-oven",
    href: fromPriceRunner("dutch oven støbejern"),
    label: "Lodge Dutch Oven 26 cm",
    merchant: "via PriceRunner",
    description:
      "Tungt låg, jævn varme — det der gør grydebrød og langtidssimrede gryderetter til bageri-kvalitet.",
    ctaLabel: "Se aktuel pris",
    variant: "grej",
    grejSlugs: [
      "vaelg-stoebjernsgryde",
      "stoebjernsgryde-storrelsesguide",
      "stoebjern-rene-skole",
    ],
    categories: ["stobejern"],
  },
  "petromax-dutch-oven": {
    id: "petromax-dutch-oven",
    href: fromPriceRunner("Dutch Oven støbejern 8 liter"),
    label: "Petromax Dutch Oven ft18",
    merchant: "via PriceRunner",
    description:
      "Stor bål-gryde med fødder — til gullasch, chili og alt der skal simre i gløderne.",
    ctaLabel: "Se aktuel pris",
    variant: "grej",
    grejSlugs: ["baalgrej-til-baghaven"],
    categories: ["baalmad"],
  },
  "lodge-skillet": {
    id: "lodge-skillet",
    href: fromPriceRunner("Lodge støbejernspande"),
    label: "Lodge støbejernspande 26 cm",
    merchant: "via PriceRunner",
    description:
      "Den pande vi når efter til smash, chili-start og alt der skal have skorpe.",
    ctaLabel: "Se aktuel pris",
    variant: "grej",
    grejSlugs: ["stoebejern-vs-carbonstaal", "smashburger-grej"],
  },
  "homeshop-airfryer": {
    id: "homeshop-airfryer",
    href: partnerAdsProductUrl(
      HOMESHOP_BANNER_ID,
      HOMESHOP_PRODUCTS.philipsDual
    ),
    label: "Philips Dual Basket Airfryer",
    merchant: "Homeshop",
    description:
      "To kurve, så sticky vinger og tilbehør lander samtidig — uden at fylde ovnen.",
    ctaLabel: "Se hos Homeshop",
    variant: "grej",
    grejSlugs: ["airfryer-vs-ovn-opgoer", "airfryer-tilbehoer"],
    categories: ["airfryer"],
  },
  "homeshop-smash-burger-jern": {
    id: "homeshop-smash-burger-jern",
    href: partnerAdsProductUrl(
      HOMESHOP_BANNER_ID,
      HOMESHOP_PRODUCTS.broilKingSmashBurger
    ),
    label: "Broil King Smash Burger Jern",
    merchant: "Homeshop",
    description:
      "Rustfrit stål med tresidet konstruktion — tryk bøfferne flade på plancha eller støbejern uden at brænde fingrene.",
    ctaLabel: "Se hos Homeshop",
    variant: "grej",
    grejSlugs: ["smashburger-grej"],
  },
  "homeshop-grillspartel-bred": {
    id: "homeshop-grillspartel-bred",
    href: partnerAdsProductUrl(
      HOMESHOP_BANNER_ID,
      HOMESHOP_PRODUCTS.broilKingGrillSpartelBred
    ),
    label: "Broil King Imperial Grillspartel Bred",
    merchant: "Homeshop",
    description:
      "1,8 mm rustfrit stål med bred flade — flip smash-bøffer og skrab skorpen løs uden at bøje bladet.",
    ctaLabel: "Se hos Homeshop",
    variant: "grej",
    grejSlugs: ["smashburger-grej"],
  },
  "homeshop-burger-palet": {
    id: "homeshop-burger-palet",
    href: partnerAdsProductUrl(
      HOMESHOP_BANNER_ID,
      HOMESHOP_PRODUCTS.napoleonBurgerPalet
    ),
    label: "Napoleon Plancha Burgerpalet",
    merchant: "Homeshop",
    description:
      "Bred palet i rustfrit stål med skrå kanter — løft og vend smash-burgere på plancha uden at rive skorpen.",
    ctaLabel: "Se hos Homeshop",
    variant: "grej",
    grejSlugs: ["smashburger-grej"],
  },
  "ninja-airfryer": {
    id: "ninja-airfryer",
    href: fromPriceRunner("Ninja airfryer"),
    label: "Ninja Foodi Max Dual Zone",
    merchant: "via PriceRunner",
    description:
      "To zoner, så sticky vinger og tilbehør lander samtidig — uden at fylde ovnen.",
    ctaLabel: "Se aktuel pris",
    variant: "grej",
  },
  "ninja-crispi-4-i-1": {
    id: "ninja-crispi-4-i-1",
    href: fromPriceRunner("Ninja CRISPi 4-i-1"),
    label: "Ninja CRISPi 4-i-1 (FN101EU)",
    merchant: "via PriceRunner",
    description:
      "Kompakt PowerPod + PFAS-fri glas 1,4 + 3,8 L — Air Fry, Roast, Keep Warm, Recrisp.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-crispi-pro": {
    id: "ninja-crispi-pro",
    href: fromPriceRunner("Ninja CRISPi PRO"),
    label: "Ninja CRISPi PRO 7-i-1 (AS101EU)",
    merchant: "via PriceRunner",
    description:
      "XL CleanCrisp-glas 2,3 + 5,7 L med Max Crisp, Bake, Dehydrate og hævning.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-crispi-dualzone": {
    id: "ninja-crispi-dualzone",
    href: fromPriceRunner("Ninja CRISPi DualZone"),
    label: "Ninja CRISPi DualZone 8-i-1 (DD102EU)",
    merchant: "via PriceRunner",
    description:
      "To uafhængige PFAS-fri glaszoner — kød og kartofler samtidigt med Smart Finish.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-flexdrawer-af500": {
    id: "ninja-flexdrawer-af500",
    href: fromPriceRunner("Ninja FlexDrawer AF500"),
    label: "Ninja Foodi FlexDrawer (AF500EU)",
    merchant: "via PriceRunner",
    description:
      "10,4 L MegaZone eller to Dual Zones — Smart Finish til kød og tilbehør samtidigt.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-double-stack-xl": {
    id: "ninja-double-stack-xl",
    href: fromPriceRunner("Ninja Double Stack XL"),
    label: "Ninja Double Stack XL (SL400EU)",
    merchant: "via PriceRunner",
    description:
      "To skuffer stablet vertikalt — dual zone på den smalle bordbredde.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "cosori-dual-blaze": {
    id: "cosori-dual-blaze",
    href: fromPriceRunner("Cosori Dual Blaze"),
    label: "Cosori Dual Blaze (CAF-P583S)",
    merchant: "via PriceRunner",
    description:
      "Top- og bundvarme i én kurv — mindre ryste-pligt til pommes og flæskesteg.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "philips-na352-dual-basket": {
    id: "philips-na352-dual-basket",
    href: fromPriceRunner("Philips 3000 Series NA352"),
    label: "Philips Series 3000 Dual Basket (NA352)",
    merchant: "via PriceRunner",
    description:
      "Asymmetriske skuffer til hverdags dual-basket uden Ninja-pris.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "onyx-airfryer-8l": {
    id: "onyx-airfryer-8l",
    href: fromPriceRunner("Onyx Cookware Airfryer 8L"),
    label: "Onyx Cookware Airfryer 8L",
    merchant: "via PriceRunner",
    description:
      "8 L single basket med vindue — skarp pris til én stor portion ad gangen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "cosori-dual-blaze-twinfry": {
    id: "cosori-dual-blaze-twinfry",
    href: fromPriceRunner("Cosori Dual Blaze TwinFry"),
    label: "Cosori Dual Blaze TwinFry (CAF-TF101S)",
    merchant: "via PriceRunner",
    description:
      "10 L dual-skuffe med MegaZone og over-/undervarme — direkte duel til FlexDrawer.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "philips-na555-dual-basket": {
    id: "philips-na555-dual-basket",
    href: fromPriceRunner("Philips 5000 Series NA555"),
    label: "Philips 5000 Series Dual Basket (NA555)",
    merchant: "via PriceRunner",
    description:
      "Dobbeltskuffe med damp i den ene kurv — saftigere kød og grønt samtidigt.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-dual-easy-fry-ey901n": {
    id: "tefal-dual-easy-fry-ey901n",
    href: fromPriceRunner("Tefal Dual Easy Fry EY901N"),
    label: "Tefal Dual Easy Fry & Grill (EY901N)",
    merchant: "via PriceRunner",
    description:
      "Asymmetriske skuffer og grillrist — en af Nordens mest solgte dual-zone-modeller.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "obh-nordica-easy-fry-mega": {
    id: "obh-nordica-easy-fry-mega",
    href: fromPriceRunner("OBH Nordica Easy Fry Mega"),
    label: "OBH Nordica Easy Fry Mega (7,5 L)",
    merchant: "via PriceRunner",
    description:
      "Dansk mellemklasse single-basket med Extra Crisp — 7,5 L uden dual-pris.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-foodi-af451eu": {
    id: "ninja-foodi-af451eu",
    href: fromPriceRunner("Ninja Foodi AF451EU"),
    label: "Ninja Foodi Max Dual Zone (AF451EU)",
    merchant: "via PriceRunner",
    description:
      "9,5 L Dual Zone med Smart Cook-stegtermometer — kernetemperatur + Max Crisp.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "philips-na230-2000-series": {
    id: "philips-na230-2000-series",
    href: fromPriceRunner("Philips Airfryer 2000 Series NA230"),
    label: "Philips 2000 Series (NA230/00)",
    merchant: "via PriceRunner",
    description:
      "Prisvenlig 6,2 L RapidAir single — klassisk volumenvare under NA352/NA555.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-foodi-dt200eu": {
    id: "ninja-foodi-dt200eu",
    href: fromPriceRunner("Ninja Foodi DT200EU"),
    label: "Ninja Foodi 10-i-1 Multifunction Oven (DT200EU)",
    merchant: "via PriceRunner",
    description:
      "29 L bordovn med airfryer-funktion — ovnkammer når kurven ikke er nok.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "xiaomi-smart-air-fryer-65l": {
    id: "xiaomi-smart-air-fryer-65l",
    href: fromPriceRunner("Xiaomi Smart Air Fryer 6.5L"),
    label: "Xiaomi Smart Air Fryer (6,5 L)",
    merchant: "via PriceRunner",
    description:
      "Skarp budget-single med app-styring — Mi Home som nice-to-have.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "caso-airfry-steam-700": {
    id: "caso-airfry-steam-700",
    href: fromPriceRunner("Caso AirFry Steam 700"),
    label: "Caso AirFry & Steam 700",
    merchant: "via PriceRunner",
    description:
      "7 L single med damp/kombi — direkte damp-konkurrent til Philips NA555.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "sage-smart-oven-air-fryer-pro": {
    id: "sage-smart-oven-air-fryer-pro",
    href: fromPriceRunner("Sage Smart Oven Air Fryer SOV860"),
    label: "Sage Smart Oven Air Fryer (SOV860)",
    merchant: "via PriceRunner",
    description:
      "Premium 22 L bordovn med Element IQ og airfry — til madnørder.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "cosori-pro-le": {
    id: "cosori-pro-le",
    href: fromPriceRunner("Cosori Pro LE 4.7L"),
    label: "Cosori Pro LE (4,7 L)",
    merchant: "via PriceRunner",
    description:
      "Kompakt begynder-airfryer til singler og små køkkener under 6 L-klassen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "cosori-lite": {
    id: "cosori-lite",
    href: fromPriceRunner("Cosori Lite 3.8L"),
    label: "Cosori Lite (3,8 L)",
    merchant: "via PriceRunner",
    description:
      "Mini-Cosori til minimal bordplads — når 4,7 L stadig er for meget.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "gastroback-design-air-fry-pizza": {
    id: "gastroback-design-air-fry-pizza",
    href: fromPriceRunner("Gastroback Design Air Fry Pizza"),
    label: "Gastroback Design Air Fry & Pizza (42815)",
    merchant: "via PriceRunner",
    description:
      "Hybrid med dedikeret pizzafunktion og airfry — bro mellem pizza og airfryer.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "severin-fr-2445": {
    id: "severin-fr-2445",
    href: fromPriceRunner("Severin FR 2445"),
    label: "Severin FR 2445 XXL (5 L)",
    merchant: "via PriceRunner",
    description:
      "Billig tilbuds-airfryer — test af hvornår en airfryer bliver for billig.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "melissa-airfryer": {
    id: "melissa-airfryer",
    href: fromPriceRunner("Melissa Digital Air Fryer XXL 7.6L"),
    label: "Melissa Digital Air Fryer XXL (7,6 L)",
    merchant: "via PriceRunner",
    description:
      "Dansk kæde-/tilbudsbudget med mange liter — forsøgs-XXL på kampagne.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "kitchenaid-digital-countertop-oven-air-fry": {
    id: "kitchenaid-digital-countertop-oven-air-fry",
    href: fromPriceRunner("KitchenAid Digital Countertop Oven Air Fry"),
    label: "KitchenAid Digital Countertop Oven Air Fry",
    merchant: "via PriceRunner",
    description:
      "Premium design-bordovn med air fry — til dem der ikke vil have en sort plastikkasse.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-easy-fry-grill-precision-ey5058": {
    id: "tefal-easy-fry-grill-precision-ey5058",
    href: fromPriceRunner("Tefal Easy Fry Grill Precision EY5058"),
    label: "Tefal Easy Fry & Grill Precision+ (EY5058)",
    merchant: "via PriceRunner",
    description:
      "Kompakt 4,2 L med støbt grillrist — dansk bestseller i single-klassen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "philips-hd9252-3000-series-l": {
    id: "philips-hd9252-3000-series-l",
    href: fromPriceRunner("Philips 3000 Series HD9252"),
    label: "Philips 3000 Series L (HD9252/90)",
    merchant: "via PriceRunner",
    description:
      "Klassisk 4,1 L entry-Philips — den mange starter med før XXL eller Dual.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "wilfa-crisp-dual-afd-802b": {
    id: "wilfa-crisp-dual-afd-802b",
    href: fromPriceRunner("Wilfa Crisp Dual AFD-802B"),
    label: "Wilfa Crisp Dual (AFD-802B)",
    merchant: "via PriceRunner",
    description:
      "Nordisk 8 L dual-zone — stærk hos isenkræmmere vs. Ninja og Philips.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "breville-halo-flex-rotisserie": {
    id: "breville-halo-flex-rotisserie",
    href: fromPriceRunner("Breville Halo Flex Rotisserie"),
    label: "Breville Halo Flex Rotisserie",
    merchant: "via PriceRunner",
    description:
      "Tønde-ovn med roterende spyd og kurv — til kød- og stegeteknik-nørder.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "witt-pizza-airfryer": {
    id: "witt-pizza-airfryer",
    href: fromPriceRunner("Witt Pizza Airfryer"),
    label: "Witt Pizza & Airfryer",
    merchant: "via PriceRunner",
    description:
      "Dansk design pizza-hybrid — synlig hos Elgiganten, Power og K&K.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "witt-dual-airfryer": {
    id: "witt-dual-airfryer",
    href: fromPriceRunner("Witt Dual Airfryer"),
    label: "Witt Dual Airfryer",
    merchant: "via PriceRunner",
    description:
      "Dansk design dual-zone med høj kædesynlighed vs. Wilfa og Ninja.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-foodi-max-dual-zone-af400": {
    id: "ninja-foodi-max-dual-zone-af400",
    href: fromPriceRunner("Ninja Foodi Max Dual Zone AF400"),
    label: "Ninja Foodi Max Dual Zone (AF400EU)",
    merchant: "via PriceRunner",
    description:
      "Klassisk 9,5 L dobbeltskuffe med Dual Zone og Max Crisp — stadig tung dansk søgevolumen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-max-pro-af180": {
    id: "ninja-max-pro-af180",
    href: fromPriceRunner("Ninja Max Pro AF180"),
    label: "Ninja Max Pro (AF180EU)",
    merchant: "via PriceRunner",
    description:
      "Kompakt 6,2 L single-basket med Max Crisp op til 240 °C — Maillard-skorpe uden dual zone.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "cosori-turboblaze": {
    id: "cosori-turboblaze",
    href: fromPriceRunner("Cosori TurboBlaze"),
    label: "Cosori TurboBlaze (6 L)",
    merchant: "via PriceRunner",
    description:
      "DC-motor og fem blæserhastigheder — hurtigere, mere præcis luftstrøm i én 6 L-kurv.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "philips-hd9880-combi-7000": {
    id: "philips-hd9880-combi-7000",
    href: fromPriceRunner("Philips Airfryer Combi 7000 HD9880"),
    label: "Philips Airfryer Combi 7000 (HD9880/90)",
    merchant: "via PriceRunner",
    description:
      "Topmodel med stegesonde og Rapid CombiAir — XXL single basket til store stykker.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "aiviq-premio-dual": {
    id: "aiviq-premio-dual",
    href: fromPriceRunner("AIVIQ Premio Dual AAF-D321"),
    label: "AIVIQ Premio Dual (AAF-D321)",
    merchant: "via PriceRunner",
    description:
      "Dansk prisfavorit i dual-zone: to skuffer, MEAL-sync og skarp Black Friday-pris.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "onyx-airfryer-dual-11l": {
    id: "onyx-airfryer-dual-11l",
    href: fromPriceRunner("Onyx Cookware Airfryer Dual 11L"),
    label: "Onyx Cookware Airfryer Dual 11L",
    merchant: "via PriceRunner",
    description:
      "To skuffer à 5,5 L med sync — dual-udgaven af den populære Onyx 8L.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "instant-vortex-plus-dual-clearcook": {
    id: "instant-vortex-plus-dual-clearcook",
    href: fromPriceRunner("Instant Vortex Plus Dual ClearCook"),
    label: "Instant Vortex Plus Dual ClearCook",
    merchant: "via PriceRunner",
    description:
      "Dual-skuffer med rude (ClearCook) og lugtfilter — synlig tilberedning uden at åbne.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "siemens-iq700-hb776": {
    id: "siemens-iq700-hb776",
    href: fromPriceRunner("Siemens iQ700 HB776"),
    label: "Siemens iQ700 (HB776G3B2S)",
    merchant: "via PriceRunner",
    description:
      "Indbygget RoastingSensor, pyrolyse og 71 L — sonde i skabet til culotte.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "bosch-series-8-hbg7741": {
    id: "bosch-series-8-hbg7741",
    href: fromPriceRunner("Bosch Series 8 HBG7741"),
    label: "Bosch Series 8 (HBG7741B1)",
    merchant: "via PriceRunner",
    description:
      "PerfectBake Plus og AirFry i indbygningen — bageentusiastens ovn.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "gorenje-pizza-go66": {
    id: "gorenje-pizza-go66",
    href: fromPriceRunner("Gorenje GO66EPIZZA350C"),
    label: "Gorenje GO66EPIZZA350C",
    merchant: "via PriceRunner",
    description:
      "Pizzaprogram og høj varme i indbygningen — kombiner med bagestål.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "miele-vitroline-h2863": {
    id: "miele-vitroline-h2863",
    href: fromPriceRunner("Miele H 2863 BP"),
    label: "Miele VitroLine H 2863 BP",
    merchant: "via PriceRunner",
    description:
      "76 L, pyrolyse og isolation — premium hvis ovnen er husets arbejdshest.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "aeg-steamcrisp-bxs6400": {
    id: "aeg-steamcrisp-bxs6400",
    href: fromPriceRunner("AEG SteamCrisp BXS6400B"),
    label: "AEG SteamCrisp (BXS6400B)",
    merchant: "via PriceRunner",
    description:
      "Varmluft + damp-hybrid — saftig midte og sprød skorpe uden fuld dampovn.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "sage-fast-slow-pro": {
    id: "sage-fast-slow-pro",
    href: fromPriceRunner("Sage Fast Slow Pro"),
    label: "Sage Fast Slow Pro (BPR700)",
    merchant: "via PriceRunner",
    description:
      "El-trykkoger med automatisk aflastning — luksus uden manuel ventil.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-secure-5-neo": {
    id: "tefal-secure-5-neo",
    href: fromPriceRunner("Tefal Secure 5 Neo 6L"),
    label: "Tefal Secure 5 Neo 6L",
    merchant: "via PriceRunner",
    description:
      "Komfur-trykkoger til induktion — kraftig fond til skarp pris.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "instant-pot-duo-crisp": {
    id: "instant-pot-duo-crisp",
    href: fromPriceRunner("Instant Pot Duo Crisp"),
    label: "Instant Pot Duo Crisp + Air Fryer",
    merchant: "via PriceRunner",
    description:
      "Tryklåg + AirFry-låg — mør kylling og sprødt skind i samme gryde.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "onyx-multicooker-11i1": {
    id: "onyx-multicooker-11i1",
    href: fromPriceRunner("Onyx Cookware Multicooker"),
    label: "Onyx 11-i-1 Multicooker",
    merchant: "via PriceRunner",
    description:
      "Budget el-tryk med damp og ris — genvej til hverdags-simreretter.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "wmf-perfect-plus": {
    id: "wmf-perfect-plus",
    href: fromPriceRunner("WMF Perfect Plus"),
    label: "WMF Perfect Plus",
    merchant: "via PriceRunner",
    description:
      "Cromargan komfur-trykkoger med TransTherm-bund — premium arvestål.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "kuhn-rikon-duromatic": {
    id: "kuhn-rikon-duromatic",
    href: fromPriceRunner("Kuhn Rikon Duromatic"),
    label: "Kuhn Rikon Duromatic",
    merchant: "via PriceRunner",
    description:
      "Premium komfur-trykkoger med støjsvag fjederventil og bred brunebund.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "ninja-foodi-max-smartlid": {
    id: "ninja-foodi-max-smartlid",
    href: fromPriceRunner("Ninja Foodi MAX SmartLid OL750EU"),
    label: "Ninja Foodi MAX SmartLid OL750EU",
    merchant: "via PriceRunner",
    description:
      "Ét SmartLid til tryk og airfry plus integreret stegetermometer.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "funktion-trykkoger-6l": {
    id: "funktion-trykkoger-6l",
    href: fromPriceRunner("Funktion Trykkoger 6L"),
    label: "Funktion Trykkoger 6L",
    merchant: "via PriceRunner",
    description:
      "Budget komfur-trykkoger med induktion — indgangsbillet til tryk.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "chef-iq-smart-cooker": {
    id: "chef-iq-smart-cooker",
    href: fromPriceRunner("Chef iQ Smart Cooker"),
    label: "Chef iQ Smart Cooker",
    merchant: "via PriceRunner",
    description:
      "El-trykkoger med indbygget vægt og app-guides.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-clipsominut-easy": {
    id: "tefal-clipsominut-easy",
    href: fromPriceRunner("Tefal ClipsoMinut' Easy 6L"),
    label: "Tefal ClipsoMinut' Easy 6L",
    merchant: "via PriceRunner",
    description:
      "Komfur-trykkoger med enhånds Clipso-lås — begyndervenlig.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-oleoclean-pro-fr8040": {
    id: "tefal-oleoclean-pro-fr8040",
    href: fromPriceRunner("Tefal Oleoclean Pro FR8040"),
    label: "Tefal Oleoclean Pro (FR8040)",
    merchant: "via PriceRunner",
    description:
      "Oliefriture med automatisk filtrering og olieboks — hverdagens konge.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-easy-pro-fr3330": {
    id: "tefal-easy-pro-fr3330",
    href: fromPriceRunner("Tefal Easy Pro FR3330"),
    label: "Tefal Easy Pro (FR3330)",
    merchant: "via PriceRunner",
    description:
      "Klassisk 3 L oliefriture med cool zone — prisvenlig bestseller.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "fritel-turbo-sf-4208": {
    id: "fritel-turbo-sf-4208",
    href: fromPriceRunner("Fritel Turbo SF 4208"),
    label: "Fritel Turbo SF 4208",
    merchant: "via PriceRunner",
    description:
      "Belgisk 3 L med dobbelt varmelegeme — lynhurtig temp-recovery.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "fritel-frytastic-5371": {
    id: "fritel-frytastic-5371",
    href: fromPriceRunner("Fritel Frytastic 5371"),
    label: "Fritel Frytastic 5371",
    merchant: "via PriceRunner",
    description:
      "4 L rustfrit stål med Turbo SF op til 3200 W — familieportioner.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "delonghi-rotofry-f28311": {
    id: "delonghi-rotofry-f28311",
    href: fromPriceRunner("DeLonghi RotoFry F28311"),
    label: "De'Longhi RotoFry (F28311)",
    merchant: "via PriceRunner",
    description:
      "Roterende skrå kurv — ægte frituresprødhed med halv olie.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tefal-oleoclean-compact-fr7016": {
    id: "tefal-oleoclean-compact-fr7016",
    href: fromPriceRunner("Tefal Oleoclean Compact FR7016"),
    label: "Tefal Oleoclean Compact (FR7016)",
    merchant: "via PriceRunner",
    description:
      "Kompakt 2 L Oleoclean med filtrering — til små husstande.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "onyx-frituregryde-3l": {
    id: "onyx-frituregryde-3l",
    href: fromPriceRunner("Onyx Cookware Frituregryde 3L"),
    label: "Onyx Cookware Frituregryde 3L",
    merchant: "via PriceRunner",
    description:
      "Dansk online-brand 3 L oliefriture — skarp pris og volumen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "tristar-fr-6937": {
    id: "tristar-fr-6937",
    href: fromPriceRunner("TriStar FR-6937"),
    label: "TriStar FR-6937",
    merchant: "via PriceRunner",
    description:
      "Dobbeltfriture 2 × 3 L og 3600 W — to retter ved hver sin temp.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "princess-185000": {
    id: "princess-185000",
    href: fromPriceRunner("Princess 185000"),
    label: "Princess 185000",
    merchant: "via PriceRunner",
    description:
      "Budget 5 L rustfri med 3270 W og koldzone — højwatt uden Fritel-pris.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "moulinex-super-uno-am302130": {
    id: "moulinex-super-uno-am302130",
    href: fromPriceRunner("Moulinex Super Uno AM302130"),
    label: "Moulinex Super Uno (AM302130)",
    merchant: "via PriceRunner",
    description:
      "Lukket 2,2 L med kulfilter — Tænk-klassiker mod stegeos.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "fritel-fr-1355": {
    id: "fritel-fr-1355",
    href: fromPriceRunner("Fritel FR 1355"),
    label: "Fritel FR 1355",
    merchant: "via PriceRunner",
    description:
      "Prisvenlig belgisk 3 L på 2200 W — midtklasse mod Easy Pro.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "severin-fr-2408": {
    id: "severin-fr-2408",
    href: fromPriceRunner("Severin FR 2408"),
    label: "Severin FR 2408",
    merchant: "via PriceRunner",
    description:
      "Mini 0,95 L med fondue — til enkeltpersoner og små portioner.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "hendi-blue-line-4l": {
    id: "hendi-blue-line-4l",
    href: fromPriceRunner("Hendi Kitchen Line 4L"),
    label: "Hendi Kitchen Line 4L",
    merchant: "via PriceRunner",
    description:
      "Semi-pro 4 L / 3000 W horeca-friture — pølsevognskvalitet på bordet.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "proficook-pc-fr-1088": {
    id: "proficook-pc-fr-1088",
    href: fromPriceRunner("ProfiCook PC-FR 1088"),
    label: "ProfiCook PC-FR 1088",
    merchant: "via PriceRunner",
    description:
      "4 L stålfriture med LCD, timer og koldzone — digital midtklasse.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "delonghi-fs6067": {
    id: "delonghi-fs6067",
    href: fromPriceRunner("DeLonghi FS6067"),
    label: "De'Longhi FS6067",
    merchant: "via PriceRunner",
    description:
      "Lukket 2,4 L med Easy Clean-aftapning — alternativ til Oleoclean-boks.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "severin-fr-2431": {
    id: "severin-fr-2431",
    href: fromPriceRunner("Severin FR 2431"),
    label: "Severin FR 2431",
    merchant: "via PriceRunner",
    description:
      "3 L rustfri budget-klassiker på 2000 W — bundlinje under 500 kr.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "clatronic-fr-3390": {
    id: "clatronic-fr-3390",
    href: fromPriceRunner("Clatronic FR 3390"),
    label: "Clatronic FR 3390",
    merchant: "via PriceRunner",
    description:
      "Ultra-budget 2 L under 300 kr — hvornår en friture bliver for billig.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "blackstone-2144eu": {
    id: "blackstone-2144eu",
    href: fromPriceRunner("Blackstone 2144EU"),
    label: "Blackstone 2144EU",
    merchant: "via PriceRunner",
    description:
      "Bord-gas-plancha med rå stålplade — smashburger-kongen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "le-marquier-amalia": {
    id: "le-marquier-amalia",
    href: fromPriceRunner("Le Marquier Amalia plancha"),
    label: "Le Marquier Amalia",
    merchant: "via PriceRunner",
    description:
      "Fransk premium gas-plancha med emaljeret støbejernsplade.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "cozze-g-800-plancha": {
    id: "cozze-g-800-plancha",
    href: fromPriceRunner("Cozze G-800 Plancha"),
    label: "Cozze G-800 Plancha",
    merchant: "via PriceRunner",
    description:
      "Dansk gas-plancha med LED-temperaturindikator og 3 brændere.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "taurus-steak-max-2600": {
    id: "taurus-steak-max-2600",
    href: fromPriceRunner("Taurus Steak Max 2600W"),
    label: "Taurus Steak Max 2600W",
    merchant: "via PriceRunner",
    description:
      "Kraftig el-stegeplade til altan — 2600W plancha-skorpe uden gas.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "napoleon-indsats-plancha": {
    id: "napoleon-indsats-plancha",
    href: fromPriceRunner("Napoleon Reversible Griddle 56426"),
    label: "Napoleon indsats-plancha 56426",
    merchant: "via PriceRunner",
    description:
      "Reversibel støbejerns-plancha til Rogue/Freestyle-grillen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "qookware-carbonstaal-stegeplade": {
    id: "qookware-carbonstaal-stegeplade",
    href: fromPriceRunner("Qookware Carbonstål Stegeplade"),
    label: "Qookware Carbonstål Stegeplade",
    merchant: "via PriceRunner",
    description:
      "Universal carbonstål-plade 44×23 cm — smash-skorpe op til 300 °C.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "weber-crafted-plancha": {
    id: "weber-crafted-plancha",
    href: fromPriceRunner("Weber Crafted Plancha 7682"),
    label: "Weber Crafted Plancha 7682",
    merchant: "via PriceRunner",
    description:
      "Porcelænsemaljeret støbejerns-indsats til Weber Crafted-systemet.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },

  "weber-q-3200n-plus": {
    id: "weber-q-3200n-plus",
    href: fromPriceRunner("Weber Q 3200N+"),
    label: "Weber Q 3200N+",
    merchant: "via PriceRunner",
    description:
      "Kompakt Weber-gasgrill med premium-vogn — 2 brændere til altan og terrasse.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "napoleon-rogue-425": {
    id: "napoleon-rogue-425",
    href: fromPriceRunner("Napoleon Rogue 425"),
    label: "Napoleon Rogue 425",
    merchant: "via PriceRunner",
    description:
      "3-brænder hverdagsgrill med ca. 60×45 cm rist — zoner til culotte og gæster.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "morso-forno-gas-grande": {
    id: "morso-forno-gas-grande",
    href: fromPriceRunner("Morsø Forno Gas Grande"),
    label: "Morsø Forno Gas Grande",
    merchant: "via PriceRunner",
    description:
      "Dansk gasgrill med kuppel — hybrid mellem rist-grill og outdoor-ovn.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "char-broil-professional-pro-s-3": {
    id: "char-broil-professional-pro-s-3",
    href: fromPriceRunner("Char-Broil Professional PRO S 3"),
    label: "Char-Broil Professional PRO S 3",
    merchant: "via PriceRunner",
    description:
      "Prisgunstig 3-brænder med TRU-Infrared — flest zoner for pengene.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "napoleon-travelq-pro285x": {
    id: "napoleon-travelq-pro285x",
    href: fromPriceRunner("Napoleon TravelQ PRO285X"),
    label: "Napoleon TravelQ PRO285X",
    merchant: "via PriceRunner",
    description:
      "Bærbar 2-brænder med saksevogn — altan, camping og small space.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "weber-spirit-e-410": {
    id: "weber-spirit-e-410",
    href: fromPriceRunner("Weber Spirit E-410"),
    label: "Weber Spirit E-410",
    merchant: "via PriceRunner",
    description:
      "4-brænder hverdags-Weber med Flavorizer Bars — mellem Q og Genesis.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "weber-genesis-e-335w": {
    id: "weber-genesis-e-335w",
    href: fromPriceRunner("Weber Genesis E-335W"),
    label: "Weber Genesis E-335W",
    merchant: "via PriceRunner",
    description:
      "Premium 3-brænder med Sear Zone, sidebrænder og Crafted-rist.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "broil-king-baron-490": {
    id: "broil-king-baron-490",
    href: fromPriceRunner("Broil King Baron 490"),
    label: "Broil King Baron 490",
    merchant: "via PriceRunner",
    description:
      "4-brænder med bagbrænder — rotisseri-klar hverdagsgrill.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "everdure-force-gen-iii": {
    id: "everdure-force-gen-iii",
    href: fromPriceRunner("Everdure Force Gen III"),
    label: "Everdure Force Gen III",
    merchant: "via PriceRunner",
    description:
      "Mobil 2-brænder design-grill med hjul — altan og compact cart.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "weber-go-anywhere-gas": {
    id: "weber-go-anywhere-gas",
    href: fromPriceRunner("Weber Go-Anywhere Gas"),
    label: "Weber Go-Anywhere Gas",
    merchant: "via PriceRunner",
    description:
      "Mini Weber-gasgrill til camping og bitte altaner.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "satake-vendbar-stegeplade": {
    id: "satake-vendbar-stegeplade",
    href: fromPriceRunner("Satake vendbar stegeplade"),
    label: "Satake Vendbar Stegeplade",
    merchant: "via PriceRunner",
    description:
      "Budget støbejern — glat plancha-side og rillet grillside.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "joergsholm-hybrid-stegeplade": {
    id: "joergsholm-hybrid-stegeplade",
    href: fromPriceRunner("Jørgsholm Hybrid Stegeplade"),
    label: "Jørgsholm Hybrid Stegeplade",
    merchant: "via PriceRunner",
    description:
      "Stor hybrid-stegeplade ~49×31 cm — plads så grønt steger, ikke damper.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "kamado-sumo-rund-plancha": {
    id: "kamado-sumo-rund-plancha",
    href: fromPriceRunner("Kamado Sumo støbejern stegeplade rund"),
    label: "Kamado Sumo rund støbejernsplancha",
    merchant: "via PriceRunner",
    description:
      "Rund støbejernsplade til kuglegrill og kamado.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
  },
  "homeshop-airfryer-kategori": {
    id: "homeshop-airfryer-kategori",
    href: partnerAdsProductUrl(
      HOMESHOP_BANNER_ID,
      HOMESHOP_PRODUCTS.airfryerCategory
    ),
    label: "Airfryere hos Homeshop",
    merchant: "Homeshop",
    description:
      "Se aktuelle Ninja- og øvrige airfryere hos Homeshop — tjek lager og fragt.",
    ctaLabel: "Se hos Homeshop",
    variant: "grej",
  },
  "boligcenter-airfryer-kategori": {
    id: "boligcenter-airfryer-kategori",
    href: partnerAdsProductUrl(
      BOLIGCENTER_BANNER_ID,
      BOLIGCENTER_PRODUCTS.airfryer
    ),
    label: "Airfryere hos Boligcenter",
    merchant: "Boligcenter.dk",
    description:
      "Gennemse airfryere og køkkenapparater hos Boligcenter — sammenlign med PriceRunner.",
    ctaLabel: "Se hos Boligcenter",
    variant: "grej",
  },
  "kitchenone-instant-pot": {
    id: "kitchenone-instant-pot",
    href: partnerAdsProductUrl(
      KITCHENONE_BANNER_ID,
      KITCHENONE_PRODUCTS.instantPotDuoPlus
    ),
    label: "Instant Pot Duo Plus 5,7 L",
    merchant: "KitchenOne",
    description:
      "Trykkoger til hverdags-simreretter — pulled pork, gullasch og supper på en brøkdel af tiden.",
    ctaLabel: "Se hos KitchenOne",
    variant: "grej",
    grejSlugs: ["trykkoger-vs-slowcooker"],
    categories: ["trykkoger"],
  },
  "kitchenone-duo-crisp": {
    id: "kitchenone-duo-crisp",
    href: partnerAdsProductUrl(
      KITCHENONE_BANNER_ID,
      KITCHENONE_PRODUCTS.instantDuoCrisp
    ),
    label: "Instant Pot Duo Crisp + Air Fryer",
    merchant: "KitchenOne",
    description:
      "Tryk til mørhed, AirFry-låg til skorpe — kylling og pulled pork i samme gryde.",
    ctaLabel: "Se hos KitchenOne",
    variant: "grej",
    categories: ["trykkoger", "airfryer"],
  },
  "kitchenone-ninja-blast": {
    id: "kitchenone-ninja-blast",
    href: partnerAdsProductUrl(
      KITCHENONE_BANNER_ID,
      KITCHENONE_PRODUCTS.ninjaBlastDenim
    ),
    label: "Ninja Blast trådløs bærbar blender, denimblå",
    merchant: "KitchenOne",
    description:
      "Trådløs to-go-blender til smoothies — blend og drik af samme kop.",
    ctaLabel: "Se hos KitchenOne",
    variant: "grej",
    categories: ["smoothies"],
  },
  "kitchenone-ninja-detect-pro": {
    id: "kitchenone-ninja-detect-pro",
    href: partnerAdsProductUrl(
      KITCHENONE_BANNER_ID,
      KITCHENONE_PRODUCTS.ninjaDetectPro
    ),
    label: "Ninja TB201EU Detect Pro",
    merchant: "KitchenOne",
    description:
      "Kandeblender med Detect — jævn smoothie og bowl i større portioner.",
    ctaLabel: "Se hos KitchenOne",
    variant: "grej",
  },
  "kitchenone-nutribullet-power-core": {
    id: "kitchenone-nutribullet-power-core",
    href: partnerAdsProductUrl(
      KITCHENONE_BANNER_ID,
      KITCHENONE_PRODUCTS.nutribulletPowerCore
    ),
    label: "Nutribullet Power Core 2 L",
    merchant: "KitchenOne",
    description:
      "2 liters kandeblender til hverdags-smoothies og større portioner.",
    ctaLabel: "Se hos KitchenOne",
    variant: "grej",
  },
  "boligcenter-stegepande": {
    id: "boligcenter-stegepande",
    href: partnerAdsProductUrl(
      BOLIGCENTER_BANNER_ID,
      BOLIGCENTER_PRODUCTS.stegepande30
    ),
    label: "Støbejernspande 30 cm",
    merchant: "Boligcenter.dk",
    description:
      "Rund støbejernspande til skorpe på hakkebøf, frikadeller og one-pan-retter.",
    ctaLabel: "Se hos Boligcenter",
    variant: "grej",
    grejSlugs: ["smashburger-grej", "plancha-vs-stobejern"],
    categories: ["pande"],
  },
  "boligcenter-stoebjernsgryde": {
    id: "boligcenter-stoebjernsgryde",
    href: partnerAdsProductUrl(
      BOLIGCENTER_BANNER_ID,
      BOLIGCENTER_PRODUCTS.stoebjernsgryde5l
    ),
    label: "Støbejernsgryde 5 L (Ø26,5 cm)",
    merchant: "Boligcenter.dk",
    description:
      "Klassisk størrelse til gullasch, bolognese og alt der skal simre under låg.",
    ctaLabel: "Se hos Boligcenter",
    variant: "grej",
    categories: ["gryde"],
  },
  /** Alias — ældre id’er / eksplicit frontmatter */
  "boligcenter-gryder": {
    id: "boligcenter-gryder",
    href: partnerAdsProductUrl(
      BOLIGCENTER_BANNER_ID,
      BOLIGCENTER_PRODUCTS.stoebjernsgryde5l
    ),
    label: "Støbejernsgryde 5 L (Ø26,5 cm)",
    merchant: "Boligcenter.dk",
    description:
      "Klassisk størrelse til gullasch, bolognese og alt der skal simre under låg.",
    ctaLabel: "Se hos Boligcenter",
    variant: "grej",
  },
  "boligcenter-saucegryde": {
    id: "boligcenter-saucegryde",
    href: partnerAdsProductUrl(
      BOLIGCENTER_BANNER_ID,
      BOLIGCENTER_PRODUCTS.gryderOgStegepander
    ),
    label: "Saucekasserolle / kogegrej",
    merchant: "Boligcenter.dk",
    description:
      "Det rigtige grej sikrer, at sovsen ikke skiller — jævn varme i en god kasserolle slår billig tynd bund hver gang.",
    ctaLabel: "Se kogegrej",
    variant: "grej",
    grejSlugs: ["kobbergryder"],
  },
  "ooni-infrared": {
    id: "ooni-infrared",
    href: fromPriceRunner("infrarødt termometer"),
    label: "Ooni infrarødt termometer",
    merchant: "via PriceRunner",
    description:
      "Mål stenens overflade på et sekund — så du ved, hvornår pizzaovnen er klar.",
    ctaLabel: "Se aktuel pris",
    variant: "grej",
    grejSlugs: [
      "infrared-termometer-pizza",
      "infrared-termometer-test",
      "hvilken-pizzaovn",
    ],
    categories: ["pizzaovn"],
  },
  fredstone: {
    id: "fredstone",
    href: partnerAdsProductUrl(FREDSTONE_BANNER_ID, FREDSTONE_PRODUCTS.rund36),
    label: "Fredstone pizzasten Ø 36 cm",
    merchant: "Fredstone",
    description:
      "Danskproduceret rund sten til grill — holder varmen, så bunden bliver sprød pizza efter pizza.",
    ctaLabel: "Se Fredstone Ø 36",
    variant: "grej",
    grejSlugs: ["vaelg-bagestaal", "bagestaal-vs-bagesten", "pizzasten-rengoering"],
  },
  "fredstone-bagesten": {
    id: "fredstone-bagesten",
    href: partnerAdsProductUrl(
      FREDSTONE_BANNER_ID,
      FREDSTONE_PRODUCTS.bagesten60
    ),
    label: "Fredstone bagesten 60×30,5 cm",
    merchant: "Fredstone",
    description:
      "Rektangulær bagesten til focaccia og brød på grillen — jævn undervarme uden at brænde igennem.",
    ctaLabel: "Se Fredstone bagesten",
    variant: "grej",
  },
  "dh-wines": {
    id: "dh-wines",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.shop),
    label: "DH Wines",
    merchant: "DH Wines",
    description:
      "Du må aldrig koge sauce på en vin, du ikke vil drikke — find madlavnings- og drikkevin hos DH Wines.",
    ctaLabel: "Find vin til retten",
    variant: "wine",
  },
  "dh-wines-hvid": {
    id: "dh-wines-hvid",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.simonsigChenin
    ),
    label: "Simonsig Chenin Blanc",
    merchant: "DH Wines",
    description:
      "Tør hvidvin til sauce og glasset — aldrig den billigste «madlavningsvin», du ikke selv vil drikke.",
    ctaLabel: "Køb hvidvinen",
    variant: "wine",
  },
  "dh-wines-rood": {
    id: "dh-wines-rood",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.rodCollection
    ),
    label: "Rødvin til madlavning",
    merchant: "DH Wines",
    description:
      "Du må aldrig koge rødvinssauce på en vin, du ikke vil drikke. Find den her i 100–200 kr-klassen.",
    ctaLabel: "Se rødvine",
    variant: "wine",
  },
  "dh-la-villette-pinot": {
    id: "dh-la-villette-pinot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.laVillettePinot
    ),
    label: "La Villette Pinot Noir 2023",
    merchant: "DH Wines",
    description:
      "Syre og kirsebær til andesteg — mellemfyldig Pinot der ikke knuser juleanden. Ca. 129 kr.",
    ctaLabel: "Køb Pinot til anden",
    variant: "wine",
  },
  "dh-casali-barbera": {
    id: "dh-casali-barbera",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.casaliBarbera
    ),
    label: "Casali del Barone Barbera 2024",
    merchant: "DH Wines",
    description:
      "Budget-juleaften med syre: Barbera fra Piemonte — én flaske der klarer både and og flæskesteg. Ca. 99 kr.",
    ctaLabel: "Køb Barbera",
    variant: "wine",
  },
  "dh-promesse-pinot": {
    id: "dh-promesse-pinot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.promessePinot
    ),
    label: "Promesse Pinot Noir ØKO 2022",
    merchant: "DH Wines",
    description:
      "Økologisk Pinot fra Pays d'Oc — syre og kirsebær til and, uden at blive tung. Ca. 129 kr.",
    ctaLabel: "Køb Promesse Pinot",
    variant: "wine",
  },
  "dh-vina-marro-rioja": {
    id: "dh-vina-marro-rioja",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.vinaMarroRioja
    ),
    label: "Viña Marro Rioja Crianza 2023",
    merchant: "DH Wines",
    description:
      "Klassisk Rioja til flæskesteg — kirsebær, blød tannin og nok krop til svær og sovs. Ca. 129 kr.",
    ctaLabel: "Køb Rioja til flæskestegen",
    variant: "wine",
  },
  "dh-gsm-villette": {
    id: "dh-gsm-villette",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.gsmVillette
    ),
    label: "GSM Maison de La Villette 2022",
    merchant: "DH Wines",
    description:
      "Grenache/Syrah/Mourvèdre — krydderi og varme til flæskesteg, rødkål og andesovs. Ca. 129 kr.",
    ctaLabel: "Køb Rhône-blend",
    variant: "wine",
  },
  "dh-paul-jaboulet": {
    id: "dh-paul-jaboulet",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.paulJaboulet
    ),
    label: "Paul Jaboulet Parallèle 45 ØKO",
    merchant: "DH Wines",
    description:
      "Økologisk Côtes-du-Rhône med krop til julebordet — solid default når stegen er svin. Ca. 139 kr.",
    ctaLabel: "Køb Jaboulet",
    variant: "wine",
  },
  "dh-cava-vega-brut": {
    id: "dh-cava-vega-brut",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.vegaCavaBrut
    ),
    label: "Vega Medien Cava Brut ØKO",
    merchant: "DH Wines",
    description:
      "Tør øko-cava til forret, butterdej og det meste af nytårsaften — før I åbner champagne. Ca. 119 kr.",
    ctaLabel: "Køb cava",
    variant: "wine",
  },
  "dh-simonsig-vonkel": {
    id: "dh-simonsig-vonkel",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.simonsigVonkel
    ),
    label: "Simonsig Kaapse Vonkel Brut 2023",
    merchant: "DH Wines",
    description:
      "Sydafrikansk méthode cap classique — traditionel metode, brut, til midnat uden Champagne-pris. Ca. 199 kr.",
    ctaLabel: "Køb Kaapse Vonkel",
    variant: "wine",
  },
  "dh-lormarins-brut": {
    id: "dh-lormarins-brut",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.lormarinsBrut
    ),
    label: "L'Ormarins Brut Classique",
    merchant: "DH Wines",
    description:
      "Anthonij Rupert MCC brut — finere bobler til skaldyr og skål, stadig under Champagne-budget. Ca. 199 kr.",
    ctaLabel: "Køb L'Ormarins",
    variant: "wine",
  },
  "dh-cremant-bourgogne": {
    id: "dh-cremant-bourgogne",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.cremantBourgogne
    ),
    label: "Crémant de Bourgogne Brut",
    merchant: "DH Wines",
    description:
      "Cave de Bissey — fransk crémant på traditionel metode til forret og midnat. Ca. 219 kr.",
    ctaLabel: "Køb crémant",
    variant: "wine",
  },
  "dh-yves-loison-champagne": {
    id: "dh-yves-loison-champagne",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.yvesLoisonChampagne
    ),
    label: "Yves Loison Champagne Clovis Brut",
    merchant: "DH Wines",
    description:
      "Ægte champagne til midnatsskålen — én god flaske slår tre middelmådige. Ca. 399 kr.",
    ctaLabel: "Køb champagne",
    variant: "wine",
  },
  winther: {
    id: "winther",
    href: partnerAdsProductUrl(WINTHER_BANNER_ID, WINTHER_PRODUCTS.shop),
    label: "Winther Vin",
    merchant: "Winther Vin",
    description:
      "Bland selv 6 flasker fra hele shoppen og få rabat — rødvin, champagne og mousserende til festbordet.",
    ctaLabel: "Shop Winther Vin",
    variant: "wine",
  },
  "winther-rodvin": {
    id: "winther-rodvin",
    href: partnerAdsProductUrl(WINTHER_BANNER_ID, WINTHER_PRODUCTS.rodvin),
    label: "Rødvin hos Winther",
    merchant: "Winther Vin",
    description:
      "Kig rødvinskategorien — bland med resten af julekassen og spar på 6 flasker.",
    ctaLabel: "Se rødvin",
    variant: "wine",
  },
  "winther-champagne": {
    id: "winther-champagne",
    href: partnerAdsProductUrl(WINTHER_BANNER_ID, WINTHER_PRODUCTS.champagne),
    label: "Champagne hos Winther",
    merchant: "Winther Vin",
    description:
      "Champagne-hylden til midnatsskålen — bland med cava/crémant fra mousserende hvis budgettet er stramt.",
    ctaLabel: "Se champagne",
    variant: "wine",
  },
  "winther-mousserende": {
    id: "winther-mousserende",
    href: partnerAdsProductUrl(
      WINTHER_BANNER_ID,
      WINTHER_PRODUCTS.mousserende
    ),
    label: "Mousserende hos Winther",
    merchant: "Winther Vin",
    description:
      "Cava, crémant og prosecco til forret og snacks — gem den dyre champagne til kl. 24.",
    ctaLabel: "Se mousserende",
    variant: "wine",
  },
  "johnsen-moulin-deole": {
    id: "johnsen-moulin-deole",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.moulinDeole
    ),
    label: "Côtes-du-Rhône Grande Réserve Marquis Moulin d'Eole 2024",
    merchant: "Johnsen Wine",
    description:
      "Côtes-du-Rhône med krop til flæskesteg — samme job som Jaboulet, fra en anden shop. Ca. 99 kr.",
    ctaLabel: "Køb Côtes-du-Rhône",
    variant: "wine",
  },
  "lauridsen-bourgogne-pinot": {
    id: "lauridsen-bourgogne-pinot",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.bourgognePinot
    ),
    label: "Mommessin Bourgogne Pinot Noir",
    merchant: "Lauridsen Vine",
    description:
      "Pinot fra Bourgogne med syre til andefedt. Ca. 209 kr.",
    ctaLabel: "Køb Bourgogne-pinot",
    variant: "wine",
  },
  "dh-montes-cabernet": {
    id: "dh-montes-cabernet",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.montesCabernet
    ),
    label: "Montes Alpha Cabernet Reserva 2022",
    merchant: "DH Wines",
    description:
      "Cabernet med moden tannin til bøf og stegeskorpe. Ca. 129 kr.",
    ctaLabel: "Køb Cabernet til bøffen",
    variant: "wine",
  },
  "dh-vinaria-malbec": {
    id: "dh-vinaria-malbec",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.vinariaMalbec
    ),
    label: "Vinaria din Vale Malbec 2022",
    merchant: "DH Wines",
    description:
      "Malbec med mørk frugt til ribeye og culotte. Ca. 149 kr.",
    ctaLabel: "Køb Malbec",
    variant: "wine",
  },
  "dh-protea-shiraz": {
    id: "dh-protea-shiraz",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.proteaShiraz
    ),
    label: "Protea Shiraz 2023",
    merchant: "DH Wines",
    description:
      "Shiraz med peber til grillet okse. Ca. 119 kr.",
    ctaLabel: "Køb Shiraz",
    variant: "wine",
  },
  "dh-paradise-chardonnay": {
    id: "dh-paradise-chardonnay",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.paradiseChardonnay
    ),
    label: "Paradise Valley Chardonnay Unwooded 2023",
    merchant: "DH Wines",
    description:
      "Ulagret chardonnay til kylling og flødesovs. Ca. 129 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "dh-reinisch-pinot": {
    id: "dh-reinisch-pinot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.reinischPinot
    ),
    label: "Johanneshof Reinisch Pinot Noir 2023",
    merchant: "DH Wines",
    description:
      "Let østrigsk pinot til grillet kylling med skind. Ca. 149 kr.",
    ctaLabel: "Køb pinot til kyllingen",
    variant: "wine",
  },
  "dh-mount-fishtail-sb": {
    id: "dh-mount-fishtail-sb",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.mountFishtailSauvignon
    ),
    label: "Mount Fishtail Sauvignon Blanc 2025",
    merchant: "DH Wines",
    description:
      "Sauvignon blanc med syre til laks. Ca. 129 kr.",
    ctaLabel: "Køb sauvignon til laksen",
    variant: "wine",
  },
  "dh-scout-riesling": {
    id: "dh-scout-riesling",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.scoutRiesling
    ),
    label: "Scout Riesling Trocken 2024",
    merchant: "DH Wines",
    description:
      "Tør Mosel-riesling til fed fisk. Ca. 129 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-trottieres-chenin": {
    id: "dh-trottieres-chenin",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.trottieresChenin
    ),
    label: "Trottières Chenin Blanc 2024",
    merchant: "DH Wines",
    description:
      "Loire-chenin med syre til laks og citron. Ca. 149 kr.",
    ctaLabel: "Køb chenin",
    variant: "wine",
  },
  "dh-salcheto-chianti": {
    id: "dh-salcheto-chianti",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.salchetoChianti
    ),
    label: "Salcheto Chianti Biskero 2024",
    merchant: "DH Wines",
    description:
      "Økologisk chianti til pizza med tomat. Ca. 129 kr.",
    ctaLabel: "Køb chianti",
    variant: "wine",
  },
  "dh-vinosia-primitivo": {
    id: "dh-vinosia-primitivo",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.vinosiaPrimitivo
    ),
    label: "Vinosia Primitivo Salento 2024",
    merchant: "DH Wines",
    description:
      "Primitivo med mørk frugt til ost og tomatsovs. Ca. 129 kr.",
    ctaLabel: "Køb primitivo",
    variant: "wine",
  },
  "dh-prato-barbera": {
    id: "dh-prato-barbera",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.pratoBarbera
    ),
    label: "Prato d'Oro Barbera d'Alba 2024",
    merchant: "DH Wines",
    description:
      "Barbera d'Alba med syre til margherita. Ca. 139 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "johnsen-ste-michelle-cab": {
    id: "johnsen-ste-michelle-cab",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.steMichelleCabernet
    ),
    label: "Ste. Michelle Cabernet Sauvignon",
    merchant: "Johnsen Wine",
    description:
      "Cabernet fra Washington til bøf — en anden shop end DH. Ca. 149 kr.",
    ctaLabel: "Køb Ste. Michelle",
    variant: "wine",
  },
  "johnsen-hors-norme-sb": {
    id: "johnsen-hors-norme-sb",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.horsNormeSauvignon
    ),
    label: "Sauvignon Blanc Hors-Norme 2024",
    merchant: "Johnsen Wine",
    description:
      "Loire-sauvignon til laks. Ca. 165 kr.",
    ctaLabel: "Køb Loire-sauvignon",
    variant: "wine",
  },
  "buus-aime-riesling": {
    id: "buus-aime-riesling",
    href: partnerAdsProductUrl(
      BUUS_VINE_BANNER_ID,
      BUUS_VINE_PRODUCTS.aimeRiesling
    ),
    label: "Aimé Stentz Riesling 2024",
    merchant: "Buus Vine",
    description:
      "Alsace-riesling til kylling, når sovsen er syrlig. Ca. 149 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "buus-spinosa-chianti": {
    id: "buus-spinosa-chianti",
    href: partnerAdsProductUrl(
      BUUS_VINE_BANNER_ID,
      BUUS_VINE_PRODUCTS.spinosaChianti
    ),
    label: "La Spinosa Chianti Colli Fiorentini 2023",
    merchant: "Buus Vine",
    description:
      "Chianti til pizza fra en anden shop. Ca. 125 kr.",
    ctaLabel: "Køb chianti",
    variant: "wine",
  },
  "winther-oriol-cava": {
    id: "winther-oriol-cava",
    href: partnerAdsProductUrl(
      WINTHER_PRODUCT_BANNER_ID,
      WINTHER_PRODUCTS.oriolRossellCava
    ),
    label: "Oriol Rossell Cava Brut 2020",
    merchant: "Winther Vin",
    description:
      "Tør cava til forret og snacks — samme trin som Vega Medien, hos Winther. Ca. 149 kr.",
    ctaLabel: "Køb cava",
    variant: "wine",
  },
  "dh-son-prim-merlot": {
    id: "dh-son-prim-merlot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.sonPrimMerlot
    ),
    label: "Son Prim Merlot 2022",
    merchant: "DH Wines",
    description:
      "Fyldig merlot fra Mallorca til svinemørbrad med bacon og stegeskorpe. Ca. 199 kr.",
    ctaLabel: "Køb merlot",
    variant: "wine",
  },
  "dh-lapierre-beaujolais": {
    id: "dh-lapierre-beaujolais",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.lapierreBeaujolais
    ),
    label: "Domaine Lapierre Les Beaujolais 2023",
    merchant: "DH Wines",
    description:
      "Gamay med rød frugt til svinemørbrad i sennep og fløde. Ca. 225 kr.",
    ctaLabel: "Køb Beaujolais",
    variant: "wine",
  },
  "dh-abbotts-languedoc": {
    id: "dh-abbotts-languedoc",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.abbottsLanguedoc
    ),
    label: "Abbotts & Delaunay Languedoc Rouge 2023",
    merchant: "DH Wines",
    description:
      "Grenache og syrah med blød frugt til svinemørbrad. Ca. 139 kr.",
    ctaLabel: "Køb Languedoc",
    variant: "wine",
  },
  "dh-reinisch-zweigelt": {
    id: "dh-reinisch-zweigelt",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.reinischZweigelt
    ),
    label: "Reinisch Zweigelt Ried Frauenfeld 2022",
    merchant: "DH Wines",
    description:
      "Økologisk zweigelt med kirsebær og syre til glaseret skinkeculotte. Ca. 229 kr.",
    ctaLabel: "Køb zweigelt",
    variant: "wine",
  },
  "dh-pacalet-fleurie": {
    id: "dh-pacalet-fleurie",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.pacaletFleurie
    ),
    label: "Christophe Pacalet Fleurie 2024",
    merchant: "DH Wines",
    description:
      "Fleurie på gamay. Syre til sød glasur på skinkeculotte. Ca. 225 kr.",
    ctaLabel: "Køb Fleurie",
    variant: "wine",
  },
  "dh-pio-cesare-dolcetto": {
    id: "dh-pio-cesare-dolcetto",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.pioCesareDolcetto
    ),
    label: "Pio Cesare Dolcetto d'Alba 2022",
    merchant: "DH Wines",
    description:
      "Dolcetto med lav tannin og rød frugt til salt skinke. Ca. 159 kr.",
    ctaLabel: "Køb dolcetto",
    variant: "wine",
  },
  "dh-echeverria-syrah": {
    id: "dh-echeverria-syrah",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.echeverriaSyrah
    ),
    label: "Viña Echeverría Syrah Gran Reserva 2018",
    merchant: "DH Wines",
    description:
      "Syrah fra Colchagua med peber til lam. Ca. 169 kr.",
    ctaLabel: "Køb syrah til lammet",
    variant: "wine",
  },
  "dh-gabriaux-medoc": {
    id: "dh-gabriaux-medoc",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.gabriauxMedoc
    ),
    label: "Château Les Gabriaux Médoc 2019",
    merchant: "DH Wines",
    description:
      "Médoc med merlot og cabernet til lammekølle. Ca. 99 kr.",
    ctaLabel: "Køb Médoc",
    variant: "wine",
  },
  "dh-borsao-berola": {
    id: "dh-borsao-berola",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.borsaoBerola
    ),
    label: "Bodegas Borsao Berola 2018",
    merchant: "DH Wines",
    description:
      "Garnacha og syrah fra Campo de Borja til braiseret lam. Ca. 149 kr.",
    ctaLabel: "Køb Berola",
    variant: "wine",
  },
  "dh-scout-zinfandel": {
    id: "dh-scout-zinfandel",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.scoutZinfandel
    ),
    label: "Scout Zinfandel Mokelumne River 2023",
    merchant: "DH Wines",
    description:
      "Zinfandel fra gamle stokke i Lodi til burger med ost. Ca. 149 kr.",
    ctaLabel: "Køb zinfandel",
    variant: "wine",
  },
  "dh-volpe-primitivo": {
    id: "dh-volpe-primitivo",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.volpePrimitivo
    ),
    label: "Masseria La Volpe Primitivo di Manduria 2022",
    merchant: "DH Wines",
    description:
      "Primitivo til burger med bacon. En anden flaske end pizzaens Vinosia. Ca. 129 kr.",
    ctaLabel: "Køb primitivo",
    variant: "wine",
  },
  "dh-nielsen-dolcetto": {
    id: "dh-nielsen-dolcetto",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.nielsenDolcetto
    ),
    label: "Cascina Nielsen Dolcetto Monferrato 2022",
    merchant: "DH Wines",
    description:
      "Dolcetto med frugt og lav tannin til ost og pickles. Ca. 219 kr.",
    ctaLabel: "Køb dolcetto",
    variant: "wine",
  },
  "dh-alma-chianti": {
    id: "dh-alma-chianti",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.almaChianti
    ),
    label: "ALMA Chianti Classico 2024",
    merchant: "DH Wines",
    description:
      "Chianti Classico med syre til bolognese. En anden flaske end pizzaens Salcheto. Ca. 150 kr.",
    ctaLabel: "Køb chianti",
    variant: "wine",
  },
  "dh-coste-montepulciano": {
    id: "dh-coste-montepulciano",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.costeMontepulciano
    ),
    label: "Coste di Moro Montepulciano d'Abruzzo 2020",
    merchant: "DH Wines",
    description:
      "Økologisk montepulciano til langtidskogt kødsovs. Ca. 149 kr.",
    ctaLabel: "Køb montepulciano",
    variant: "wine",
  },
  "dh-faliero-nebbiolo": {
    id: "dh-faliero-nebbiolo",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.falieroNebbiolo
    ),
    label: "Faliero Langhe Nebbiolo 2022",
    merchant: "DH Wines",
    description:
      "Hverdags-nebbiolo med syre til tomat og langtidsbraiseret okse. Ca. 149 kr.",
    ctaLabel: "Køb nebbiolo",
    variant: "wine",
  },
  "dh-notton-chablis": {
    id: "dh-notton-chablis",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.nottonChablis
    ),
    label: "Notton Chablis 2024",
    merchant: "DH Wines",
    description:
      "Ulagret chablis til torsk, smør og citron. Ca. 229 kr.",
    ctaLabel: "Køb chablis",
    variant: "wine",
  },
  "dh-hubert-beck-pb": {
    id: "dh-hubert-beck-pb",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.hubertBeckPinotBlanc
    ),
    label: "Hubert Beck Pinot Blanc 2023",
    merchant: "DH Wines",
    description:
      "Pinot blanc fra Alsace til torsk i sennepssovs. Ca. 125 kr.",
    ctaLabel: "Køb pinot blanc",
    variant: "wine",
  },
  "dh-geils-chardonnay": {
    id: "dh-geils-chardonnay",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.geilsChardonnay
    ),
    label: "Geils Chardonnay Trocken 2024",
    merchant: "DH Wines",
    description:
      "Tør chardonnay fra Rheinhessen til skindstegt torsk. Ca. 149 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "dh-attis-albarino": {
    id: "dh-attis-albarino",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.attisAlbarino
    ),
    label: "Attis Albariño de la Mar 2024",
    merchant: "DH Wines",
    description:
      "Albariño fra Rías Baixas til muslinger og hvidløg. Ca. 169 kr.",
    ctaLabel: "Køb albariño",
    variant: "wine",
  },
  "dh-valdecuevas-verdejo": {
    id: "dh-valdecuevas-verdejo",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.valdecuevasVerdejo
    ),
    label: "Valdecuevas Verdejo Rueda 2023",
    merchant: "DH Wines",
    description:
      "Tør verdejo med syre til muslinger. Ca. 139 kr.",
    ctaLabel: "Køb verdejo",
    variant: "wine",
  },
  "dh-anadigna-sobre-lias": {
    id: "dh-anadigna-sobre-lias",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.anadignaSobreLias
    ),
    label: "Anadigna Sobre Lías Albariño 2023",
    merchant: "DH Wines",
    description:
      "Albariño på bærme til muslinger, når I vil have mere krop. Ca. 179 kr.",
    ctaLabel: "Køb albariño på bærme",
    variant: "wine",
  },
  "johnsen-jadot-beaujolais": {
    id: "johnsen-jadot-beaujolais",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.jadotBeaujolais
    ),
    label: "Louis Jadot Beaujolais-Villages",
    merchant: "Johnsen Wine",
    description:
      "Gamay til svinemørbrad fra en anden shop end DH. Ca. 169 kr.",
    ctaLabel: "Køb Beaujolais",
    variant: "wine",
  },
  "johnsen-chablis-delaroche": {
    id: "johnsen-chablis-delaroche",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.chablisDelaroche
    ),
    label: "Chablis Anne Delaroche 2025",
    merchant: "Johnsen Wine",
    description:
      "Tør chablis til torsk. En anden flaske end Notton. Ca. 199 kr.",
    ctaLabel: "Køb chablis",
    variant: "wine",
  },
  "buus-corsini-dolcetto": {
    id: "buus-corsini-dolcetto",
    href: partnerAdsProductUrl(
      BUUS_VINE_BANNER_ID,
      BUUS_VINE_PRODUCTS.corsiniDolcetto
    ),
    label: "Ruggeri Corsini Dolcetto d'Alba 2021",
    merchant: "Buus Vine",
    description:
      "Dolcetto med lav tannin til skinkeculotte. Ca. 149 kr.",
    ctaLabel: "Køb dolcetto",
    variant: "wine",
  },
  "buus-corsini-nebbiolo": {
    id: "buus-corsini-nebbiolo",
    href: partnerAdsProductUrl(
      BUUS_VINE_BANNER_ID,
      BUUS_VINE_PRODUCTS.corsiniNebbiolo
    ),
    label: "Ruggeri Corsini Langhe Nebbiolo 2020",
    merchant: "Buus Vine",
    description:
      "Nebbiolo til bolognese fra en anden shop. Ca. 175 kr.",
    ctaLabel: "Køb nebbiolo",
    variant: "wine",
  },
  "lauridsen-muscadet": {
    id: "lauridsen-muscadet",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.muscadet
    ),
    label: "Muscadet Côtes de Grandlieu Sur Lie",
    merchant: "Lauridsen Vine",
    description:
      "Muscadet sur lie til muslinger. Ca. 157 kr.",
    ctaLabel: "Køb muscadet",
    variant: "wine",
  },
  "winther-colombe-castillon": {
    id: "winther-colombe-castillon",
    href: partnerAdsProductUrl(
      WINTHER_PRODUCT_BANNER_ID,
      WINTHER_PRODUCTS.colombeCastillon
    ),
    label: "Château de Colombe Castillon 2021",
    merchant: "Winther Vin",
    description:
      "Bordeaux fra Castillon til lam. En anden flaske end Médoc'en. Ca. 199 kr.",
    ctaLabel: "Køb Castillon",
    variant: "wine",
  },
  "winther-hillside-zinfandel": {
    id: "winther-hillside-zinfandel",
    href: partnerAdsProductUrl(
      WINTHER_PRODUCT_BANNER_ID,
      WINTHER_PRODUCTS.hillsideZinfandel
    ),
    label: "Hillside Valley Black Label Zinfandel",
    merchant: "Winther Vin",
    description:
      "Blød zinfandel til burger. En anden shop end DH. Ca. 109 kr.",
    ctaLabel: "Køb zinfandel",
    variant: "wine",
  },
  "dh-soft-south-pinot": {
    id: "dh-soft-south-pinot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.softSouthPinot
    ),
    label: "The Soft South Silky Crush Pinot Noir 2025",
    merchant: "DH Wines",
    description:
      "Let pinot til stegt flæsk og persillesovs. Syre, ikke fad. Ca. 119 kr.",
    ctaLabel: "Køb pinot til flæsket",
    variant: "wine",
  },
  "dh-geils-spatburgunder": {
    id: "dh-geils-spatburgunder",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.geilsSpatburgunder
    ),
    label: "Geils Spätburgunder 2023",
    merchant: "DH Wines",
    description:
      "Tør tysk pinot med syre til persille og kartofler. Ca. 149 kr.",
    ctaLabel: "Køb spätburgunder",
    variant: "wine",
  },
  "dh-mille-grignolino": {
    id: "dh-mille-grignolino",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.milleGrignolino
    ),
    label: "Mille Vite Grignolino 2021",
    merchant: "DH Wines",
    description:
      "Bleg piemonteser med høj syre. Skærer fløden i persillesovsen. Ca. 159 kr.",
    ctaLabel: "Køb grignolino",
    variant: "wine",
  },
  "dh-barberis-barbera": {
    id: "dh-barberis-barbera",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.barberisBarbera
    ),
    label: "Barberis Barbera d'Asti 2020",
    merchant: "DH Wines",
    description:
      "Kirsebær og syre til frikadeller og brun sovs. Ca. 149 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "dh-neil-ellis-cinsault": {
    id: "dh-neil-ellis-cinsault",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.neilEllisCinsault
    ),
    label: "Neil Ellis Cinsault Short Left 2021",
    merchant: "DH Wines",
    description:
      "Saftig cinsault med lav tannin til løg og brun sovs. Ca. 129 kr.",
    ctaLabel: "Køb cinsault",
    variant: "wine",
  },
  "dh-puppu-nerello": {
    id: "dh-puppu-nerello",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.puppuNerello
    ),
    label: "Puppu Nerello Mascalese 2024",
    merchant: "DH Wines",
    description:
      "Siciliansk nerello, let og syrlig, til frikadeller uden at fylde som en cabernet. Ca. 149 kr.",
    ctaLabel: "Køb nerello",
    variant: "wine",
  },
  "dh-beyerskloof-pinotage": {
    id: "dh-beyerskloof-pinotage",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.beyerskloofPinotage
    ),
    label: "Beyerskloof Pinotage 2024",
    merchant: "DH Wines",
    description:
      "Peber og mørk frugt til medisterens fedt og allehånde. Ca. 149 kr.",
    ctaLabel: "Køb pinotage",
    variant: "wine",
  },
  "dh-sud-negroamaro": {
    id: "dh-sud-negroamaro",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.sudNegroamaro
    ),
    label: "Negroamaro Sud 2023",
    merchant: "DH Wines",
    description:
      "Saftig negroamaro fra Salento. Krop til pølsefedt, stadig blød tannin. Ca. 149 kr.",
    ctaLabel: "Køb negroamaro",
    variant: "wine",
  },
  "dh-cellier-cdr": {
    id: "dh-cellier-cdr",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.cellierCdr),
    label: "Cellier des Princes Côtes du Rhône 2024",
    merchant: "DH Wines",
    description:
      "Côtes-du-Rhône med peber til medister. En anden flaske end Jaboulet. Ca. 129 kr.",
    ctaLabel: "Køb Côtes-du-Rhône",
    variant: "wine",
  },
  "dh-haut-blanville-pinot": {
    id: "dh-haut-blanville-pinot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.hautBlanvillePinot
    ),
    label: "Haut-Blanville Pinot Noir 2023",
    merchant: "DH Wines",
    description:
      "Pinot med kirsebær til forloren hare og flødesovs. Ca. 149 kr.",
    ctaLabel: "Køb pinot til haren",
    variant: "wine",
  },
  "dh-sugar-mill-pinot": {
    id: "dh-sugar-mill-pinot",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.sugarMillPinot
    ),
    label: "Sugar Mill Pinot Noir 2023",
    merchant: "DH Wines",
    description:
      "Californisk pinot, rød frugt og lav tannin, til bacon og fløde. Ca. 149 kr.",
    ctaLabel: "Køb Sugar Mill",
    variant: "wine",
  },
  "dh-vengore-barbera": {
    id: "dh-vengore-barbera",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.vengoreBarbera
    ),
    label: "Cascina Vengore Barbera d'Asti 2023",
    merchant: "DH Wines",
    description:
      "Barbera med syre til fars og fløde. En anden flaske end Barberis. Ca. 149 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "dh-geils-riesling": {
    id: "dh-geils-riesling",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.geilsRiesling
    ),
    label: "Geils Riesling Trocken 2025",
    merchant: "DH Wines",
    description:
      "Tør riesling til svinekoteletter med æble og løg. Ca. 149 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-doce-lunas": {
    id: "dh-doce-lunas",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.doceLunas),
    label: "12 Lunas Tinto 2020",
    merchant: "DH Wines",
    description:
      "Saftig garnacha fra Somontano. Let nok til kotelet, frugt nok til stegeskorpe. Ca. 129 kr.",
    ctaLabel: "Køb 12 Lunas",
    variant: "wine",
  },
  "dh-atalaya-laya": {
    id: "dh-atalaya-laya",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.atalayaLaya
    ),
    label: "Atalaya Laya 2023",
    merchant: "DH Wines",
    description:
      "Garnacha og monastrell, blød og saftig, til kotelet med løg. Ca. 119 kr.",
    ctaLabel: "Køb Laya",
    variant: "wine",
  },
  "buus-macon-mancey": {
    id: "buus-macon-mancey",
    href: partnerAdsProductUrl(BUUS_VINE_BANNER_ID, BUUS_VINE_PRODUCTS.maconMancey),
    label: "Mâcon-Mancey Rouge 2022",
    merchant: "Buus Vine",
    description:
      "Gamay fra Mâcon til stegt flæsk. En anden shop end DH. Ca. 149 kr.",
    ctaLabel: "Køb gamay",
    variant: "wine",
  },
  "buus-sopra-barbera": {
    id: "buus-sopra-barbera",
    href: partnerAdsProductUrl(
      BUUS_VINE_BANNER_ID,
      BUUS_VINE_PRODUCTS.sopraBarbera
    ),
    label: "Sopra Berruti Barbera d'Asti 2019",
    merchant: "Buus Vine",
    description:
      "Barbera til frikadeller fra Buus. En anden flaske end Barberis. Ca. 200 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "lauridsen-samorens": {
    id: "lauridsen-samorens",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.samorens
    ),
    label: "Ferraton Samorëns Côtes du Rhône",
    merchant: "Lauridsen Vine",
    description:
      "Côtes-du-Rhône til medister. En anden flaske end Cellier des Princes. Ca. 139 kr.",
    ctaLabel: "Køb Samorëns",
    variant: "wine",
  },
  "johnsen-esterhazy-pinot": {
    id: "johnsen-esterhazy-pinot",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.esterhazyPinot
    ),
    label: "Esterházy Pinot Noir 2023",
    merchant: "Johnsen Wine",
    description:
      "Pinot fra Burgenland til forloren hare. En anden shop end DH. Fra ca. 125 kr.",
    ctaLabel: "Køb pinot",
    variant: "wine",
  },
  "lauridsen-saint-amour": {
    id: "lauridsen-saint-amour",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.saintAmour
    ),
    label: "Saint-Amour",
    merchant: "Lauridsen Vine",
    description:
      "Gamay fra Beaujolais til svinekoteletter. Lettere end flæskestegens Rioja. Ca. 225 kr.",
    ctaLabel: "Køb Saint-Amour",
    variant: "wine",
  },
  "dh-musa-primitivo": {
    id: "dh-musa-primitivo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.musaPrimitivo),
    label: "Musa di Rocca Antica Primitivo 2025",
    merchant: "DH Wines",
    description: "Primitivo til spareribs og glaze. Blød tannin, mørk frugt. Ca. 149 kr.",
    ctaLabel: "Køb primitivo",
    variant: "wine",
  },
  "dh-juan-gil": {
    id: "dh-juan-gil",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.juanGilSilver),
    label: "Juan Gil Silver Label 2022",
    merchant: "DH Wines",
    description: "Monastrell til røgede spareribs. Peber og solbær. Ca. 149 kr.",
    ctaLabel: "Køb Juan Gil",
    variant: "wine",
  },
  "dh-zeni-ripasso": {
    id: "dh-zeni-ripasso",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.zeniRipasso),
    label: "Zeni Ripasso Valpolicella 2023",
    merchant: "DH Wines",
    description: "Ripasso med tørret kirsebær til æbleglaze. Ca. 129 kr.",
    ctaLabel: "Køb ripasso",
    variant: "wine",
  },
  "dh-talo-primitivo": {
    id: "dh-talo-primitivo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.taloPrimitivo),
    label: "Talo Primitivo di Manduria 2022",
    merchant: "DH Wines",
    description: "Saftig primitivo til pulled pork. En anden flaske end Musa. Ca. 149 kr.",
    ctaLabel: "Køb Talo",
    variant: "wine",
  },
  "dh-paralupi": {
    id: "dh-paralupi",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.paralupi),
    label: "Varvaglione Paralupi 2022",
    merchant: "DH Wines",
    description: "Appassimento til sød BBQ. Tørret frugt, blød tannin. Ca. 149 kr.",
    ctaLabel: "Køb Paralupi",
    variant: "wine",
  },
  "dh-arakoon-gutsy": {
    id: "dh-arakoon-gutsy",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.arakoonGutsy),
    label: "Arakoon Big Fat and Gutsy 2023",
    merchant: "DH Wines",
    description: "Shiraz, grenache og mourvèdre til røg og bark. Ca. 199 kr.",
    ctaLabel: "Køb Arakoon",
    variant: "wine",
  },
  "dh-metayage-pinot": {
    id: "dh-metayage-pinot",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.metayagePinot),
    label: "Abbotts Metayage Pinot Noir 2022",
    merchant: "DH Wines",
    description: "Pinot til boeuf bourguignon. Syre til lang sovs. Ca. 179 kr.",
    ctaLabel: "Køb pinot til gryden",
    variant: "wine",
  },
  "dh-pierrond-villages": {
    id: "dh-pierrond-villages",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.pierrondVillages),
    label: "Maison Pierrond Côtes du Rhône Villages 2022",
    merchant: "DH Wines",
    description: "Villages til bacon, svampe og mørk sky. Ca. 139 kr.",
    ctaLabel: "Køb Villages",
    variant: "wine",
  },
  "dh-ontanon-rioja": {
    id: "dh-ontanon-rioja",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.ontanonRioja),
    label: "Ontañón Rioja Crianza 2021",
    merchant: "DH Wines",
    description: "Rioja crianza til reduceret sovs. En anden flaske end Viña Marro. Ca. 149 kr.",
    ctaLabel: "Køb Ontañón",
    variant: "wine",
  },
  "dh-odon-crianza": {
    id: "dh-odon-crianza",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.odonCrianza),
    label: "Señorio de Odon Crianza 2020",
    merchant: "DH Wines",
    description: "Tempranillo med syre til gullasch og paprika. Ca. 129 kr.",
    ctaLabel: "Køb Odon",
    variant: "wine",
  },
  "dh-orphica-monastrell": {
    id: "dh-orphica-monastrell",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.orphicaMonastrell),
    label: "La Orphica Monastrell 2023",
    merchant: "DH Wines",
    description: "Monastrell til tyk gullasch. Mørk frugt, lav pris. Ca. 119 kr.",
    ctaLabel: "Køb monastrell",
    variant: "wine",
  },
  "dh-rosso-passo": {
    id: "dh-rosso-passo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.rossoPasso),
    label: "Rosso Passo Cantine Lenotti 2024",
    merchant: "DH Wines",
    description: "Saftig Veneto-rød til gullaschsuppe. Ca. 109 kr.",
    ctaLabel: "Køb Rosso Passo",
    variant: "wine",
  },
  "dh-luli-primitivo": {
    id: "dh-luli-primitivo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.luliPrimitivo),
    label: "Luli Primitivo 2023",
    merchant: "DH Wines",
    description: "Primitivo til chili con carne. En anden flaske end Talo og Musa. Ca. 149 kr.",
    ctaLabel: "Køb Luli",
    variant: "wine",
  },
  "dh-talo-negroamaro": {
    id: "dh-talo-negroamaro",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.taloNegroamaro),
    label: "Talo Negroamaro 2023",
    merchant: "DH Wines",
    description: "Saftig negroamaro til bønner og mild chili. Ca. 149 kr.",
    ctaLabel: "Køb negroamaro",
    variant: "wine",
  },
  "dh-immortalis-monastrell": {
    id: "dh-immortalis-monastrell",
    href: partnerAdsProductUrl(
      DH_WINES_BANNER_ID,
      DH_WINES_PRODUCTS.immortalisMonastrell
    ),
    label: "Immortalis Monastrell 2021",
    merchant: "DH Wines",
    description: "Monastrell fra gamle stokke til røget chili. Ca. 139 kr.",
    ctaLabel: "Køb Immortalis",
    variant: "wine",
  },
  "lauridsen-sartori-ripasso": {
    id: "lauridsen-sartori-ripasso",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.sartoriRipasso
    ),
    label: "Sartori Regolo Ripasso",
    merchant: "Lauridsen Vine",
    description: "Ripasso til glaze. En anden flaske end Zeni. Ca. 189 kr.",
    ctaLabel: "Køb ripasso",
    variant: "wine",
  },
  "lauridsen-immortalis-priorat": {
    id: "lauridsen-immortalis-priorat",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.immortalisPriorat
    ),
    label: "Immortalis Priorat",
    merchant: "Lauridsen Vine",
    description: "Priorat til røget pulled pork. Ca. 149 kr.",
    ctaLabel: "Køb Priorat",
    variant: "wine",
  },
  "johnsen-chapoutier-belleruche": {
    id: "johnsen-chapoutier-belleruche",
    href: partnerAdsProductUrl(
      JOHNSEN_WINE_BANNER_ID,
      JOHNSEN_WINE_PRODUCTS.chapoutierBelleruche
    ),
    label: "Chapoutier Belleruche Rouge",
    merchant: "Johnsen Wine",
    description: "Côtes-du-Rhône til bourguignon. Grenache og syrah. Ca. 169 kr.",
    ctaLabel: "Køb Belleruche",
    variant: "wine",
  },
  "lauridsen-senda": {
    id: "lauridsen-senda",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.sendaLenadores
    ),
    label: "Senda de Leñadores",
    merchant: "Lauridsen Vine",
    description: "Spansk rødvin til gullasch og paprika. Ca. 169 kr.",
    ctaLabel: "Køb Senda",
    variant: "wine",
  },
  "buus-amormio-barbera": {
    id: "buus-amormio-barbera",
    href: partnerAdsProductUrl(
      BUUS_VINE_BANNER_ID,
      BUUS_VINE_PRODUCTS.amormioBarbera
    ),
    label: "Bellicoso Amormio Barbera 2021",
    merchant: "Buus Vine",
    description: "Barbera med syre til chili og tomat. Ca. 199 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "dh-klein-constantia-sb": {
    id: "dh-klein-constantia-sb",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.kleinConstantiaSb),
    label: "Klein Constantia Sauvignon Blanc 2023",
    merchant: "DH Wines",
    description: "Sauvignon til rejer, hvidløg og chili. Ikke laksens Mount Fishtail. Ca. 139 kr.",
    ctaLabel: "Køb sauvignon",
    variant: "wine",
  },
  "dh-manz-riesling": {
    id: "dh-manz-riesling",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.manzRiesling),
    label: "Manz Mineralgestein Riesling 2024",
    merchant: "DH Wines",
    description: "Tør riesling til rejer med dild. Ca. 149 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-pesau-gruner": {
    id: "dh-pesau-gruner",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.pesauGruner),
    label: "Pesau Grüner Veltliner 2024",
    merchant: "DH Wines",
    description: "Grüner med peber til rejer og pesto. Ca. 129 kr.",
    ctaLabel: "Køb grüner",
    variant: "wine",
  },
  "dh-patrice-chablis": {
    id: "dh-patrice-chablis",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.patriceChablis),
    label: "Christophe Patrice Chablis 2025",
    merchant: "DH Wines",
    description: "Chablis uden fad til grillet hummer. Ca. 199 kr.",
    ctaLabel: "Køb chablis",
    variant: "wine",
  },
  "dh-latour-macon": {
    id: "dh-latour-macon",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.latourMacon),
    label: "Louis Latour Mâcon-Lugny 2024",
    merchant: "DH Wines",
    description: "Rund chardonnay til hummer i smør. Ca. 199 kr.",
    ctaLabel: "Køb Mâcon",
    variant: "wine",
  },
  "dh-geils-grauburgunder": {
    id: "dh-geils-grauburgunder",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.geilsGrauburgunder),
    label: "Geils Grauburgunder 2025",
    merchant: "DH Wines",
    description: "Grauburgunder til jomfruhummer. Pære og syre. Ca. 149 kr.",
    ctaLabel: "Køb grauburgunder",
    variant: "wine",
  },
  "dh-fontenille-blanc": {
    id: "dh-fontenille-blanc",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.fontenilleBlanc),
    label: "Château de Fontenille Entre-deux-Mers 2023",
    merchant: "DH Wines",
    description: "Tør hvid bordeaux til rødspætte, smør og citron. Ca. 139 kr.",
    ctaLabel: "Køb Entre-deux-Mers",
    variant: "wine",
  },
  "dh-jaboulet-blanc": {
    id: "dh-jaboulet-blanc",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.jabouletBlanc),
    label: "Jaboulet Parallèle 45 Blanc 2024",
    merchant: "DH Wines",
    description: "Hvid Côtes-du-Rhône til grillet rødspætte. Ca. 139 kr.",
    ctaLabel: "Køb hvid Rhône",
    variant: "wine",
  },
  "dh-kuentz-pinot-blanc": {
    id: "dh-kuentz-pinot-blanc",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.kuentzPinotBlanc),
    label: "Kuentz-Bas Pinot Blanc 2020",
    merchant: "DH Wines",
    description: "Pinot blanc til rødspætte i persillesovs. Ca. 179 kr.",
    ctaLabel: "Køb pinot blanc",
    variant: "wine",
  },
  "dh-schaefer-riesling": {
    id: "dh-schaefer-riesling",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.schaeferRiesling),
    label: "Karl Schaefer Riesling Trocken 2024",
    merchant: "DH Wines",
    description: "Tør riesling til sild og eddike. Ca. 149 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-txakoli": {
    id: "dh-txakoli",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.txakoli),
    label: "Uno Bat Gara Txakolina 2021",
    merchant: "DH Wines",
    description: "Txakoli med syre til fed sild. Ca. 199 kr.",
    ctaLabel: "Køb txakoli",
    variant: "wine",
  },
  "dh-saint-bris": {
    id: "dh-saint-bris",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.saintBris),
    label: "Saint-Bris Sauvignon Blanc 2022",
    merchant: "DH Wines",
    description: "Sauvignon fra Bourgogne til sild, dild og sennep. Ca. 159 kr.",
    ctaLabel: "Køb Saint-Bris",
    variant: "wine",
  },
  "dh-finlayson-pinot": {
    id: "dh-finlayson-pinot",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.finlaysonPinot),
    label: "David Finlayson Pinot Noir 2024",
    merchant: "DH Wines",
    description: "Pinot til lynstegt tun. Syre, ikke cabernet. Ca. 169 kr.",
    ctaLabel: "Køb pinot til tun",
    variant: "wine",
  },
  "dh-echeverria-pinot": {
    id: "dh-echeverria-pinot",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.echeverriaPinot),
    label: "Echeverria Pinot Noir Gran Reserva 2020",
    merchant: "DH Wines",
    description: "Kølig pinot fra Casablanca til grillet tun. Ca. 169 kr.",
    ctaLabel: "Køb Echeverria",
    variant: "wine",
  },
  "dh-recas-pinot": {
    id: "dh-recas-pinot",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.recasPinot),
    label: "Solevari Reserve Pinot Noir 2023",
    merchant: "DH Wines",
    description: "Pinot til tun og makrel, når de to første er for mange penge. Ca. 149 kr.",
    ctaLabel: "Køb Solevari",
    variant: "wine",
  },
  "lauridsen-wild-pig-sb": {
    id: "lauridsen-wild-pig-sb",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.wildPigSb),
    label: "Wild Pig Sauvignon Blanc",
    merchant: "Lauridsen Vine",
    description: "Sauvignon til rejer. En anden flaske end Klein Constantia. Ca. 118 kr.",
    ctaLabel: "Køb sauvignon",
    variant: "wine",
  },
  "lauridsen-macon-villages": {
    id: "lauridsen-macon-villages",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.maconVillages),
    label: "Mâcon-Villages",
    merchant: "Lauridsen Vine",
    description: "Chardonnay til hummer og smør. Ikke Louis Latour. Ca. 186 kr.",
    ctaLabel: "Køb Mâcon",
    variant: "wine",
  },
  "lauridsen-giennois": {
    id: "lauridsen-giennois",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.giennois),
    label: "Coteaux du Giennois Blanc",
    merchant: "Lauridsen Vine",
    description: "Loire-sauvignon til rødspætte og citron. Ca. 167 kr.",
    ctaLabel: "Køb Giennois",
    variant: "wine",
  },
  "lauridsen-wild-pig-chardonnay": {
    id: "lauridsen-wild-pig-chardonnay",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.wildPigChardonnay
    ),
    label: "Wild Pig Chardonnay",
    merchant: "Lauridsen Vine",
    description: "Ulagret chardonnay til sild, så fadet ikke slås med eddike. Ca. 118 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "lauridsen-oh01-pinot": {
    id: "lauridsen-oh01-pinot",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.oh01Pinot),
    label: "OH01 Pinot Noir",
    merchant: "Lauridsen Vine",
    description: "Let pinot til tun og makrel. Ca. 80 kr.",
    ctaLabel: "Køb pinot",
    variant: "wine",
  },
  "dh-beck-gewurz": {
    id: "dh-beck-gewurz",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.beckGewurz),
    label: "Hubert Beck Gewurztraminer 2023",
    merchant: "DH Wines",
    description: "Gewürz til karry og kokos. Ikke en tannin-rød. Ca. 149 kr.",
    ctaLabel: "Køb gewürz",
    variant: "wine",
  },
  "dh-simonsig-gewurz": {
    id: "dh-simonsig-gewurz",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.simonsigGewurz),
    label: "Simonsig Gewurztraminer 2025",
    merchant: "DH Wines",
    description: "Gewürz med frugt til butter chicken. Ca. 149 kr.",
    ctaLabel: "Køb gewürz",
    variant: "wine",
  },
  "dh-kendall-riesling": {
    id: "dh-kendall-riesling",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.kendallRiesling),
    label: "Kendall-Jackson Riesling 2022",
    merchant: "DH Wines",
    description: "Riesling med frugt og syre til grøn karry. Ca. 199 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-sofia-giro": {
    id: "dh-sofia-giro",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.sofiaGiro),
    label: "Sofía Cañizares Tinto Giró 2025",
    merchant: "DH Wines",
    description: "Saftig rød til tacos, lime og salsa. Ikke bøffens reserva. Ca. 149 kr.",
    ctaLabel: "Køb giró",
    variant: "wine",
  },
  "dh-trenza-monastrell": {
    id: "dh-trenza-monastrell",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.trenzaMonastrell),
    label: "Trenza La Nymphina Monastrell 2020",
    merchant: "DH Wines",
    description: "Monastrell til al pastor og sød glaze. Ca. 109 kr.",
    ctaLabel: "Køb monastrell",
    variant: "wine",
  },
  "dh-secateurs": {
    id: "dh-secateurs",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.secateurs),
    label: "Badenhorst Secateurs Red Blend 2018",
    merchant: "DH Wines",
    description: "Peber og saft til carne asada. Ca. 139 kr.",
    ctaLabel: "Køb Secateurs",
    variant: "wine",
  },
  "dh-kaltern-sb": {
    id: "dh-kaltern-sb",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.kalternSb),
    label: "Kaltern Sauvignon Blanc 2025",
    merchant: "DH Wines",
    description: "Tør sauvignon til sushi, ris og eddike. Ca. 179 kr.",
    ctaLabel: "Køb sauvignon",
    variant: "wine",
  },
  "dh-kaltern-riesling": {
    id: "dh-kaltern-riesling",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.kalternRiesling),
    label: "Kaltern Riesling 2025",
    merchant: "DH Wines",
    description: "Tør riesling til sushi med wasabi og ingefær. Ca. 199 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-latour-aligote": {
    id: "dh-latour-aligote",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.latourAligote),
    label: "Louis Latour Bourgogne Aligoté 2025",
    merchant: "DH Wines",
    description: "Aligoté uden fad til eddiken i sushiris. Ca. 179 kr.",
    ctaLabel: "Køb aligoté",
    variant: "wine",
  },
  "dh-soave": {
    id: "dh-soave",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.soave),
    label: "iLatium Morini Le Calle Soave 2023",
    merchant: "DH Wines",
    description: "Soave til risotto, smør og parmesan. Ca. 149 kr.",
    ctaLabel: "Køb soave",
    variant: "wine",
  },
  "dh-nobu-pecorino": {
    id: "dh-nobu-pecorino",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.nobuPecorino),
    label: "Nobu 1830 Pecorino 2024",
    merchant: "DH Wines",
    description: "Pecorino til en salt, tyk risotto. Ca. 149 kr.",
    ctaLabel: "Køb pecorino",
    variant: "wine",
  },
  "dh-passi-reali": {
    id: "dh-passi-reali",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.passiReali),
    label: "Passione Natura Passi Reali 2024",
    merchant: "DH Wines",
    description: "Let rød kun til svampe-risotto. Ca. 149 kr.",
    ctaLabel: "Køb rosso",
    variant: "wine",
  },
  "dh-beck-pinot-gris": {
    id: "dh-beck-pinot-gris",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.beckPinotGris),
    label: "Hubert Beck Pinot Gris 2024",
    merchant: "DH Wines",
    description: "Pinot gris med krop til carbonara, æg og peber. Ca. 169 kr.",
    ctaLabel: "Køb pinot gris",
    variant: "wine",
  },
  "dh-mille-chardonnay": {
    id: "dh-mille-chardonnay",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.milleChardonnay),
    label: "Mille Vite Chardonnay 2023",
    merchant: "DH Wines",
    description: "Rund chardonnay til bacon og æg. Ikke pastas chianti. Ca. 199 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "dh-nielsen-bianco": {
    id: "dh-nielsen-bianco",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.nielsenBianco),
    label: "Cascina Nielsen La Cognata 2024",
    merchant: "DH Wines",
    description: "Lettere piemontesisk hvid til carbonara. Ca. 150 kr.",
    ctaLabel: "Køb bianco",
    variant: "wine",
  },
  "johnsen-k-white": {
    id: "johnsen-k-white",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.kWhite),
    label: "K White 2025 Kellerei Kaltern",
    merchant: "Johnsen Wine",
    description: "Tør hvid cuvée til sushi. Ikke de to DH-flasker fra Kaltern. Ca. 139 kr.",
    ctaLabel: "Køb K White",
    variant: "wine",
  },
  "lauridsen-bourgogne-chardonnay": {
    id: "lauridsen-bourgogne-chardonnay",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.bourgogneChardonnay
    ),
    label: "Bourgogne Chardonnay",
    merchant: "Lauridsen Vine",
    description: "Tør chardonnay til mild butter chicken, når gewürz er for meget. Ca. 186 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "lauridsen-bardolino-rose": {
    id: "lauridsen-bardolino-rose",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.bardolinoRose
    ),
    label: "Bardolino Chiaretto",
    merchant: "Lauridsen Vine",
    description: "Rosé med syre til tacos og lime. Ca. 99 kr.",
    ctaLabel: "Køb rosé",
    variant: "wine",
  },
  "lauridsen-filebasse": {
    id: "lauridsen-filebasse",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.filebasse),
    label: "Filebasse Chardonnay",
    merchant: "Lauridsen Vine",
    description: "Rund hvid til risotto, smør og parmesan. Ca. 188 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "lauridsen-american-wings": {
    id: "lauridsen-american-wings",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.americanWings
    ),
    label: "American Wings Chardonnay 2023",
    merchant: "Lauridsen Vine",
    description: "Tør chardonnay til carbonara. En anden flaske end Mille Vite. Ca. 89 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "dh-celtis": {
    id: "dh-celtis",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.celtis),
    label: "Domaine des Celtis Syrah Grenache 2022",
    merchant: "DH Wines",
    description: "Syrah og grenache til gåsefedt. Ikke andens pinot. Ca. 169 kr.",
    ctaLabel: "Køb Celtis",
    variant: "wine",
  },
  "dh-vacqueyras": {
    id: "dh-vacqueyras",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.vacqueyras),
    label: "Vacqueyras Maison Pierrond 2022",
    merchant: "DH Wines",
    description: "Grenache med krop til julegås. Ca. 199 kr.",
    ctaLabel: "Køb Vacqueyras",
    variant: "wine",
  },
  "dh-plan-de-dieu": {
    id: "dh-plan-de-dieu",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.planDeDieu),
    label: "Côtes-du-Rhône-Villages Plan de Dieu 2021",
    merchant: "DH Wines",
    description: "Villages til gås, når de to første er for mange penge. Ca. 139 kr.",
    ctaLabel: "Køb Plan de Dieu",
    variant: "wine",
  },
  "dh-van-volxem": {
    id: "dh-van-volxem",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.vanVolxem),
    label: "Van Volxem Riesling Trocken 2022",
    merchant: "DH Wines",
    description: "Tør riesling til kalkun og sød sovs. Ca. 149 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "dh-lenotti-pinot-grigio": {
    id: "dh-lenotti-pinot-grigio",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.lenottiPinotGrigio),
    label: "Lenotti Pinot Grigio 2024",
    merchant: "DH Wines",
    description: "Let hvid til kalkunbryst uden sød sovs. Ca. 129 kr.",
    ctaLabel: "Køb pinot grigio",
    variant: "wine",
  },
  "dh-barberis-superiore": {
    id: "dh-barberis-superiore",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.barberisSuperiore),
    label: "Barberis Barbera Superiore 2019",
    merchant: "DH Wines",
    description: "Barbera med syre til kalkun, når I vil have rødvin. Ca. 179 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "dh-finlayson-cab": {
    id: "dh-finlayson-cab",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.finlaysonCab),
    label: "David Finlayson Cabernet Sauvignon 2022",
    merchant: "DH Wines",
    description: "Peber og solbær til rådyr. Ikke lammesidens flasker. Ca. 149 kr.",
    ctaLabel: "Køb cabernet",
    variant: "wine",
  },
  "dh-kadette": {
    id: "dh-kadette",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.kadette),
    label: "Kanonkop Kadette Cape Blend 2023",
    merchant: "DH Wines",
    description: "Cape blend til hjort og enebær. Ca. 169 kr.",
    ctaLabel: "Køb Kadette",
    variant: "wine",
  },
  "dh-gayere": {
    id: "dh-gayere",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.gayere),
    label: "Domaine de la Gayère Rasteau 2018",
    merchant: "DH Wines",
    description: "Grenache med peber til vildtgryde. Ca. 169 kr.",
    ctaLabel: "Køb Rasteau",
    variant: "wine",
  },
  "dh-misty-cove": {
    id: "dh-misty-cove",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.mistyCove),
    label: "Misty Cove Pinot Noir 2020",
    merchant: "DH Wines",
    description: "Pinot til kalveculotte. Ikke bøffens cabernet. Ca. 199 kr.",
    ctaLabel: "Køb pinot",
    variant: "wine",
  },
  "dh-ressia-barbera": {
    id: "dh-ressia-barbera",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.ressiaBarbera),
    label: "RESSIA Barbera d'Alba 2022",
    merchant: "DH Wines",
    description: "Barbera til schnitzel og citron. Ca. 179 kr.",
    ctaLabel: "Køb barbera",
    variant: "wine",
  },
  "dh-vengore-nebbiolo": {
    id: "dh-vengore-nebbiolo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.vengoreNebbiolo),
    label: "Cascina Vengore Nebbiolo 2023",
    merchant: "DH Wines",
    description: "Nebbiolo til braiseret kalv, ikke til den tynde schnitzel. Ca. 179 kr.",
    ctaLabel: "Køb nebbiolo",
    variant: "wine",
  },
  "dh-rapaura-pinot": {
    id: "dh-rapaura-pinot",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.rapauraPinot),
    label: "Rapaura Springs Pinot Noir 2020",
    merchant: "DH Wines",
    description: "Pinot til kold, rosa roastbeef. Ca. 199 kr.",
    ctaLabel: "Køb pinot",
    variant: "wine",
  },
  "dh-coussan": {
    id: "dh-coussan",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.coussan),
    label: "Coussan Le Jardin Rouge 2020",
    merchant: "DH Wines",
    description: "Blød sydfransk rød til roastbeef-madder. Ca. 149 kr.",
    ctaLabel: "Køb Coussan",
    variant: "wine",
  },
  "dh-cetto-nebbiolo": {
    id: "dh-cetto-nebbiolo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.cettoNebbiolo),
    label: "L.A. Cetto Nebbiolo 2019",
    merchant: "DH Wines",
    description: "Nebbiolo med greb til peberrod. Ikke bøffens reserva. Ca. 189 kr.",
    ctaLabel: "Køb nebbiolo",
    variant: "wine",
  },
  "johnsen-guigal-cdr": {
    id: "johnsen-guigal-cdr",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.guigalCdr),
    label: "Guigal Côtes-du-Rhône Rouge 2022",
    merchant: "Johnsen Wine",
    description: "Syrah i bunden til gås. En anden flaske end Celtis. Ca. 140 kr.",
    ctaLabel: "Køb Guigal",
    variant: "wine",
  },
  "johnsen-dr-loosen": {
    id: "johnsen-dr-loosen",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.drLoosen),
    label: "Dr. Loosen Riesling 2024",
    merchant: "Johnsen Wine",
    description: "Tør riesling til kalkun og sød sovs. Ikke Van Volxem. Ca. 140 kr.",
    ctaLabel: "Køb riesling",
    variant: "wine",
  },
  "johnsen-deloach-pinot": {
    id: "johnsen-deloach-pinot",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.deloachPinot),
    label: "DeLoach Pinot Noir 2024",
    merchant: "Johnsen Wine",
    description: "Pinot til kold roastbeef. En anden flaske end Rapaura. Ca. 199 kr.",
    ctaLabel: "Køb pinot",
    variant: "wine",
  },
  "lauridsen-moulin-a-vent": {
    id: "lauridsen-moulin-a-vent",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.moulinAVent),
    label: "Moulin-à-Vent",
    merchant: "Lauridsen Vine",
    description: "Gamay med krop til rosa rådyr, hvis peber-rødvinen er for mørk. Ca. 225 kr.",
    ctaLabel: "Køb Moulin-à-Vent",
    variant: "wine",
  },
  "lauridsen-morgon": {
    id: "lauridsen-morgon",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.morgon),
    label: "Morgon Côte du Py",
    merchant: "Lauridsen Vine",
    description: "Gamay til schnitzel. Lettere end nebbioloen. Ca. 225 kr.",
    ctaLabel: "Køb Morgon",
    variant: "wine",
  },
  "dh-salceda": {
    id: "dh-salceda",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.salceda),
    label: "Viña Salceda Crianza 2021",
    merchant: "DH Wines",
    description: "Rioja til fast ost. Ikke en sød dessertvin. Ca. 129 kr.",
    ctaLabel: "Køb rioja",
    variant: "wine",
  },
  "dh-funkstille": {
    id: "dh-funkstille",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.funkstille),
    label: "Funkstille Grüner Veltliner 2025",
    merchant: "DH Wines",
    description: "Grüner til gedeost. Peber og syre. Ca. 129 kr.",
    ctaLabel: "Køb grüner",
    variant: "wine",
  },
  "dh-jurtschitsch": {
    id: "dh-jurtschitsch",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.jurtschitsch),
    label: "Jurtschitsch Grüner Veltliner",
    merchant: "DH Wines",
    description: "Grüner med mere krop til et langt ostebord. Ca. 159 kr.",
    ctaLabel: "Køb grüner",
    variant: "wine",
  },
  "dh-muga-blanco": {
    id: "dh-muga-blanco",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.mugaBlanco),
    label: "Muga Blanco Rioja 2024",
    merchant: "DH Wines",
    description: "Hvid rioja, der dækker et tapasbord. Ca. 149 kr.",
    ctaLabel: "Køb Muga Blanco",
    variant: "wine",
  },
  "dh-barbuntin": {
    id: "dh-barbuntin",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.barbuntin),
    label: "Barbuntin Albariño 2023",
    merchant: "DH Wines",
    description: "Albariño til tapas med skaldyr og citron. Ca. 169 kr.",
    ctaLabel: "Køb albariño",
    variant: "wine",
  },
  "dh-el-abuelo": {
    id: "dh-el-abuelo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.elAbuelo),
    label: "El Abuelo Reserva 2021",
    merchant: "DH Wines",
    description: "Spansk rød til chorizo, når de hvide bliver tynde. Ca. 149 kr.",
    ctaLabel: "Køb El Abuelo",
    variant: "wine",
  },
  "dh-neil-ellis-wc": {
    id: "dh-neil-ellis-wc",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.neilEllisWestCoast),
    label: "Neil Ellis West Coast Sauvignon Blanc 2025",
    merchant: "DH Wines",
    description: "Sauvignon til grønne asparges. Ikke en fad-chardonnay. Ca. 139 kr.",
    ctaLabel: "Køb sauvignon",
    variant: "wine",
  },
  "dh-moonboy": {
    id: "dh-moonboy",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.moonboy),
    label: "Moonboy Chardonnay 2022",
    merchant: "DH Wines",
    description: "Chardonnay til asparges med smør. Sæt den fra, hvis den smager af vanilje. Ca. 139 kr.",
    ctaLabel: "Køb chardonnay",
    variant: "wine",
  },
  "dh-arneis": {
    id: "dh-arneis",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.arneis),
    label: "Cascina Vengore Arneis 2023",
    merchant: "DH Wines",
    description: "Arneis til hvide asparges. Ca. 149 kr.",
    ctaLabel: "Køb arneis",
    variant: "wine",
  },
  "dh-scout-nebbiolo": {
    id: "dh-scout-nebbiolo",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.scoutNebbiolo),
    label: "Scout Langhe Nebbiolo 2024",
    merchant: "DH Wines",
    description: "Nebbiolo til brunede svampe. Ikke pastas flaske. Ca. 169 kr.",
    ctaLabel: "Køb nebbiolo",
    variant: "wine",
  },
  "dh-rieger-bdn": {
    id: "dh-rieger-bdn",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.riegerBdn),
    label: "Rieger Pinot Noir Blanc de Noirs",
    merchant: "DH Wines",
    description: "Pinot uden tannin til svampesuppe og fløde. Ca. 149 kr.",
    ctaLabel: "Køb blanc de noirs",
    variant: "wine",
  },
  "dh-vriesenhof": {
    id: "dh-vriesenhof",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.vriesenhof),
    label: "Vriesenhof Pinotage 2017",
    merchant: "DH Wines",
    description: "Pinotage til grillet portobello. Ca. 199 kr.",
    ctaLabel: "Køb pinotage",
    variant: "wine",
  },
  "dh-fudre": {
    id: "dh-fudre",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.fudreAlbarino),
    label: "Anadigna Fudre Albariño 2023",
    merchant: "DH Wines",
    description: "Albariño til paella med safran og skaldyr. Ikke muslingernes flaske. Ca. 179 kr.",
    ctaLabel: "Køb albariño",
    variant: "wine",
  },
  "dh-duas-quintas": {
    id: "dh-duas-quintas",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.duasQuintas),
    label: "Duas Quintas White 2023",
    merchant: "DH Wines",
    description: "Hvid Douro til paella med kylling og chorizo. Ca. 169 kr.",
    ctaLabel: "Køb Douro",
    variant: "wine",
  },
  "dh-cellier-blanc": {
    id: "dh-cellier-blanc",
    href: partnerAdsProductUrl(DH_WINES_BANNER_ID, DH_WINES_PRODUCTS.cellierBlanc),
    label: "Cellier des Princes Blanc 2025",
    merchant: "DH Wines",
    description: "Hvid Côtes-du-Rhône til en paella, der mest er ris. Ca. 129 kr.",
    ctaLabel: "Køb hvid Rhône",
    variant: "wine",
  },
  "johnsen-ondarre": {
    id: "johnsen-ondarre",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.ondarre),
    label: "Ondarre Rioja Gran Reserva 2019",
    merchant: "Johnsen Wine",
    description: "Rioja med mere fad til en fast ost, der har ligget. Ca. 200 kr.",
    ctaLabel: "Køb rioja",
    variant: "wine",
  },
  "johnsen-cinco-islas": {
    id: "johnsen-cinco-islas",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.cincoIslas),
    label: "Cinco Islas Albariño 2024",
    merchant: "Johnsen Wine",
    description: "Albariño til tapas med skaldyr. Ikke Barbuntin. Ca. 175 kr.",
    ctaLabel: "Køb albariño",
    variant: "wine",
  },
  "johnsen-delaunay-pinot": {
    id: "johnsen-delaunay-pinot",
    href: partnerAdsProductUrl(JOHNSEN_WINE_BANNER_ID, JOHNSEN_WINE_PRODUCTS.delaunayPinot),
    label: "Edouard Delaunay Pinot Noir 2022",
    merchant: "Johnsen Wine",
    description: "Pinot til svampe, når nebbioloen er for stram. Ca. 245 kr.",
    ctaLabel: "Køb pinot",
    variant: "wine",
  },
  "lauridsen-camparnaud": {
    id: "lauridsen-camparnaud",
    href: partnerAdsProductUrl(LAURIDSEN_VINE_BANNER_ID, LAURIDSEN_VINE_PRODUCTS.camparnaud),
    label: "Camparnaud Prestige Rosé 2022",
    merchant: "Lauridsen Vine",
    description: "Tør rosé til grønne asparges. Ikke en fad-chardonnay. Ca. 175 kr.",
    ctaLabel: "Køb rosé",
    variant: "wine",
  },
  "lauridsen-immortalis-albarino": {
    id: "lauridsen-immortalis-albarino",
    href: partnerAdsProductUrl(
      LAURIDSEN_VINE_BANNER_ID,
      LAURIDSEN_VINE_PRODUCTS.immortalisAlbarino
    ),
    label: "Immortalis Albariño 2021",
    merchant: "Lauridsen Vine",
    description: "Albariño til paella. En anden flaske end Fudre. Ca. 199 kr.",
    ctaLabel: "Køb albariño",
    variant: "wine",
  },
  sablen: {
    id: "sablen",
    href: partnerAdsProductUrl(SABLEN_BANNER_ID, SABLEN_PRODUCTS.shop),
    label: "Sablen.dk",
    merchant: "Sablen.dk",
    description:
      "Personligt graverede champagnesabler — sabrage til midnatsskålen i stedet for en kedelig prop.",
    ctaLabel: "Se champagnesabler",
    variant: "grej",
  },
  "sablen-champagnesabler": {
    id: "sablen-champagnesabler",
    href: partnerAdsProductUrl(
      SABLEN_BANNER_ID,
      SABLEN_PRODUCTS.champagnesabler
    ),
    label: "Champagnesabler med gravering",
    merchant: "Sablen.dk",
    description:
      "Fox, Laguiole og Splendore — vælg sabel, få den graveret, og åbn boblerne med stil nytårsaften.",
    ctaLabel: "Bestil sabel",
    variant: "grej",
  },
  "beer-me": {
    id: "beer-me",
    href: partnerAdsProductUrl(BEER_ME_BANNER_ID, BEER_ME_PRODUCTS.shop),
    label: "Beer Me",
    merchant: "Beer Me",
    description:
      "Opskriften bruger øl — find porter, pilsner og specialøl hos Beer Me.",
    ctaLabel: "Find øl til retten",
    variant: "beer",
  },
  "beer-me-moerk": {
    id: "beer-me-moerk",
    href: partnerAdsProductUrl(
      BEER_ME_BANNER_ID,
      BEER_ME_PRODUCTS.estoniPorter
    ),
    label: "Estoni Porter",
    merchant: "Beer Me",
    description:
      "Baltic porter til gryden, når opskriften siger mørkt øl, porter eller stout. Ca. 45 kr.",
    ctaLabel: "Køb portern",
    variant: "beer",
  },
  "beer-me-lys": {
    id: "beer-me-lys",
    href: partnerAdsProductUrl(BEER_ME_BANNER_ID, BEER_ME_PRODUCTS.tenPils),
    label: "Ten Pils",
    merchant: "Beer Me",
    description:
      "Tjekkisk pilsner til lyst øl, pilsner og dåseøl i opskriften. Ca. 40 kr.",
    ctaLabel: "Køb pilsneren",
    variant: "beer",
  },
  "okologisk-supermarked": {
    id: "okologisk-supermarked",
    href: partnerAdsProductUrl(
      OKO_SUPERMARKED_BANNER_ID,
      OKO_PRODUCTS.madOgDrikke
    ),
    label: "Økologisk-Supermarked",
    merchant: "Økologisk-Supermarked",
    description:
      "Mangler du økologisk mel, olie eller krydderier? Find basisvarerne hos Økologisk-Supermarked.",
    ctaLabel: "Find ingredienserne",
    variant: "grocery",
  },
  "oko-hvedemel": {
    id: "oko-hvedemel",
    href: partnerAdsProductUrl(
      OKO_SUPERMARKED_BANNER_ID,
      OKO_PRODUCTS.fintHvedemel
    ),
    label: "Økologisk hvedemel",
    merchant: "Økologisk-Supermarked",
    description: "Fint økologisk hvedemel til brød, focaccia og dej.",
    ctaLabel: "Køb melet",
    variant: "grocery",
  },
  "oko-olivenolie": {
    id: "oko-olivenolie",
    href: partnerAdsProductUrl(
      OKO_SUPERMARKED_BANNER_ID,
      OKO_PRODUCTS.olivenolie
    ),
    label: "Økologisk olivenolie",
    merchant: "Økologisk-Supermarked",
    description: "Ekstra jomfru olivenolie — til stegning, dressing og dej.",
    ctaLabel: "Køb olien",
    variant: "grocery",
  },
  "oko-plantforce": {
    id: "oko-plantforce",
    href: partnerAdsProductUrl(
      OKO_SUPERMARKED_BANNER_ID,
      OKO_PRODUCTS.plantforceSynergyVanilje
    ),
    label: "Plantforce Synergy vanilje",
    merchant: "Økologisk-Supermarked",
    description:
      "Planteprotein til proats, budding og brød — uden mælk, med god smag.",
    ctaLabel: "Køb proteinpulver",
    variant: "grocery",
  },
  "oko-hamp-protein": {
    id: "oko-hamp-protein",
    href: partnerAdsProductUrl(
      OKO_SUPERMARKED_BANNER_ID,
      OKO_PRODUCTS.hampProtein
    ),
    label: "Hamp protein pulver",
    merchant: "Økologisk-Supermarked",
    description: "Hampprotein til smoothies, grød og bagning.",
    ctaLabel: "Køb hampprotein",
    variant: "grocery",
  },
  "med24-whey": {
    id: "med24-whey",
    href: partnerAdsProductUrl(
      MED24_BANNER_ID,
      MED24_PRODUCTS.bodylabWheyVanilla
    ),
    label: "Bodylab Whey 100 vanilje",
    merchant: "Med24",
    description:
      "Klassisk whey til proats, baked oats og proteinbudding — rør i uden for blusset.",
    ctaLabel: "Køb proteinpulver",
    variant: "grocery",
  },
  "ms-whey-vanilla": {
    id: "ms-whey-vanilla",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.nutrendWheyCoreVanilla
    ),
    label: "Nutrend Whey Core vanilje 900g",
    merchant: "Muscle Supplements",
    description:
      "Vanilje-whey til proats, pandekager og baked oats — rør i uden for blusset.",
    ctaLabel: "Køb whey",
    variant: "grocery",
  },
  "ms-whey-neutral": {
    id: "ms-whey-neutral",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.nutrendWheyCoreUnflavoured
    ),
    label: "Nutrend Whey Core usmagssat 900g",
    merchant: "Muscle Supplements",
    description:
      "Smagsneutralt whey til madlavning og bagning — uden dessert-aroma i saltet bagværk.",
    ctaLabel: "Køb neutral whey",
    variant: "grocery",
  },
  "ms-casein": {
    id: "ms-casein",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.appliedCaseinVanilla
    ),
    label: "Applied Nutrition 100% Casein vanilje 900g",
    merchant: "Muscle Supplements",
    description:
      "Kasein binder væske og giver blødere krumme end whey — muffins, kage og cheesecake-agtigt.",
    ctaLabel: "Køb kasein",
    variant: "grocery",
  },
  "ms-kollagen": {
    id: "ms-kollagen",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.appliedCollagenUnflavoured
    ),
    label: "Applied Nutrition Collagen Peptides usmagssat 300g",
    merchant: "Muscle Supplements",
    description:
      "Usødet kollagen til iskaffe og latte — opløses oftere uden klumper end whey i varme.",
    ctaLabel: "Køb kollagen",
    variant: "grocery",
  },
  "ms-plant-vanilla": {
    id: "ms-plant-vanilla",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.allnutritionVeganVanilla
    ),
    label: "Allnutrition Vegansk Protein vanilje 500g",
    merchant: "Muscle Supplements",
    description:
      "Planteprotein til grød, budding og brød — kompenser med ekstra fedt og væske i bagværk.",
    ctaLabel: "Køb planteprotein",
    variant: "grocery",
  },
  /** @deprecated Prefer ms-casein — beholdt for gamle MDX-links */
  "med24-casein": {
    id: "med24-casein",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.appliedCaseinVanilla
    ),
    label: "Applied Nutrition 100% Casein vanilje 900g",
    merchant: "Muscle Supplements",
    description:
      "Kasein binder væske og giver blødere krumme end whey — muffins, kage og cheesecake-agtigt.",
    ctaLabel: "Køb kasein",
    variant: "grocery",
  },
  /** @deprecated Prefer ms-kollagen — beholdt for gamle MDX-links */
  "helsebixen-kollagen": {
    id: "helsebixen-kollagen",
    href: partnerAdsProductUrl(
      MUSCLE_SUPPLEMENTS_BANNER_ID,
      MUSCLE_SUPPLEMENTS_PRODUCTS.appliedCollagenUnflavoured
    ),
    label: "Applied Nutrition Collagen Peptides usmagssat 300g",
    merchant: "Muscle Supplements",
    description:
      "Usødet kollagen til iskaffe og latte — opløses oftere uden klumper end whey i varme.",
    ctaLabel: "Køb kollagen",
    variant: "grocery",
  },
  "oko-bage-alternativer": {
    id: "oko-bage-alternativer",
    href: partnerAdsProductUrl(
      OKO_SUPERMARKED_BANNER_ID,
      OKO_PRODUCTS.mandelmelCategory
    ),
    label: "Mel & bagemix til funktionel bagning",
    merchant: "Økologisk-Supermarked",
    description:
      "Mandelmel, fibre og sødemidler — hvad erstatter hvad, uden brochure-sprog.",
    ctaLabel: "Se bage-alternativer",
    variant: "grocery",
  },
  "med24-elektrolytter": {
    id: "med24-elektrolytter",
    href: partnerAdsProductUrl(
      MED24_BANNER_ID,
      MED24_PRODUCTS.elektrolytter
    ),
    label: "Natur-Drogeriet Elektrolytter",
    merchant: "Med24",
    description:
      "Elektrolytter til keto-flu og salttab — når kulhydraterne er væk.",
    ctaLabel: "Køb elektrolytter",
    variant: "grocery",
  },
  "helsebixen-mct": {
    id: "helsebixen-mct",
    href: partnerAdsProductUrl(
      HELSEBIXEN_BANNER_ID,
      HELSEBIXEN_PRODUCTS.mctOlie
    ),
    label: "Livets Olie MCT Ø",
    merchant: "Helsebixen",
    description: "MCT-olie til kaffe, dressing og keto-madlavning.",
    ctaLabel: "Køb MCT-olie",
    variant: "grocery",
  },
  "helsebixen-elektrolyt": {
    id: "helsebixen-elektrolyt",
    href: partnerAdsProductUrl(
      HELSEBIXEN_BANNER_ID,
      HELSEBIXEN_PRODUCTS.elektrolytFix
    ),
    label: "Viridian Elektrolyt Fix",
    merchant: "Helsebixen",
    description: "Flydende elektrolytter — praktisk dryp til vandflasken.",
    ctaLabel: "Køb elektrolytter",
    variant: "grocery",
  },
  "rito-sylteglas": {
    id: "rito-sylteglas",
    href: partnerAdsProductUrl(RITO_BANNER_ID, RITO_PRODUCTS.sylteglas370),
    label: "Sylteglas 370 ml (6 stk.)",
    merchant: "Rito.dk",
    description:
      "Klare henkogningsglas med skruelåg — til asier, pickles og det der skal på hylden.",
    ctaLabel: "Se sylteglas",
    variant: "grej",
    grejSlugs: ["sildekrukker-patentglas", "sylteglas-skruelaag"],
    categories: ["sylte"],
  },
  rullepoelsepresser: {
    id: "rullepoelsepresser",
    href: pricerunnerSearchUrl("rullepølsepresse"),
    label: "Rullepølsepresse",
    merchant: "via PriceRunner",
    description:
      "Jævnt natte-tryk giver tætte skiver — bedre end bræt-og-gryde, når du laver mere end én rulle.",
    ctaLabel: "Find priser",
    variant: "grej",
    grejSlugs: ["rullepoelsepresser-trae-vs-staal"],
  },
  palaegsmaskine: {
    id: "palaegsmaskine",
    href: pricerunnerSearchUrl("pålægsmaskine"),
    label: "Pålægsmaskine",
    merchant: "via PriceRunner",
    description:
      "Papirtynde skiver af rullepølse og sprængt oksebryst — kniven skal være skarp, kødet koldt.",
    ctaLabel: "Find priser",
    variant: "grej",
    grejSlugs: ["palaegsmaskine-pro-vs-billig", "elektrisk-palaegskniv"],
  },
  oater: {
    id: "oater",
    href: oaterBanner.href,
    label: "Oater 2.0",
    merchant: "Partner-ads",
    description: "Frisk havremælk på få minutter — til kaffe, grød og bagning.",
    ctaLabel: "Se tilbud",
    variant: "grej",
  },
  barset: {
    id: "barset",
    href: barsetBanner.href,
    label: "Barsæt",
    merchant: "Partner-ads",
    description: "Dit eget barsæt — til drinks der matcher det fede køkkenbord.",
    ctaLabel: "Se tilbud",
    variant: "grej",
  },

  // --- Espresso Tools (Partner-ads feed 118105/4449) ---
  // Kaffevægten står først, så espresso-opskrifter får den som grej-CTA.
  "espresso-tools-kaffevaegt": {
    id: "espresso-tools-kaffevaegt",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.kaffevaegt
    ),
    label: "Kaffevægt med timer",
    merchant: "Espresso Tools",
    description:
      "Vej dosis og tag tid på shotet i samme display — 0,1 g, så espressoen ikke gættes i skeer.",
    ctaLabel: "Se kaffevægten",
    variant: "grej",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "espresso-tools": {
    id: "espresso-tools",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_SHOP_URL
    ),
    label: "Espresso Tools — barista-tilbehør",
    merchant: "Espresso Tools",
    description:
      "Portafiltre, vægt, mælkekande og rens til hjemmeespresso. Sage-maskinerne her er 54 mm.",
    ctaLabel: "Se Espresso Tools",
    variant: "grej",
  },
  "espresso-tools-barista-saet": {
    id: "espresso-tools-barista-saet",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.baristaSaetSage54
    ),
    label: "Barista-sæt til Sage 54 mm",
    merchant: "Espresso Tools",
    description:
      "Doseringsring, tampermåtte og knockbox — mindre spild og en fast plads til pucken.",
    ctaLabel: "Se barista-sættet",
    variant: "grej",
  },
  "espresso-tools-portafilter-sage-54": {
    id: "espresso-tools-portafilter-sage-54",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.portafilterSage54
    ),
    label: "Portafilter til Sage 54 mm",
    merchant: "Espresso Tools",
    description:
      "Dobbelt tud og kurvet bøgetræshåndtag. Passer Sage og Breville med 54 mm — ikke caféens 58 mm.",
    ctaLabel: "Se portafilteret",
    variant: "grej",
  },
  "espresso-tools-maelkekande": {
    id: "espresso-tools-maelkekande",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.maelkekande350
    ),
    label: "Mælkekande 350 ml",
    merchant: "Espresso Tools",
    description:
      "Stålkande til damparm og hældning. 350 ml er nok til én latte uden at drukne skummet.",
    ctaLabel: "Se mælkekanden",
    variant: "grej",
  },
  "espresso-tools-knockbox": {
    id: "espresso-tools-knockbox",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.knockbox
    ),
    label: "Knockbox",
    merchant: "Espresso Tools",
    description:
      "Slå pucken ud efter shotet — portafilteret holder længere end mod kanten af skraldespanden.",
    ctaLabel: "Se knockboxen",
    variant: "grej",
  },
  "espresso-tools-doseringsring-sage": {
    id: "espresso-tools-doseringsring-sage",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.doseringsringSage54
    ),
    label: "Doseringsring til Sage 54 mm",
    merchant: "Espresso Tools",
    description:
      "Kant på portafilteret, så malet kaffe bliver i kurven mens du fordeler og tamper.",
    ctaLabel: "Se doseringsringen",
    variant: "grej",
  },
  "espresso-tools-vandfilter-sage": {
    id: "espresso-tools-vandfilter-sage",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.vandfilterSage4
    ),
    label: "Vandfiltre til Sage — 4 stk.",
    merchant: "Espresso Tools",
    description:
      "Fire filtre i vandtanken — et års forbrug. Kalk i kedlen smager før den larmer.",
    ctaLabel: "Se vandfiltrene",
    variant: "grej",
  },
  "espresso-tools-blindfilter-54": {
    id: "espresso-tools-blindfilter-54",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.blindfilter54
    ),
    label: "Blindfilter 54 mm",
    merchant: "Espresso Tools",
    description:
      "Kurv uden huller til backflush. Ugentlig rens, så shotet ikke smager af gammel olie.",
    ctaLabel: "Se blindfilteret",
    variant: "grej",
  },
  "espresso-tools-pour-over": {
    id: "espresso-tools-pour-over",
    href: partnerAdsProductUrl(
      ESPRESSO_TOOLS_BANNER_ID,
      ESPRESSO_TOOLS_PRODUCTS.pourOverSaet400
    ),
    label: "Pour over-sæt 400 ml",
    merchant: "Espresso Tools",
    description:
      "Tragt og kande til filter i hånden — når kanden skal være to kopper, ikke en Moccamaster.",
    ctaLabel: "Se pour over-sættet",
    variant: "grej",
  },

  "sage-the-milk-cafe": {
    id: "sage-the-milk-cafe",
    href: fromPriceRunner("Sage SMF600"),
    label: "Sage The Milk Café (SMF600)",
    merchant: "via PriceRunner",
    description:
      "Induktionskande med variabel temp og to skumskiver — café-skum uden damparm.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum", "espresso-vs-moccamaster"],
  },
  "subminimal-nanofoamer-lithium": {
    id: "subminimal-nanofoamer-lithium",
    href: fromPriceRunner("Subminimal NanoFoamer Lithium"),
    label: "Subminimal NanoFoamer Lithium",
    merchant: "via PriceRunner",
    description:
      "USB-C håndskummer med NanoScreen — mikroskum til latte art uden espressomaskine.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "severin-sm-3585": {
    id: "severin-sm-3585",
    href: fromPriceRunner("Severin SM 3585"),
    label: "Severin Spuma 500 (SM 3585)",
    merchant: "via PriceRunner",
    description:
      "Induktionskande 500 ml med varm/kold skum og chokoladeprogram — hverdagsmellemklasse.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "smeg-mff11": {
    id: "smeg-mff11",
    href: fromPriceRunner("Smeg MFF11"),
    label: "Smeg 50's Style MFF11",
    merchant: "via PriceRunner",
    description:
      "Retro induktionskande med seks programmer — design først, skum som bonus.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "bodum-schiuma": {
    id: "bodum-schiuma",
    href: fromPriceRunner("Bodum Schiuma mælkeskummer"),
    label: "Bodum Schiuma",
    merchant: "via PriceRunner",
    description:
      "Batteridrevet håndpisker til kakao og cappuccino-hat — billig, ikke latte art.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "nespresso-aeroccino-3": {
    id: "nespresso-aeroccino-3",
    href: fromPriceRunner("Nespresso Aeroccino 3"),
    label: "Nespresso Aeroccino 3",
    merchant: "via PriceRunner",
    description:
      "Én knap, 120 ml skum — klassisk Nespresso-cappuccino uden damparm.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "nespresso-aeroccino-4": {
    id: "nespresso-aeroccino-4",
    href: fromPriceRunner("Nespresso Aeroccino 4"),
    label: "Nespresso Aeroccino 4",
    merchant: "via PriceRunner",
    description:
      "Fire opskriftsknapper og opvaskemaskine — Aeroccino med mindre drama.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "nespresso-barista-recipe-maker": {
    id: "nespresso-barista-recipe-maker",
    href: pricerunnerSearchUrl("Nespresso Barista Recipe Maker"),
    label: "Nespresso Barista Recipe Maker",
    merchant: "via PriceRunner",
    description:
      "Induktionskande med opskrifter — premium Nespresso-skum vs. Sage Milk Café.",
    ctaLabel: "Søg priser",
    variant: "grej",
    grejSlugs: ["vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },

  // --- Freehand Coffee Club (1 kg bønner) ---
  "freehand-buono": {
    id: "freehand-buono",
    href: partnerAdsProductUrl(FREEHAND_BANNER_ID, FREEHAND_PRODUCTS.buono1kg),
    label: "Freehand Buono — 1 kg",
    merchant: "Freehand Coffee Club",
    description:
      "Mørkristet espresso-blend til hverdagen — 1 kg, ikke catering-sække.",
    ctaLabel: "Køb Buono 1 kg",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster", "vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },
  "freehand-firmly": {
    id: "freehand-firmly",
    href: partnerAdsProductUrl(FREEHAND_BANNER_ID, FREEHAND_PRODUCTS.firmly1kg),
    label: "Freehand Firmly — 1 kg",
    merchant: "Freehand Coffee Club",
    description: "Kraftig ristning til filter og mælkedrikke — klar i 1 kg.",
    ctaLabel: "Køb Firmly 1 kg",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "freehand-gently": {
    id: "freehand-gently",
    href: partnerAdsProductUrl(FREEHAND_BANNER_ID, FREEHAND_PRODUCTS.gently1kg),
    label: "Freehand Gently — 1 kg",
    merchant: "Freehand Coffee Club",
    description: "Mildere blend til hverdagsfilter — 1 kg til kanden.",
    ctaLabel: "Køb Gently 1 kg",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },

  // --- Matchacha (kun matcha-opskrifter) ---
  "matchacha-ceremonial-30g": {
    id: "matchacha-ceremonial-30g",
    href: partnerAdsProductUrl(
      MATCHACHA_BANNER_ID,
      MATCHACHA_PRODUCTS.ceremonial30g
    ),
    label: "Ceremonial Grade Matcha — 30 g",
    merchant: "Matchacha",
    description:
      "Økologisk ceremonial matcha til grøn grød og overnight oats — uden bitter pose-te.",
    ctaLabel: "Køb matcha 30 g",
    variant: "grocery",
  },
  "matchacha-ceremonial-50g": {
    id: "matchacha-ceremonial-50g",
    href: partnerAdsProductUrl(
      MATCHACHA_BANNER_ID,
      MATCHACHA_PRODUCTS.ceremonial50g
    ),
    label: "Ceremonial Grade Matcha — 50 g",
    merchant: "Matchacha",
    description:
      "Større dåse ceremonial matcha — når grøden og lattes er en vane.",
    ctaLabel: "Køb matcha 50 g",
    variant: "grocery",
  },
  "matchacha-begynder-saet": {
    id: "matchacha-begynder-saet",
    href: partnerAdsProductUrl(
      MATCHACHA_BANNER_ID,
      MATCHACHA_PRODUCTS.begynderSaet30g
    ),
    label: "Begynder Matcha-sæt — 30 g",
    merchant: "Matchacha",
    description:
      "Matcha, bambuspiskeris og ske — klar til at røre i grøden uden at købe tre ting.",
    ctaLabel: "Se begynder-sæt",
    variant: "grocery",
  },

  // --- Kaffekoncept (Partner-ads feed 114884/4098) ---
  "kaffekoncept-shop": {
    id: "kaffekoncept-shop",
    href: partnerAdsProductUrl(
      KAFFE_KONCEPT_BANNER_ID,
      KAFFE_KONCEPT_SHOP_URL
    ),
    label: "Kaffekoncept — kaffe & maskiner",
    merchant: "Kaffekoncept",
    description:
      "Bønner, kontorkaffe og maskiner — fra hverdagsfilter til erhverv.",
    ctaLabel: "Se Kaffekoncept",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "kaffekoncept-80-gourmet": {
    id: "kaffekoncept-80-gourmet",
    href: partnerAdsProductUrl(
      KAFFE_KONCEPT_BANNER_ID,
      KAFFE_KONCEPT_PRODUCTS.kaffe80GourmetHb
    ),
    label: "Kaffe 80 Gourmet HB",
    merchant: "Kaffekoncept",
    description: "Hele bønner til filter og kande — kontorklassiker med kant.",
    ctaLabel: "Køb Gourmet HB",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "kaffekoncept-80-espresso": {
    id: "kaffekoncept-80-espresso",
    href: partnerAdsProductUrl(
      KAFFE_KONCEPT_BANNER_ID,
      KAFFE_KONCEPT_PRODUCTS.kaffe80GourmetEspresso
    ),
    label: "Kaffe 80 Gourmet Espresso",
    merchant: "Kaffekoncept",
    description: "Espresso-ristning til shots, tonic og dirty chai.",
    ctaLabel: "Køb Espresso HB",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster", "vaelg-maelkeskummer", "maelkeskummer-mikroskum"],
  },

  // --- Kaffepro (Adtraction) ---
  kaffepro: {
    id: "kaffepro",
    href: KAFFEPRO_TRACKING.shop,
    label: "Kaffepro — kaffebønner",
    merchant: "Kaffepro",
    description:
      "Danske ristninger til filter, espresso og cold brew — start i shoppen.",
    ctaLabel: "Se Kaffepro",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "kaffepro-golden-harvest": {
    id: "kaffepro-golden-harvest",
    href: KAFFEPRO_TRACKING.goldenHarvest1kg,
    label: "Kaffepro Golden Harvest — 1 kg",
    merchant: "Kaffepro",
    description:
      "Afbalanceret Arabica med kakao og appelsin — 1 kg til filter og mælkedrikke.",
    ctaLabel: "Køb Golden Harvest 1 kg",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "kaffepro-morning-bloom": {
    id: "kaffepro-morning-bloom",
    href: KAFFEPRO_TRACKING.morningBloom1kg,
    label: "Kaffepro Morning Bloom — 1 kg",
    merchant: "Kaffepro",
    description: "Lysere morgenristning til filterkaffe og cold brew.",
    ctaLabel: "Køb Morning Bloom 1 kg",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },
  "kaffepro-nordic-dawn": {
    id: "kaffepro-nordic-dawn",
    href: KAFFEPRO_TRACKING.nordicDawn500g,
    label: "Kaffepro Nordic Dawn — 500 g",
    merchant: "Kaffepro",
    description:
      "Mørkere ristning med kakao og karamel — til espresso, bulletproof og tonic.",
    ctaLabel: "Køb Nordic Dawn 500 g",
    variant: "grocery",
    grejSlugs: ["espresso-vs-moccamaster"],
  },

  // --- Måltidskasser (Adtraction) ---
  betterfeast: {
    id: "betterfeast",
    href: BETTERFEAST_TRACKING.familiekasse1,
    label: "Betterfeast Familiekasse",
    merchant: "Betterfeast",
    description:
      "Færdigtilberedte måltidskasser lavet af kokke — 2×25% rabat på de første to Familiekasser.",
    ctaLabel: "Få rabat på Familiekassen",
    variant: "meal_kit",
    image: "/affiliate/betterfeast/familiekasse-1.png",
    imageAlt:
      "Betterfeast — færdigtilberedte måltidskasser med 2×25% rabat",
  },
  "betterfeast-familiekasse": {
    id: "betterfeast-familiekasse",
    href: BETTERFEAST_TRACKING.familiekasse2,
    label: "Betterfeast — 2×25% på Familiekasser",
    merchant: "Betterfeast",
    description:
      "Når batch cooking ikke er en mulighed: chef-tilberedte Familiekasser leveret — 2×25% på de første to.",
    ctaLabel: "Se Betterfeast-tilbud",
    variant: "meal_kit",
    image: "/affiliate/betterfeast/familiekasse-2.png",
    imageAlt: "Betterfeast Familiekasse med 2×25% rabat",
  },
  hellofresh: {
    id: "hellofresh",
    href: HELLOFRESH_TRACKING,
    label: "HelloFresh",
    merchant: "HelloFresh",
    description:
      "Kniber det med tiden? Få en måltidskasse leveret — klar opskrift, målte ingredienser.",
    ctaLabel: "Få rabat på første kasse",
    variant: "meal_kit",
    image: "/affiliate/hellofresh/box.png",
    imageAlt: "HelloFresh-kasse med friske råvarer og opskriftskort",
  },
  skagenfood: {
    id: "skagenfood",
    href: SKAGENFOOD_TRACKING,
    label: "Skagenfood",
    merchant: "Skagenfood",
    description:
      "Fisk og måltidskasser fra Skagen — når du vil have havet ind i hverdagen uden selv at planlægge indkøbet.",
    ctaLabel: "Se Skagenfood",
    variant: "meal_kit",
  },

  "ankarsrum-assistent-akm-6230": {
    id: "ankarsrum-assistent-akm-6230",
    href: fromPriceRunner("Ankarsrum Assistent Original AKM 6230"),
    label: "Ankarsrum Assistent Original AKM 6230",
    merchant: "via PriceRunner",
    description:
      "Roterende 7 L-kittel og degrulle — op til 5 kg dej uden at piske den varm.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },
  "kitchenaid-artisan-5ksm175": {
    id: "kitchenaid-artisan-5ksm175",
    href: fromPriceRunner("KitchenAid Artisan 5KSM175"),
    label: "KitchenAid Artisan 5KSM175",
    merchant: "via PriceRunner",
    description:
      "Planetarisk tip-hoved, 4,8 L plus 3 L — kage, fløde og almindelig dej.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },
  "kenwood-titanium-chef-baker-kvc85": {
    id: "kenwood-titanium-chef-baker-kvc85",
    href: fromPriceRunner("Kenwood Titanium Chef Baker KVC85"),
    label: "Kenwood Titanium Chef Baker KVC85",
    merchant: "via PriceRunner",
    description:
      "Planetarisk bager med EasyWeigh og DuoBowl 5 L + 3,5 L.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "koekkenvaegt-vs-maalebaeger"],
  },
  "wilfa-probaker-timer": {
    id: "wilfa-probaker-timer",
    href: fromPriceRunner("Wilfa ProBaker Timer KM2GY-T70"),
    label: "Wilfa ProBaker Timer",
    merchant: "via PriceRunner",
    description:
      "Dual-Action, 7 L og op til 5 kg dej — timer med stopur og nedtælling.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },
  "severin-km-3898": {
    id: "severin-km-3898",
    href: fromPriceRunner("Severin KM 3898"),
    label: "Severin KM 3898",
    merchant: "via PriceRunner",
    description:
      "Planetarisk 5,5 L med vægt og timer — første maskine til kage og almindelig dej.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine"],
  },
  "bosch-mum58258": {
    id: "bosch-mum58258",
    href: fromPriceRunner("Bosch MUM58258"),
    label: "Bosch MUM58258",
    merchant: "via PriceRunner",
    description:
      "Planetarisk 3,9 L med hakker, rivejern, blender og citruspresser i kassen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "vaelg-koedhakker"],
  },
  "bjoern-teddy-5l": {
    id: "bjoern-teddy-5l",
    href: fromPriceRunner("Bjørn Teddy 5L"),
    label: "Bjørn Teddy 5 L",
    merchant: "via PriceRunner",
    description:
      "Tung dansk planetarisk i 5 L — 300 W der kan gå til 500 W, og den bliver stående.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },
  "kenwood-chef-xl-kvl4100s": {
    id: "kenwood-chef-xl-kvl4100s",
    href: fromPriceRunner("Kenwood Chef XL KVL4100S"),
    label: "Kenwood Chef XL KVL4100S",
    merchant: "via PriceRunner",
    description:
      "6,7 L og 1200 W — storesøster til Baker, uden vægt i skålen.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },
  "onyx-cookware-koekkenmaskine-6l": {
    id: "onyx-cookware-koekkenmaskine-6l",
    href: fromPriceRunner("Onyx Cookware køkkenmaskine 6L"),
    label: "Onyx Cookware 6 L",
    merchant: "via PriceRunner",
    description:
      "6 L med temperaturføler. Manualen siger 700 W. Hæveprogrammet starter på 28 °C.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },
  "kitchenaid-heavy-duty-5kpm5": {
    id: "kitchenaid-heavy-duty-5kpm5",
    href: fromPriceRunner("KitchenAid Heavy Duty 5KPM5"),
    label: "KitchenAid Heavy Duty 5KPM5",
    merchant: "via PriceRunner",
    description:
      "Skål-løft, 4,8 L og 60–265 o/min. Samme melloft som Artisan, mere fart til fløde.",
    ctaLabel: "Sammenlign priser",
    variant: "grej",
    grejSlugs: ["vaelg-roeremaskine", "spiral-vs-planetarisk-roeremaskine"],
  },

  "proshop-philips-ep2334": {
    id: "proshop-philips-ep2334",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.philipsEp2334
    ),
    label: "Philips Series 2300 EP2334",
    merchant: "Proshop",
    description:
      "LatteGo og cappuccino på knap. Samme Series 2300 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-philips-ep3321": {
    id: "proshop-philips-ep3321",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.philipsEp3321
    ),
    label: "Philips 3300 Series EP3321",
    merchant: "Proshop",
    description:
      "Klassisk mælkeskummer og sortlakeret front. Samme EP3321 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-philips-ep5447": {
    id: "proshop-philips-ep5447",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.philipsEp5447
    ),
    label: "Philips 5400 Series EP5447",
    merchant: "Proshop",
    description:
      "Profiler, LatteGo og flere drikke. Samme EP5447 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-delonghi-magnifica-s": {
    id: "proshop-delonghi-magnifica-s",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.delonghiMagnificaS
    ),
    label: "De'Longhi Magnifica S ECAM 22.110.SB",
    merchant: "Proshop",
    description:
      "Stålfront og manuel mælkeskummer. Samme ECAM 22.110.SB som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-sage-barista-express": {
    id: "proshop-sage-barista-express",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.sageBaristaExpress
    ),
    label: "Sage Barista Express",
    merchant: "Proshop",
    description:
      "Indbygget kværn, portafilter og damparm. Proshop sælger den som SES875.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-sage-barista-pro": {
    id: "proshop-sage-barista-pro",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.sageBaristaPro
    ),
    label: "Sage Barista Pro",
    merchant: "Proshop",
    description:
      "Hurtigere opvarmning og LCD. Samme Barista Pro, her som SES 878 i sølv.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-severin-sm-3585": {
    id: "proshop-severin-sm-3585",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.severinSm3585
    ),
    label: "Severin SM 3585 Spuma 500",
    merchant: "Proshop",
    description:
      "Induktionskande til varm og kold skum. Samme SM 3585 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-smeg-mff11": {
    id: "proshop-smeg-mff11",
    href: partnerAdsProductUrl(PROSHOP_BANNER_ID, PROSHOP_PRODUCTS.smegMff11),
    label: "Smeg MFF11",
    merchant: "Proshop",
    description:
      "50's Style-mælkeskummer i creme, tættest på det lyse anmeldelsesfoto.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-kenwood-chef-xl-kvl4100s": {
    id: "proshop-kenwood-chef-xl-kvl4100s",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.kenwoodChefXlKvl4100s
    ),
    label: "Kenwood Chef XL KVL4100S",
    merchant: "Proshop",
    description: "6,7 L skål og 1200 W. Samme Chef XL som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-kitchenaid-artisan-5ksm125": {
    id: "proshop-kitchenaid-artisan-5ksm125",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.kitchenaidArtisan5ksm125
    ),
    label: "KitchenAid Artisan 5KSM125",
    merchant: "Proshop",
    description:
      "4,8 L Artisan i Contour Silver. Samme 5KSM125 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-kitchenaid-artisan-5ksm175": {
    id: "proshop-kitchenaid-artisan-5ksm175",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.kitchenaidArtisan5ksm175
    ),
    label: "KitchenAid Artisan 5KSM175",
    merchant: "Proshop",
    description:
      "4,7 L Artisan i dried rose, samme farve som anmeldelsesfotoet.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-crispi-4-i-1": {
    id: "proshop-ninja-crispi-4-i-1",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaCrispi4i1
    ),
    label: "Ninja CRISPi FN101",
    merchant: "Proshop",
    description:
      "Glasbeholdere og PowerPod. Samme CRISPi 4-i-1 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-crispi-pro": {
    id: "proshop-ninja-crispi-pro",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaCrispiPro
    ),
    label: "Ninja CRISPi PRO AS101",
    merchant: "Proshop",
    description:
      "5,7 L glas og gråt kabinet. Samme CRISPi PRO som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-double-stack-xl": {
    id: "proshop-ninja-double-stack-xl",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaDoubleStackXl
    ),
    label: "Ninja Double Stack SL400",
    merchant: "Proshop",
    description: "To zoner oven på hinanden. Samme SL400EU som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-flexdrawer-af500": {
    id: "proshop-ninja-flexdrawer-af500",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaFlexdrawerAf500
    ),
    label: "Ninja FlexDrawer AF500",
    merchant: "Proshop",
    description:
      "10,4 L MegaZone eller to skuffer. Samme sorte AF500EU som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-foodi-max-dual-zone-af400": {
    id: "proshop-ninja-foodi-max-dual-zone-af400",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaFoodiMaxDualZoneAf400
    ),
    label: "Ninja Foodi MAX Dual Zone AF400",
    merchant: "Proshop",
    description: "To zoner på 4,75 L. Samme AF400EU som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-max-pro-af180": {
    id: "proshop-ninja-max-pro-af180",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaMaxProAf180
    ),
    label: "Ninja AF180",
    merchant: "Proshop",
    description: "6,2 L kurv og 2000 W. Samme AF180EU som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ninja-foodi-max-smartlid": {
    id: "proshop-ninja-foodi-max-smartlid",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.ninjaFoodiMaxSmartlid
    ),
    label: "Ninja Foodi MAX SmartLid OL750",
    merchant: "Proshop",
    description:
      "Tryk, airfry og kombi-damp under ét låg. Samme OL750EU med 7,5 L.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-obh-nordica-easy-fry-mega": {
    id: "proshop-obh-nordica-easy-fry-mega",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.obhNordicaEasyFryMega
    ),
    label: "OBH Nordica Easy Fry Mega 7,5 L",
    merchant: "Proshop",
    description:
      "7,5 L og aftagelig front. Samme Easy Fry Mega som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-cosori-dual-blaze-twinfry": {
    id: "proshop-cosori-dual-blaze-twinfry",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.cosoriDualBlazeTwinfry
    ),
    label: "Cosori Dual Blaze TwinFry",
    merchant: "Proshop",
    description:
      "10 L og to kurve. Chef Edition, ikke den mindre TwinFry Compact.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-ooni-koda-12": {
    id: "proshop-ooni-koda-12",
    href: partnerAdsProductUrl(PROSHOP_BANNER_ID, PROSHOP_PRODUCTS.ooniKoda12),
    label: "Ooni Koda 12",
    merchant: "Proshop",
    description:
      "Gasovn til én 12-tommer pizza. Samme Koda 12 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-philips-hd9880-combi-7000": {
    id: "proshop-philips-hd9880-combi-7000",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.philipsHd9880Combi7000
    ),
    label: "Philips HD9880 Combi XXL",
    merchant: "Proshop",
    description: "8,3 L combi-airfryer. Samme HD9880 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-philips-na352-dual-basket": {
    id: "proshop-philips-na352-dual-basket",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.philipsNa352DualBasket
    ),
    label: "Philips NA352 Dual Basket",
    merchant: "Proshop",
    description:
      "Asymmetriske skuffer i charcoal og kobber. Samme NA352 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-philips-na555-dual-basket": {
    id: "proshop-philips-na555-dual-basket",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.philipsNa555DualBasket
    ),
    label: "Philips NA555 Dual Basket",
    merchant: "Proshop",
    description: "9 L dobbelt airfryer i sølv. Samme NA555 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-taurus-steak-max-2600": {
    id: "proshop-taurus-steak-max-2600",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.taurusSteakMax2600
    ),
    label: "Taurus Steakmax 2600",
    merchant: "Proshop",
    description: "Flad grillplade på 2600 W. Samme Steakmax som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-tefal-dual-easy-fry-ey901n": {
    id: "proshop-tefal-dual-easy-fry-ey901n",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.tefalDualEasyFryEy901n
    ),
    label: "Tefal Dual Easy Fry EY901N",
    merchant: "Proshop",
    description: "To skuffer og 8,3 L. Samme EY901N som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-tefal-easy-fry-grill-precision-ey5058": {
    id: "proshop-tefal-easy-fry-grill-precision-ey5058",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.tefalEasyFryGrillPrecisionEy5058
    ),
    label: "Tefal Easy Fry & Grill EY5058",
    merchant: "Proshop",
    description:
      "Airfry og grill i samme maskine. Samme EY5058 som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-tefal-secure-5-neo": {
    id: "proshop-tefal-secure-5-neo",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.tefalSecure5Neo
    ),
    label: "Tefal Secure 5 Neo 6 L",
    merchant: "Proshop",
    description:
      "Trykkoger på 6 L i rustfrit stål. Samme Secure 5 Neo som i anmeldelsen.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },
  "proshop-xiaomi-smart-air-fryer-65l": {
    id: "proshop-xiaomi-smart-air-fryer-65l",
    href: partnerAdsProductUrl(
      PROSHOP_BANNER_ID,
      PROSHOP_PRODUCTS.xiaomiSmartAirFryer65l
    ),
    label: "Xiaomi Smart Air Fryer 6,5 L",
    merchant: "Proshop",
    description: "6,5 L i hvid, samme farve som anmeldelsesfotoet.",
    ctaLabel: "Se hos Proshop",
    variant: "grej",
  },

  // --- Fase 2+ stubs (enabled: false indtil partneraftale) ---
  nemlig: {
    id: "nemlig",
    href: "#",
    label: "Nemlig.com",
    merchant: "Nemlig",
    description:
      "Mangler du ingredienserne? Føj dem til kurven og få dem leveret.",
    ctaLabel: "Tilføj til kurv",
    variant: "grocery",
    enabled: false,
  },
};

const AFFILIATE_PREFIX = "affiliate:";

const COOKING_WINE_RE =
  /\b(rødvin|hvidvin|portvin|madeira|marsala|sherry|champagne|prosecco|cava|vin)\b/i;

/**
 * `øl` er ikke et JS-ordtegn, så `\bøl\b` rammer ikke «dåse øl».
 * Unicode-afgrænsning holder hvidtølssukker og øllebrød ude.
 */
const COOKING_BEER_RE =
  /(?<![\p{L}\p{N}])(?:øl|porter|stout|pilsner|lager|julebryg)(?![\p{L}\p{N}])|pale ale/iu;

const DARK_BEER_RE =
  /(?<![\p{L}\p{N}])(?:porter|stout|julebryg)(?![\p{L}\p{N}])|mørk(?:t|e)?\s+øl|mørk\s+lager/iu;

const LIGHT_BEER_RE =
  /(?<![\p{L}\p{N}])(?:pilsner|lager)(?![\p{L}\p{N}])|pale ale|dåse\s+øl|lys(?:t|e)?\s+øl/iu;

/**
 * Pantry-/basisvarer Økologisk-Supermarked typisk fører.
 * Salt/peber alene tæller ikke — så rene kød-grillopskrifter springes over.
 */
const PANTRY_INGREDIENT_RE =
  /olivenolie|rapsolie|sesamolie|hvedemel|tipo\s*00|rugmel|sennep|eddike|honning|sukker|bouillon|tomatpur[eé]|sojasauce|soya\b|gochujang|mayonnaise|cr[eè]me fraiche|paprika|kommen|oregano|rosmarin|timian|dijon|kokos|sesam|bønner|linser|kikært|\bris\b|pasta|nudler|gær|bagepulver|flagesalt|havsalt|smør\b|olie\b|mel\b/i;

/** True når opskriften bruger vin som ingrediens (ikke eddike/vinrester). */
export function recipeUsesCookingWine(ingredients: string[]): boolean {
  return ingredients.some((item) => {
    const lower = item.toLowerCase();
    if (lower.includes("eddike")) return false;
    if (lower.includes("vinrester")) return false;
    return COOKING_WINE_RE.test(item);
  });
}

/** True når opskriften har pantry-varer relevante for Økologisk-Supermarked. */
export function recipeHasPantryIngredients(ingredients: string[]): boolean {
  return ingredients.some((item) => PANTRY_INGREDIENT_RE.test(item));
}

export function detectWineStyle(ingredients: string[]): WineStyle {
  const text = ingredients.join(" ").toLowerCase();
  const hasRed = /rødvin|portvin|madeira/.test(text);
  const hasWhite = /hvidvin|champagne|prosecco|cava|sherry/.test(text);
  if (hasRed && !hasWhite) return "red";
  if (hasWhite && !hasRed) return "white";
  return "any";
}

function wineOfferForStyle(style: WineStyle): AffiliateOffer | undefined {
  if (style === "white") return getAffiliateOffer("dh-wines-hvid");
  if (style === "red") return getAffiliateOffer("dh-wines-rood");
  return getAffiliateOffer("dh-wines");
}

/** True når opskriften bruger øl som ingrediens (ikke hvidtølssukker eller øllebrød). */
export function recipeUsesCookingBeer(ingredients: string[]): boolean {
  return ingredients.some((item) => COOKING_BEER_RE.test(item));
}

/** Mørk vinder, når listen både har porter/stout og pilsner/lager. */
export function detectBeerStyle(ingredients: string[]): BeerStyle {
  const text = ingredients.join(" ");
  if (DARK_BEER_RE.test(text)) return "dark";
  if (LIGHT_BEER_RE.test(text)) return "light";
  return "any";
}

function beerOfferForStyle(style: BeerStyle): AffiliateOffer | undefined {
  if (style === "dark") return getAffiliateOffer("beer-me-moerk");
  if (style === "light") return getAffiliateOffer("beer-me-lys");
  return getAffiliateOffer("beer-me");
}

/**
 * Byg tracked DH Wines-link til en konkret produkt-URL fra shoppen.
 * Brug i frontmatter: affiliateWineUrl: https://dhwines.dk/products/...
 */
export function dhWinesTrackedUrl(
  productUrl: string = DH_WINES_SHOP_URL
): string {
  return partnerAdsProductUrl(DH_WINES_BANNER_ID, productUrl);
}

/** Tracked Fredstone-link til konkret produkt-URL på fredstone.dk. */
export function fredstoneTrackedUrl(
  productUrl: string = FREDSTONE_PRODUCTS.rund36
): string {
  return partnerAdsProductUrl(FREDSTONE_BANNER_ID, productUrl);
}

/** Tracked Økologisk-Supermarked-link. */
export function okoSupermarkedTrackedUrl(
  productUrl: string = OKO_PRODUCTS.madOgDrikke
): string {
  return partnerAdsProductUrl(OKO_SUPERMARKED_BANNER_ID, productUrl);
}

/** Tracked Rito-link (kun brug til sylteglas — ikke garn). */
export function ritoTrackedUrl(
  productUrl: string = RITO_PRODUCTS.sylteglas370
): string {
  return partnerAdsProductUrl(RITO_BANNER_ID, productUrl);
}

/** Tracked Homeshop-link. */
export function homeshopTrackedUrl(
  productUrl: string = HOMESHOP_PRODUCTS.philipsDual
): string {
  return partnerAdsProductUrl(HOMESHOP_BANNER_ID, productUrl);
}

export function kitchenoneTrackedUrl(
  productUrl: string = KITCHENONE_PRODUCTS.instantPotDuoPlus
): string {
  return partnerAdsProductUrl(KITCHENONE_BANNER_ID, productUrl);
}

export function boligcenterTrackedUrl(
  productUrl: string = BOLIGCENTER_PRODUCTS.stegepande30
): string {
  return partnerAdsProductUrl(BOLIGCENTER_BANNER_ID, productUrl);
}

/** Tracked Med24-link (proteinpulver, elektrolytter). */
export function med24TrackedUrl(
  productUrl: string = MED24_PRODUCTS.bodylabWheyVanilla
): string {
  return partnerAdsProductUrl(MED24_BANNER_ID, productUrl);
}

/** Tracked Helsebixen-link (MCT, elektrolytter). */
export function helsebixenTrackedUrl(
  productUrl: string = HELSEBIXEN_PRODUCTS.mctOlie
): string {
  return partnerAdsProductUrl(HELSEBIXEN_BANNER_ID, productUrl);
}

export function getAffiliateOffer(id: string): AffiliateOffer | undefined {
  const offer = AFFILIATE_OFFERS[id];
  if (!offer || offer.enabled === false) return undefined;
  return withFeedImage(offer);
}

export function getAffiliateOffersByVariant(
  variant: AffiliateVariant
): AffiliateOffer[] {
  return Object.values(AFFILIATE_OFFERS)
    .filter((o) => o.variant === variant && o.enabled !== false)
    .map(withFeedImage);
}

/** Eyebrow-tekst til native CTA efter variant. */
export function affiliateVariantLabel(variant: AffiliateVariant): string {
  switch (variant) {
    case "grocery":
      return "Indkøb";
    case "meal_kit":
      return "Måltidskasse";
    case "wine":
      return "Vin til retten";
    case "beer":
      return "Øl til retten";
    default:
      return "Grej vi bruger";
  }
}

/**
 * Resolve `affiliate:id` (og almindelige URL’er) til et klikbart link.
 * Ukendt affiliate-id returnerer null, så teksten kan renderes uden link.
 */
export function resolveAffiliateLink(rawHref: string): {
  href: string;
  external: boolean;
  rel?: string;
} | null {
  if (rawHref.startsWith(AFFILIATE_PREFIX)) {
    const id = rawHref.slice(AFFILIATE_PREFIX.length);
    const offer = getAffiliateOffer(id);
    if (!offer) return null;
    return {
      href: offer.href,
      external: true,
      rel: "nofollow noopener sponsored",
    };
  }

  if (/^https?:\/\//i.test(rawHref)) {
    return {
      href: rawHref,
      external: true,
      rel: "nofollow noopener sponsored",
    };
  }

  return { href: rawHref, external: false };
}

/**
 * Vælg ét grej-produkt til en opskrift: eksplicit frontmatter → grej-match → kategori.
 */
export function getAffiliateOfferForRecipe(
  recipe: Pick<Recipe, "category" | "affiliateProduct" | "relatedGrej">,
  relatedGrejSlugs: string[] = []
): AffiliateOffer | undefined {
  if (recipe.affiliateProduct) {
    const offer = getAffiliateOffer(recipe.affiliateProduct);
    if (offer?.variant === "grej") return offer;
  }

  const grejSlugs = [
    ...(recipe.relatedGrej ?? []),
    ...relatedGrejSlugs,
  ];

  for (const slug of grejSlugs) {
    const match = Object.values(AFFILIATE_OFFERS).find(
      (o) =>
        o.enabled !== false &&
        o.variant === "grej" &&
        o.grejSlugs?.includes(slug)
    );
    if (match) return withFeedImage(match);
  }

  const byCategory = Object.values(AFFILIATE_OFFERS).find(
    (o) =>
      o.enabled !== false &&
      o.variant === "grej" &&
      o.categories?.includes(recipe.category)
  );
  return byCategory ? withFeedImage(byCategory) : undefined;
}

/**
 * Vin-CTA når opskriften bruger vin som ingrediens.
 * Valgfri `affiliateWineUrl` = direkte produktlink fra dhwines.dk (wrap'es i tracking).
 */
export function getWineAffiliateOfferForRecipe(
  recipe: Pick<Recipe, "ingredients" | "affiliateWineUrl">
): AffiliateOffer | undefined {
  if (recipe.affiliateWineUrl) {
    const base = getAffiliateOffer("dh-wines");
    if (!base) return undefined;
    return {
      ...base,
      href: dhWinesTrackedUrl(recipe.affiliateWineUrl),
      description:
        "Vi bruger denne vin til retten — se aktuel pris hos DH Wines.",
    };
  }

  if (!recipeUsesCookingWine(recipe.ingredients)) return undefined;

  const style = detectWineStyle(recipe.ingredients);
  return wineOfferForStyle(style);
}

/**
 * Øl-CTA når opskriften bruger øl som ingrediens.
 * Mørkt øl, porter og stout → Estoni Porter. Pilsner, lager og dåseøl → Ten Pils.
 * Uspecificeret øl → Beer Me-shoppen.
 */
export function getBeerAffiliateOfferForRecipe(
  recipe: Pick<Recipe, "ingredients">
): AffiliateOffer | undefined {
  if (!recipeUsesCookingBeer(recipe.ingredients)) return undefined;
  return beerOfferForStyle(detectBeerStyle(recipe.ingredients));
}

/**
 * Grocery-CTA under ingredienser.
 * Proteinpulver / MCT / elektrolyt vinder over generisk pantry (Øko mel/olie).
 */
export function getGroceryAffiliateOfferForRecipe(
  recipe: Pick<
    Recipe,
    | "ingredients"
    | "featured"
    | "affiliateGrocery"
    | "affiliateGroceryUrl"
    | "tags"
  >
): AffiliateOffer | undefined {
  if (recipe.affiliateGrocery === false) return undefined;

  if (recipe.affiliateGroceryUrl) {
    const base = getAffiliateOffer("okologisk-supermarked");
    if (!base) return undefined;
    return {
      ...base,
      href: okoSupermarkedTrackedUrl(recipe.affiliateGroceryUrl),
      description:
        "Find den økologiske vare til retten hos Økologisk-Supermarked.",
    };
  }

  const supplement = detectSupplementLanding(
    recipe.ingredients,
    recipe.tags ?? []
  );
  if (supplement) {
    const offer = getAffiliateOffer(supplement.offerId);
    if (offer) return { ...offer, description: supplement.hint };
  }

  const base = getAffiliateOffer("okologisk-supermarked");
  if (!base) return undefined;

  const forceOn = recipe.affiliateGrocery === true;
  const hasPantry = recipeHasPantryIngredients(recipe.ingredients);
  const organicTag = (recipe.tags ?? []).some((t) =>
    /økologisk|organic|vegetar|vegan/i.test(t)
  );

  if (!forceOn && !hasPantry && !recipe.featured && !organicTag) {
    return undefined;
  }

  const landing = detectGroceryLanding(recipe.ingredients);
  if (landing.kind === "mel") {
    const mel = getAffiliateOffer("oko-hvedemel");
    if (mel) return { ...mel, description: landing.hint };
  }
  if (landing.kind === "olie") {
    const olie = getAffiliateOffer("oko-olivenolie");
    if (olie) return { ...olie, description: landing.hint };
  }

  return {
    ...base,
    href: okoSupermarkedTrackedUrl(landing.url),
    description: landing.hint,
  };
}
