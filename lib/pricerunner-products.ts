/** PriceRunner product IDs matched to grej-indhold. Fra /pl/{cat}-{id}/. */

export type PriceRunnerProduct = {
  productId: string;
  categoryId: string;
  label: string;
  /**
   * Sti efter `/pl/{categoryId}-{productId}/` — kræves for stabile deep-links
   * (korte pl-URLs kan redirecte til kategorisiden).
   */
  slugPath?: string;
};

export const PRICERUNNER_PRODUCTS: Record<string, PriceRunnerProduct> = {
  kødhakker: { productId: "3125227",
    categoryId: "10023", label: "Bosch ProPower MFW68660" },
  "kødhakker tilbehør røremaskine": {
    productId: "5167693",
    categoryId: "10023",
    label: "KitchenAid 5KSMFGA hakker-tilbehør",
  },
  vakuumpakker: {
    productId: "4737751",
    categoryId: "10021",
    label: "OBH Nordica Season Pro 7941",
  },
  kammervakuum: { productId: "5060027",
    categoryId: "10021", label: "Caso VacuChef 70" },
  "Lodge støbejernspande": {
    productId: "3209877470",
    categoryId: "1266",
    label: "Lodge støbejernspande 26 cm",
  },
  "chainmail skruber støbejern": {
    productId: "3405094937",
    categoryId: "628",
    label: "Chainmail-skrub til støbejern",
  },
  "smedejernspande bål": {
    productId: "5308375",
    categoryId: "1266",
    label: "Petromax smedejern SP20",
  },
  "støbejernspande bål": {
    productId: "5308512",
    categoryId: "1266",
    label: "Petromax Fire Skillet FP20",
  },
  "slowcooker 6 liter": {
    productId: "3200017022",
    categoryId: "249",
    label: "Crock-Pot Digital CSC052 4,7 L",
  },
  "rotisseri grill universal": {
    productId: "3408030363",
    categoryId: "659",
    label: "Weber rotisserie til Spirit",
  },
  "elektrisk knivsliber": {
    productId: "3392784970",
    categoryId: "243",
    label: "Work Sharp Ken Onion Mk.2",
  },
  "plancha stålplade grill": {
    productId: "5288787",
    categoryId: "659",
    label: "Weber Deluxe Plancha 7665",
  },
  "Ooni Koda gas pizzaovn": { productId: "4885383",
    categoryId: "335", label: "Ooni Koda 12" },
  "Ooni Karu pizzaovn": { productId: "5189000",
    categoryId: "335", label: "Ooni Karu 12" },
  "Gozney pizzaovn": { productId: "3424786325",
    categoryId: "335", label: "Gozney Roccbox" },
  "sous vide stav": { productId: "4857989",
    categoryId: "249", label: "Steba SV 80" },
  "Steba SV 50": {
    productId: "3835400",
    categoryId: "249",
    label: "Steba SV 50",
    slugPath: "Madkogere/Steba-SV-50-Sammenlign-Priser",
  },
  "Steba SV 80": {
    productId: "4857989",
    categoryId: "249",
    label: "Steba SV 80",
    slugPath: "Madkogere/Steba-SV-80-Sammenlign-Priser",
  },
  "Caso SV 1200 Pro": {
    productId: "3207452244",
    categoryId: "249",
    label: "Caso SV 1200 Pro Smart",
    slugPath:
      "Madkogere/Caso-SV-1200-Pro-Smart-LED-Rustfrit-Staal-Sammenlign-Priser",
  },
  "OBH Nordica Immersion Sous Vide Pro": {
    productId: "4872303",
    categoryId: "249",
    label: "OBH Nordica Immersion Sous Vide Pro",
    slugPath:
      "Madkogere/OBH-Nordica-Immersion-Sous-Vide-Pro-Sammenlign-Priser",
  },
  "Anova sous vide": {
    productId: "3329373820",
    categoryId: "249",
    label: "Anova Precision Cooker 3.0",
  },
  "Anova Precision Cooker Pro": {
    productId: "5082679",
    categoryId: "249",
    label: "Anova Precision Cooker Pro",
    slugPath:
      "Madkogere/Anova-Precision-Cooker-Pro-AN600-EU00-Sammenlign-Priser",
  },
  "trådløst stegetermometer": {
    productId: "3394504716",
    categoryId: "461",
    label: "MEATER Plus",
  },
  "Meater termometer": { productId: "3235449375",
    categoryId: "461", label: "MEATER Pro" },
  "Instant Pot trykkoger": {
    productId: "3207962957",
    categoryId: "249",
    label: "Instant Pot Duo 6 5,7 L",
  },
  "Instant Pot Duo Crisp": {
    productId: "5275188",
    categoryId: "249",
    label: "Instant Pot Duo Crisp + Air Fryer",
  },
  "Sage Fast Slow Pro": {
    productId: "3216374698",
    categoryId: "249",
    label: "Sage Fast Slow Pro BPR700",
  },
  "Tefal Secure 5 Neo 6L": {
    productId: "3067115",
    categoryId: "249",
    label: "Tefal Secure 5 Neo 6L",
  },
  "WMF Perfect Plus": {
    productId: "3206943274",
    categoryId: "249",
    label: "WMF Perfect Plus trykkoger",
  },
  "Kuhn Rikon Duromatic": {
    productId: "3135887",
    categoryId: "249",
    label: "Kuhn Rikon Duromatic Inox 6L",
  },
  "Ninja Foodi MAX SmartLid OL750EU": {
    productId: "3207385307",
    categoryId: "249",
    label: "Ninja Foodi MAX SmartLid OL750EU",
  },
  "Funktion Trykkoger 6L": {
    productId: "3274914",
    categoryId: "249",
    label: "Funktion Trykkoger 6L",
  },
  "Chef iQ Smart Cooker": {
    productId: "3201567163",
    categoryId: "249",
    label: "Chef iQ Smart Cooker",
  },
  "Tefal ClipsoMinut' Easy 6L": {
    productId: "3068472",
    categoryId: "249",
    label: "Tefal ClipsoMinut' Easy 6L",
  },
  "Blackstone 2144EU": {
    productId: "3209764847",
    categoryId: "335",
    label: "Blackstone 2144EU tabletop plancha",
  },
  "Cozze G-800 Plancha": {
    productId: "3408619059",
    categoryId: "335",
    label: "Cozze G-800 Plancha",
  },
  "Taurus Steak Max 2600W": {
    productId: "3202759659",
    categoryId: "335",
    label: "Taurus Steak Max 2600W",
  },
  "Weber Q 3200N+": {
    productId: "3394013788",
    categoryId: "335",
    label: "Weber Q 3200N+ Gasgrill med Premium Vogn",
  },
  "Napoleon Rogue 425": {
    productId: "3767922",
    categoryId: "335",
    label: "Napoleon Rogue 425",
  },
  "Morsø Forno Gas Grande": {
    productId: "4966499",
    categoryId: "335",
    label: "Morsø Forno Grande Gasgrill",
  },
  "Weber Spirit E-410": {
    productId: "3392835635",
    categoryId: "335",
    label: "Weber Spirit E-410 Gasgrill",
  },
  "Weber Genesis E-335W": {
    productId: "3399502269",
    categoryId: "335",
    label: "Weber Genesis E-335W Gasgrill",
  },
  "Broil King Baron 490": {
    productId: "3062208",
    categoryId: "335",
    label: "Broil King Baron 490 Gasgrill",
  },
  "Everdure Force Gen III": {
    productId: "3457419344",
    categoryId: "335",
    label: "Everdure Force Gasgrill Gen III Sort",
  },
  "Weber Go-Anywhere Gas": {
    productId: "3057968",
    categoryId: "335",
    label: "Weber Go-Anywhere Gas",
  },
  "Napoleon Reversible Griddle 56426": {
    productId: "3206538041",
    categoryId: "659",
    label: "Napoleon reversibel plancha 56426",
  },
  "Ninja airfryer": {
    productId: "3200338672",
    categoryId: "81",
    label: "Ninja Foodi Max Dual Zone AF400",
  },
  "Ninja Foodi Max Dual Zone AF400": {
    productId: "3200338672",
    categoryId: "81",
    label: "Ninja Foodi Max Dual Zone AF400EU",
    slugPath:
      "Frituregryder/Ninja-Foodi-Max-Dual-Zone-AF400-Black-Sammenlign-Priser",
  },
  "Ninja Max Pro AF180": {
    productId: "3277863044",
    categoryId: "81",
    label: "Ninja Max Pro AF180EU",
    slugPath:
      "Frituregryder/Ninja-Air-Fryer-MAX-Heissluft-Fritteuse-Sammenlign-Priser",
  },
  "Cosori Dual Blaze TwinFry": {
    productId: "3320113707",
    categoryId: "81",
    label: "Cosori Dual Blaze TwinFry CAF-TF101S",
    slugPath: "Frituregryder/Cosori-CAF-TF101S-Sammenlign-Priser",
  },
  "Cosori TurboBlaze": {
    productId: "3270703528",
    categoryId: "81",
    label: "Cosori TurboBlaze CAF-DC602-KEUR",
    slugPath: "Frituregryder/Cosori-CAF-DC-602-KEUR-Sammenlign-Priser",
  },
  "Philips 5000 Series NA555": {
    productId: "3390160838",
    categoryId: "81",
    label: "Philips 5000 Series NA555/00",
    slugPath:
      "Frituregryder/Philips-5000-Series-NA555-00-Sammenlign-Priser",
  },
  "Philips Airfryer Combi 7000 HD9880": {
    productId: "3207050552",
    categoryId: "81",
    label: "Philips Airfryer Combi 7000 HD9880/90",
    slugPath: "Frituregryder/Philips-HD9880-Sammenlign-Priser",
  },
  "Tefal Dual Easy Fry EY901N": {
    productId: "3316371575",
    categoryId: "81",
    label: "Tefal Dual Easy Fry & Grill EY901N",
    slugPath: "Frituregryder/Tefal-EY901N-Dual-Easy-Fry-Sammenlign-Priser",
  },
  "OBH Nordica Easy Fry Mega": {
    productId: "3318909553",
    categoryId: "81",
    label: "OBH Nordica Easy Fry Mega 7,5 L",
    slugPath:
      "Frituregryder/OBH-Nordica-Easy-Fry-Mega-Airfryer-7.5-L-Sammenlign-Priser",
  },
  "Ninja Foodi AF451EU": {
    productId: "3206566758",
    categoryId: "81",
    label: "Ninja Foodi Max Dual Zone AF451EU",
    slugPath: "Frituregryder/Ninja-AF451EU-Sammenlign-Priser",
  },
  "Philips Airfryer 2000 Series NA230": {
    productId: "3318902424",
    categoryId: "81",
    label: "Philips 2000 Series NA230/00",
    slugPath: "Frituregryder/Philips-Airfryer-2000-series-Sammenlign-Priser",
  },
  "Ninja Foodi DT200EU": {
    productId: "3200944200",
    categoryId: "105",
    label: "Ninja Foodi DT200EU 10-i-1",
    slugPath: "Ovne/Ninja-DT200EU-Rustfri-staal-Sammenlign-Priser",
  },
  "Xiaomi Smart Air Fryer 6.5L": {
    productId: "3214860074",
    categoryId: "81",
    label: "Xiaomi Smart Air Fryer 6,5 L",
    slugPath: "Frituregryder/Xiaomi-Smart-Air-Fryer-6.5L-Sammenlign-Priser",
  },
  "Caso AirFry Steam 700": {
    productId: "3267332336",
    categoryId: "81",
    label: "Caso AirFry & Steam 700",
    slugPath: "Frituregryder/Caso-700-Steam-Airfryer-Friture-Sammenlign-Priser",
  },
  "Sage Smart Oven Air Fryer SOV860": {
    productId: "3200055006",
    categoryId: "105",
    label: "Sage Smart Oven Air Fryer SOV860",
    slugPath: "Ovne/Sage-SOV-860-BSS-Rostfritt-staal-Sammenlign-Priser",
  },
  "Cosori Pro LE 4.7L": {
    productId: "3390160850",
    categoryId: "81",
    label: "Cosori Pro LE / L501 4,7 L",
    slugPath:
      "Frituregryder-Airfryere/Cosori-L501-7-in-1-Heissluftfritteuse-4-7-L-Sammenlign-Priser",
  },
  "Gastroback Design Air Fry Pizza": {
    productId: "3203140958",
    categoryId: "105",
    label: "Gastroback Design Air Fry & Pizza 42815",
    slugPath: "Ovne/Gastroback-Design-Oven-Air-Fry-Pizza-Svart-Sammenlign-Priser",
  },
  "Severin FR 2445": {
    productId: "4749482",
    categoryId: "81",
    label: "Severin FR 2445 XXL 5 L",
    slugPath: "Frituregryder/Severin-FR-2445-Sammenlign-Priser",
  },
  "Tefal Oleoclean Pro FR8040": {
    productId: "3006339620",
    categoryId: "81",
    label: "Tefal Oleoclean Pro FR8040",
    slugPath:
      "Frituregryder-Airfryere/Tefal-Oleoclean-Pro-Sammenlign-Priser",
  },
  "Tefal Easy Pro FR3330": {
    productId: "1554164215",
    categoryId: "81",
    label: "Tefal Easy Pro FR3330",
    slugPath:
      "Frituregryder-Airfryere/Tefal-Easy-Pro-FR3330-Sammenlign-Priser",
  },
  "Tefal Oleoclean Compact FR7016": {
    productId: "3010235738",
    categoryId: "81",
    label: "Tefal Oleoclean Compact FR7016",
    slugPath:
      "Frituregryder-Airfryere/Tefal-Oleoclean-Compact-FR701616-Sammenlign-Priser",
  },
  "DeLonghi RotoFry F28311": {
    productId: "3267333159",
    categoryId: "81",
    label: "De'Longhi RotoFry F28311",
    slugPath:
      "Frituregryder-Airfryere/De-Longhi-RotoFry-F28311-Sammenlign-Priser",
  },
  // Fritel Turbo SF 4208 / Frytastic 5371 / Onyx Frituregryde 3L /
  // TriStar FR-6937 / Princess 185000 / Moulinex Super Uno AM302130 /
  // Fritel FR 1355 / Severin FR 2408 /
  // Hendi Kitchen Line 4L / ProfiCook PC-FR 1088 / DeLonghi FS6067 /
  // Severin FR 2431 / Clatronic FR 3390:
  // ingen stabile DK PriceRunner-produkt-ID'er — widget/CTA bruger søgning.

  "Melissa Digital Air Fryer XXL 7.6L": {
    productId: "3457662972",
    categoryId: "81",
    label: "Melissa Digital Air Fryer XXL 7,6 L",
    slugPath:
      "Frituregryder-Airfryere/Melissa-Digital-Air-Fryer-XXL-7.6L-Sammenlign-Priser",
  },
  "AIVIQ Premio Dual AAF-D321": {
    productId: "3206392362",
    categoryId: "81",
    label: "AIVIQ Premio Dual AAF-D321",
    slugPath:
      "Frituregryder/AIVIQ-Appliances-Premio-Dual-AAF-D321-Sammenlign-Priser",
  },
  "Onyx Cookware Airfryer Dual 11L": {
    productId: "3442136394",
    categoryId: "81",
    label: "ONYX Cookware Airfryer Dual 11l",
    slugPath:
      "Frituregryder-Airfryere/ONYX-Cookware-Airfryer-Dual-11l-Sammenlign-Priser",
  },
  "Instant Vortex Plus Dual ClearCook": {
    productId: "3201744014",
    categoryId: "81",
    label: "Instant Vortex Plus Dual ClearCook",
    slugPath:
      "Frituregryder/Instant-Pot-Vortex-Plus-8-Dual-Sammenlign-Priser",
  },
  "Ninja CRISPi 4-i-1": {
    productId: "3418187538",
    categoryId: "81",
    label: "Ninja CRISPi 4-i-1 FN101EU",
    slugPath:
      "Frituregryder/Ninja-CRISPi-4-i-1-FN101EUGY-Sammenlign-Priser",
  },
  "Ninja CRISPi PRO": {
    productId: "3470174519",
    categoryId: "81",
    label: "Ninja CRISPi PRO AS101EU",
    slugPath:
      "Frituregryder-Airfryere/Ninja-CRISPi-Pro-AS101EULG-Airfryer-Sammenlign-Priser",
  },
  "Ninja CRISPi DualZone": {
    productId: "3610010840",
    categoryId: "81",
    label: "Ninja CRISPi DualZone DD102EU",
    slugPath:
      "Frituregryder-Airfryere/Ninja-CRISPi-DualZone-8-i-1-Glasairfryer-Sammenlign-Priser",
  },
  "Ninja FlexDrawer AF500": {
    productId: "3208440524",
    categoryId: "81",
    label: "Ninja Foodi FlexDrawer AF500EU",
    slugPath:
      "Frituregryder/Ninja-Foodi-FlexDrawer-AF500EU-Sammenlign-Priser",
  },
  // Cosori Dual Blaze CAF-P583S: ikke længere aktivt PR-produkt (gammelt ID
  // 3202194825 redirectede til kategorien). Widget/CTA bruger søgning.
  "Ninja Double Stack XL": {
    productId: "3434632009",
    categoryId: "81",
    label: "Ninja Double Stack XL SL400EU",
    slugPath:
      "Frituregryder/Ninja-Double-Stack-XL-SL400-Sammenlign-Priser",
  },
  "Onyx Cookware Airfryer 8L": {
    productId: "3436707506",
    categoryId: "81",
    label: "ONYX Cookware Airfryer 8l",
    slugPath:
      "Frituregryder-Airfryere/ONYX-Cookware-Airfryer-8l-Sammenlign-Priser",
  },
  "airfryer 5 liter": {
    productId: "3231353404",
    categoryId: "81",
    label: "Philips 3000 Series NA352",
    slugPath:
      "Frituregryder/Philips-3000-Series-NA352-00-Sammenlign-Priser",
  },
  "Philips 3000 Series NA352": {
    productId: "3231353404",
    categoryId: "81",
    label: "Philips 3000 Series NA352",
    slugPath:
      "Frituregryder/Philips-3000-Series-NA352-00-Sammenlign-Priser",
  },
  "Siemens iQ700 HB776": {
    productId: "3211075720",
    categoryId: "105",
    label: "Siemens iQ700 HB776G3B2S",
  },
  "Bosch Series 8 HBG7741": {
    productId: "3210082797",
    categoryId: "105",
    label: "Bosch Series 8 HBG7741B1",
  },
  "Gorenje GO66EPIZZA350C": {
    productId: "3382886888",
    categoryId: "105",
    label: "Gorenje GO66EPIZZA350C",
  },
  "Miele H 2863 BP": {
    productId: "3208171180",
    categoryId: "105",
    label: "Miele VitroLine H 2863 BP",
  },
  "AEG SteamCrisp BXS6400B": {
    productId: "3205155158",
    categoryId: "105",
    label: "AEG SteamCrisp BXS6400B",
  },
  "gas plancha": {
    productId: "4108334",
    categoryId: "659",
    label: "Weber Plancha Spirit 300",
  },
  "kuglegrill kul": {
    productId: "4831825",
    categoryId: "335",
    label: "Weber Master-Touch GBS E-5755",
  },
  "dutch oven støbejern": {
    productId: "3202937060",
    categoryId: "1266",
    label: "Lodge Dutch Oven 26 cm / 4,7 L",
  },
  "Dutch Oven støbejern 8 liter": {
    productId: "3200097023",
    categoryId: "501",
    label: "Petromax Dutch Oven ft18",
  },
  "dutch oven med fødder": {
    productId: "5208425",
    categoryId: "501",
    label: "Petromax Dutch Oven ft3",
  },
  "gasregulator 30 mbar": {
    productId: "3204499185",
    categoryId: "659",
    label: "Kosan lavtryksregulator 30 mbar",
  },
  "gasslange grill": {
    productId: "3452390857",
    categoryId: "659",
    label: "Ooni gasregulator og slange 30 mbar",
  },
  "pizzaspade perforeret": {
    productId: "5279876",
    categoryId: "1268",
    label: "Ooni perforeret pizzaspade 12\"",
  },
  "pizzaspade træ": {
    productId: "5282093",
    categoryId: "1268",
    label: "Ooni perforeret pizzaspade 14\"",
  },
  "infrarødt termometer": {
    productId: "3325325210",
    categoryId: "461",
    label: "Ooni infrarødt termometer",
  },
  "laser termometer 500 grader": {
    productId: "3204648819",
    categoryId: "461",
    label: "Witt Pizza Infrared Temperature Gun",
  },
  mandolinjern: {
    productId: "3417780640",
    categoryId: "461",
    label: "Benriner Super mandolinjern",
  },
  "Benriner mandolin": {
    productId: "3417780640",
    categoryId: "461",
    label: "Benriner Super mandolinjern",
  },
  "slibesten 1000 3000": {
    productId: "3211047332",
    categoryId: "243",
    label: "King slibesten 800/6000",
  },
  "Horl knivsliber": { productId: "3381191305",
    categoryId: "243", label: "HORL 3" },
  "Work Sharp knivsliber": {
    productId: "3202878018",
    categoryId: "243",
    label: "Work Sharp MK. II",
  },
  "dehydrator skuffer": { productId: "5150929",
    categoryId: "10025", label: "Steba ED 8" },
  "dehydrator rund bakker": {
    productId: "3208309",
    categoryId: "10025",
    label: "Excalibur 4926T",
  },
  "patentglas fermentering": {
    productId: "5125855",
    categoryId: "461",
    label: "Weck patentglas 0,85 L",
  },
  "stavblender": { productId: "3069134",
    categoryId: "85", label: "Bamix Classic 140W" },
  "stavblender mayonnaise": {
    productId: "3208368874",
    categoryId: "85",
    label: "Bamix SwissLine 200W",
  },
  kandeblender: {
    productId: "3388237515",
    categoryId: "84",
    label: "Ninja TB201EU Detect Pro",
    slugPath:
      "Blendere/Ninja-Detect-Power-Pro-TB201EU-Standmixer-Sammenlign-Priser",
  },
  "Ninja TB201EU Detect Pro": {
    productId: "3388237515",
    categoryId: "84",
    label: "Ninja TB201EU Detect Pro",
    slugPath:
      "Blendere/Ninja-Detect-Power-Pro-TB201EU-Standmixer-Sammenlign-Priser",
  },
  "Nutribullet Power Core 2 L": {
    productId: "3583687863",
    categoryId: "84",
    label: "Nutribullet Power Core 2 L",
    slugPath:
      "Blendere/Nutribullet-NBF431MB-2-Liter-Blender-Sammenlign-Priser",
  },
  "Ninja Blast": {
    productId: "3230150718",
    categoryId: "84",
    label: "Ninja Blast Portable To-Go",
    slugPath: "Blendere/Ninja-Blast-Portable-To-Go-Sammenlign-Priser",
  },
  "pizzasten ildfast": {
    productId: "3202724712",
    categoryId: "1268",
    label: "Weber Crafted Gourmet pizzasten",
  },
  "Weber briketter": {
    productId: "4520363",
    categoryId: "659",
    label: "Petromax Cabix Plus briketter",
  },
  "Peugeot peberkværn": {
    productId: "3987849",
    categoryId: "461",
    label: "Peugeot Paris peberkværn",
  },
  "Cole Mason peberkværn": {
    productId: "3263872452",
    categoryId: "461",
    label: "Cole & Mason peberkværn",
  },
  "Microplane rivejern": {
    productId: "3211044421",
    categoryId: "461",
    label: "Microplane Professional rivejern",
  },
  fjerkræsaks: {
    productId: "3419741719",
    categoryId: "461",
    label: "Scanpan Classic fjerkræsaks",
  },
  "køkkenvægt digital": {
    productId: "3201260126",
    categoryId: "248",
    label: "OXO Good Grips køkkenvægt",
  },
  "wok kulstofstål": {
    productId: "5206209",
    categoryId: "1266",
    label: "Kulstofstål-wok",
  },
  "hævekasse pizzadej": {
    productId: "3330852163",
    categoryId: "461",
    label: "Pizzadej-hævekasse",
  },
  kødnål: {
    productId: "4139180",
    categoryId: "461",
    label: "Kødnål / snørenål",
  },
  grilltang: {
    productId: "3200991292",
    categoryId: "659",
    label: "Weber grilltang",
  },
  grillbørste: {
    productId: "3735274",
    categoryId: "659",
    label: "Weber trekantet grillbørste",
  },
  "nylon grillbørste": {
    productId: "3513863715",
    categoryId: "659",
    label: "Nylon grillbørste",
  },
  køkkenpincet: {
    productId: "3561921606",
    categoryId: "461",
    label: "Køkkenpincet",
  },
  "Moccamaster KBG Select": {
    productId: "3201373918",
    categoryId: "82",
    slugPath:
      "Kaffemaskiner/Moccamaster-KBG-741-SSB-Select-Brushed-Silver-Sammenlign-Priser",
    label: "Moccamaster KBG Select børstet stål",
  },
  "Sage Barista Express": {
    productId: "3042458",
    categoryId: "82",
    label: "Sage The Barista Express",
  },
  "Sage Barista Pro": {
    productId: "3204519810",
    categoryId: "82",
    slugPath: "Kaffemaskiner/Sage-SES878-Sammenlign-Priser",
    label: "Sage The Barista Pro",
  },
  "Sage Bambino Plus": {
    productId: "3532346321",
    categoryId: "82",
    slugPath:
      "Kaffemaskiner-Tilbehoer/Sage-The-Bambino-Plus-Espressomaskine-Boerstet-Staal-Sammenlign-Priser",
    label: "Sage The Bambino Plus",
  },
  "De'Longhi Magnifica S": {
    productId: "3229481349",
    categoryId: "82",
    slugPath: "Kaffemaskiner/De-Longhi-Magnifica-S-ECAM22.110.B-Sammenlign-Priser",
    label: "De'Longhi Magnifica S ECAM22.110.B",
  },
  "Wilfa Classic Tall": {
    productId: "3200020479",
    categoryId: "82",
    slugPath: "Kaffemaskiner/Wilfa-Classic-Tall-CM2S-A125-Sammenlign-Priser",
    label: "Wilfa Classic Tall CM2S-A125",
  },
  "Philips Series 2200 EP2220": {
    productId: "5062018",
    categoryId: "82",
    slugPath: "Kaffemaskiner/Philips-Series-2200-EP2220-10-Sammenlign-Priser",
    label: "Philips Series 2200 EP2220/10",
  },
  "Philips Series 2300 EP2334": {
    productId: "3213890031",
    categoryId: "82",
    slugPath:
      "Kaffemaskiner/Philips-Series-2300-Fuldautomatisk-Espressomaskine-EP2330-10-Sammenlign-Priser",
    label: "Philips Series 2300 LatteGo",
  },
  "Philips Series 3300 EP3321": {
    productId: "3450420816",
    categoryId: "82",
    slugPath: "Kaffemaskiner/Philips-Series-3300-EP3321-40-Sammenlign-Priser",
    label: "Philips Series 3300 EP3321/40",
  },
  "Philips Series 3300 EP3347": {
    productId: "3213889021",
    categoryId: "82",
    slugPath: "Kaffemaskiner/Philips-EP3347-90-Sammenlign-Priser",
    label: "Philips Series 3300 EP3347/90",
  },
  "Philips Series 5400 EP5447": {
    productId: "5309706",
    categoryId: "82",
    slugPath: "Kaffemaskiner/Philips-Series-5400-EP5447-Sammenlign-Priser",
    label: "Philips Series 5400 EP5447/90",
  },
  "RIG-TIG Foodie mælkeskummer": {
    productId: "3433754640",
    categoryId: "82",
    label: "RIG-TIG Foodie mælkeskummer",
  },
  "Yeti Tundra 45 køleboks": {
    productId: "3414393129",
    categoryId: "501",
    label: "Yeti Tundra 45 køleboks",
  },
  "Dometic CFX3 35": {
    productId: "5160561",
    categoryId: "501",
    label: "Dometic CFX3 35 kompressor-køler",
  },
  "Stanley Classic Food Jar 0.7L": {
    productId: "4398785",
    categoryId: "461",
    label: "Stanley Classic Food Jar 0,7 L",
  },
  "KitchenAid Artisan 5KSM125": {
    productId: "3388892721",
    categoryId: "1244",
    label: "KitchenAid Artisan 5KSM125",
  },
  "Aduro Easy Firelighter Bio-wool": {
    productId: "3210316416",
    categoryId: "659",
    label: "Aduro træuld-optænding",
  },
  "Nature CO2 Neutral Firelighters": {
    productId: "4070025",
    categoryId: "659",
    label: "Nature CO₂-neutrale tændblokke",
  },
  "Weber Premium grillhandsker": {
    productId: "3746453",
    categoryId: "684",
    label: "Weber Premium grillhandsker",
  },
  "Dorre Mandy knivmagnet": {
    productId: "3306307101",
    categoryId: "243",
    label: "Dorre Mandy knivmagnet 40 cm",
  },
  "Bodum Schiuma mælkeskummer": {
    productId: "3262278317",
    categoryId: "82",
    label: "Bodum Schiuma mælkeskummer",
  },
  "Sage SMF600": {
    productId: "3200018544",
    categoryId: "82",
    label: "Sage The Milk Café SMF600",
  },
  "Subminimal NanoFoamer Lithium": {
    productId: "3203894436",
    categoryId: "82",
    label: "Subminimal NanoFoamer Lithium",
  },
  "Severin SM 3585": {
    productId: "5160064",
    categoryId: "82",
    label: "Severin Spuma 500 SM 3585",
  },
  "Smeg MFF11": {
    productId: "3230173640",
    categoryId: "82",
    label: "Smeg 50's Style MFF11",
  },
  "Nespresso Aeroccino 3": {
    productId: "5316036",
    categoryId: "82",
    label: "Nespresso Aeroccino 3",
  },
  "Nespresso Aeroccino 4": {
    productId: "3210559933",
    categoryId: "82",
    label: "Nespresso Aeroccino 4",
  },
  "Primus Food Vacuum 1.2L": {
    productId: "4238885",
    categoryId: "461",
    label: "Primus mad-termokande 1,2 L",
  },
  "Philips Airfryer bagesæt": {
    productId: "3207218902",
    categoryId: "81",
    label: "Philips Airfryer XXL bagesæt",
  },
  "Napoleon Pro grillhandske": {
    productId: "3203226168",
    categoryId: "684",
    label: "Napoleon Pro grillhandske",
  },
  "Laguiole knivmagnet akacie": {
    productId: "3333390397",
    categoryId: "243",
    label: "Laguiole by Hâws knivmagnet",
  },
  "perforeret bagepapir airfryer": {
    productId: "3209135542",
    categoryId: "1268",
    label: "Nordic Quality bagepapir til airfryer",
  },
  "silikoneform airfryer": {
    productId: "3417817238",
    categoryId: "81",
    label: "AGK Nordic Airfryer-silikoneform",
  },
  "airfryer rist tilbehør": {
    productId: "3207174913",
    categoryId: "81",
    label: "AGK Nordic Airfryer-rist",
  },
  "airfryer rist tilbehør dobbelt": {
    productId: "3396445586",
    categoryId: "81",
    label: "Conzept Airfryer-rist stabelbar",
  },
  "oliesprayflaske glas olivenolie": {
    productId: "3396367445",
    categoryId: "461",
    label: "Rosendahl Grand Cru oliespray",
  },
  "oliesprayer køkken rustfrit stål": {
    productId: "3414592313",
    categoryId: "461",
    label: "Condor oliespray rustfrit/glas",
  },
  "Misto oliesprayer": {
    productId: "3200191579",
    categoryId: "461",
    label: "KitchenCraft MasterClass oliesprayer",
  },
  "nylon børste opvask non-stick": {
    productId: "3207363915",
    categoryId: "628",
    label: "Eva Solo opvaskebørste nylon",
  },
  "non-stick rengøring bagepulver": {
    productId: "3505776733",
    categoryId: "628",
    label: "Leijma Mirakelsvamp 3-pak",
  },

  // Tidligere CTA-only widgets (manglende productId)
  "trefod bål gryde": {
    productId: "3434435155",
    categoryId: "659",
    label: "Gastrotools Bålstativ",
  },
  "bålhandsker varmebestandige": {
    productId: "3435074886",
    categoryId: "659",
    label: "Nexgrill Grillhandsker Varmeresistente",
  },
  "svejsehandsker læder": {
    productId: "4769585",
    categoryId: "734",
    label: "Ejendals Tegera 8 Svejsehandsker",
  },
  "aramid grillhandsker": {
    productId: "3388326572",
    categoryId: "659",
    label: "Petromax BBQ Gloves",
  },
  "log lifter bål tænger": {
    productId: "3200240904",
    categoryId: "659",
    label: "Petromax Grill and Coal Tong 41cm",
  },
  "båltænger læng": {
    productId: "3776540",
    categoryId: "461",
    label: "Rösle Coal Tongs 50cm",
  },
  "bagestål pizza 6 mm": {
    productId: "3545024512",
    categoryId: "1268",
    label: "Gastrotools Bagestål",
  },
  "rustfri stål pande 3-ply": {
    productId: "3202746139",
    categoryId: "1266",
    label: "Fiskars All Steel 28cm",
  },
  "nonstick pande": {
    productId: "3203155361",
    categoryId: "1266",
    label: "Tefal Ultimate 25cm",
  },
  "sifonflaske N2O": {
    productId: "3217133",
    categoryId: "461",
    label: "iSi Gourmet Whip",
  },
  "N2O patroner sifon": {
    productId: "4017879",
    categoryId: "461",
    label: "iSi Pro Sifonpatroner 10stk",
  },
  "elektrisk kniv": {
    productId: "3200021040",
    categoryId: "243",
    label: "Fritel EK 3180",
  },
  "elektrisk brødkniv": {
    productId: "5305972",
    categoryId: "243",
    label: "Rommelsbacher EM 150",
  },
  "gærlås fermentering glas": {
    productId: "3300689252",
    categoryId: "461",
    label: "Kilner Fermenteringssæt 1 L",
  },
  "crème brûlée brænder": {
    productId: "3216395853",
    categoryId: "1617",
    label: "Hendi Créme Brulée Burner",
  },
  "gaspatron køkkenbrænder": {
    productId: "5050504",
    categoryId: "501",
    label: "Butangaspatron 227g",
  },
  "infrarødt termometer 500 grader": {
    productId: "3325325210",
    categoryId: "461",
    label: "Ooni infrarødt termometer",
  },
  "Thermapen termometer": {
    productId: "3200550373",
    categoryId: "461",
    label: "ETI Thermapen ONE",
  },
  "instant read termometer kød": {
    productId: "3830686",
    categoryId: "461",
    label: "Dangrill digitalt stegetermometer",
    slugPath:
      "Koekkentilbehoer/Dan-Grill-Digital-Stegetermometer-Sammenlign-Priser",
  },
  "billigt instant-read termometer": {
    productId: "3830686",
    categoryId: "461",
    label: "Dangrill digitalt stegetermometer",
    slugPath:
      "Koekkentilbehoer/Dan-Grill-Digital-Stegetermometer-Sammenlign-Priser",
  },
  "Thermapen ONE": {
    productId: "3200550373",
    categoryId: "461",
    label: "ETI Thermapen ONE",
  },
  "ismaskine kompressor": {
    productId: "4572505",
    categoryId: "250",
    label: "Magimix Gelato Expert",
  },
  "ismaskine fryseelement": {
    productId: "3057180",
    categoryId: "250",
    label: "Wilfa ICM-C15",
  },
  "mandolin julienne": {
    productId: "4580572",
    categoryId: "461",
    label: "OXO Good Grips Mandolinjern",
  },
  "spiralizer grøntsager": {
    productId: "3134680",
    categoryId: "10024",
    label: "Tefal spiralizer",
  },
  "skærehandske køkken": {
    productId: "3401935719",
    categoryId: "734",
    label: "GEFU Securo Beskyttelseshandske",
  },
  "kobbergryde stålindlæg": {
    productId: "3748962",
    categoryId: "1266",
    label: "Mauviel M'150b",
  },
  "3-ply gryde rustfri": {
    productId: "3202860821",
    categoryId: "1266",
    label: "Fiskars All Steel gryde 20cm",
  },
  "koldrøgningsgenerator grill": {
    productId: "3200009226",
    categoryId: "659",
    label: "Mustang Cold Smoke Generator",
  },
  "rygesmuld bøg fint": {
    productId: "3739954",
    categoryId: "659",
    label: "Weber Røgsmuld Bøg",
  },
  "marineringssprøjte": {
    productId: "3201877285",
    categoryId: "461",
    label: "Westmark Marinade Syringe",
  },
  laksekniv: {
    productId: "3202877107",
    categoryId: "243",
    label: "Wüsthof Classic laksekniv",
  },
  "fleksibel skærelkniv fisk": {
    productId: "3380135",
    categoryId: "243",
    label: "Global G-21",
  },
  "OXO mandolin": {
    productId: "4580572",
    categoryId: "461",
    label: "OXO Good Grips Mandolinjern",
  },
  "Börner mandolin": {
    productId: "3419179725",
    categoryId: "461",
    label: "Börner V3 Mandolin",
  },
  mikrobølgeovn: {
    productId: "3207678208",
    categoryId: "3",
    label: "Samsung MS23K3523AS",
  },
  pålægsmaskine: {
    productId: "3203591082",
    categoryId: "10026",
    label: "TriStar EM-2099",
  },
  "pålægsmaskine professionel": {
    productId: "3250758",
    categoryId: "10026",
    label: "Graef Master M90",
  },
  "messingbørste pizza sten": {
    productId: "3530216462",
    categoryId: "659",
    label: "Ooni Pizzaovnsbørste",
  },
  "pizzasten rengøring børste": {
    productId: "3389589742",
    categoryId: "659",
    label: "Witt Pizza Brush",
  },
  pølsestopper: {
    productId: "3491067034",
    categoryId: "1617",
    label: "Pølsestopper 3L",
  },
  "pølsetilbehør røremaskine": {
    productId: "5169882",
    categoryId: "1244",
    label: "KitchenAid 5KSMSSA",
  },
  røgpistol: {
    productId: "4341703",
    categoryId: "1617",
    label: "Steba Smoking Box Smoke Gun",
  },
  "rygesmuld fint": {
    productId: "3207717778",
    categoryId: "659",
    label: "Zebco Røgsmuld fint bøg",
  },
  rullepølsepresse: {
    productId: "5082975",
    categoryId: "1617",
    label: "Holm rullepølsepresse",
  },
  kødsnor: {
    productId: "3203847145",
    categoryId: "456",
    label: "Royal Kødsnor Bomuld 45 m",
  },
  "rygesmuld bøg": {
    productId: "3739954",
    categoryId: "659",
    label: "Weber Røgsmuld Bøg",
  },
  "røg chunks æble grill": {
    productId: "3209898118",
    categoryId: "659",
    label: "Big Green Egg Apple Chunks",
  },
  patentglas: {
    productId: "5125855",
    categoryId: "461",
    label: "Weck patentglas 0,85 L",
  },
  sildekrukke: {
    productId: "3564384906",
    categoryId: "461",
    label: "Weck Konisk Sylteglas 500 ml",
  },
  "endetræ skærebræt": {
    productId: "3400326955",
    categoryId: "461",
    label: "Pepper Eg Endetræ 60×45 cm",
  },
  "plastik skærebræt": {
    productId: "3205101197",
    categoryId: "461",
    label: "Rosti Choptima",
  },
  "strygestål kniv": {
    productId: "3826316",
    categoryId: "243",
    label: "Zwilling strygestål 26 cm",
  },
  "burger smasher støbejern": {
    productId: "3206296949",
    categoryId: "461",
    label: "Lodge Cast Iron Burgerpresser 16cm",
  },
  "smash burger presse rustfrit": {
    productId: "3434674600",
    categoryId: "461",
    label: "Satake Smash Burger Set",
  },
  "konditorspartel rustfrit stål": {
    productId: "3231122",
    categoryId: "1268",
    label: "KitchenCraft Paletkniv 38 cm",
  },
  "offset spatel grill burger": {
    productId: "3413972375",
    categoryId: "461",
    label: "Dorre Smash Burger Spatula",
  },
  "Lodge seasoning spray": {
    productId: "3609815790",
    categoryId: "659",
    label: "Lodge Indbrændingsspray",
  },
  "De Buyer Mineral B pande": {
    productId: "3246517",
    categoryId: "1266",
    label: "De Buyer Mineral B Element 28cm",
  },
  "sukkertermometer glas": {
    productId: "3454253632",
    categoryId: "461",
    label: "Sukkertermometer 20–200 °C",
  },
  "digitalt sliktermometer": {
    productId: "5117796",
    categoryId: "461",
    label: "ETI ChefAlarm Professional",
  },
  tarteletjern: {
    productId: "4015396",
    categoryId: "1268",
    label: "Silikomart Tartelletta Form",
  },
  tarteletskaller: {
    productId: "3403878018",
    categoryId: "1268",
    label: "Pidy Tartelet Stor",
  },
  "tørrepose charcuteri": {
    productId: "3658780209",
    categoryId: "461",
    label: "UMAi Dry Artisan Meat Dry-Age Bags",
  },
  "UMI bag": {
    productId: "3658780209",
    categoryId: "461",
    label: "UMAi Dry Artisan Meat Dry-Age Bags",
  },
  "trækul lump grill": {
    productId: "5168750",
    categoryId: "659",
    label: "Weber Premium Lumpwood Charcoal 5kg",
  },
  "Louis Jadot Pinot Noir 2021": {
    productId: "3216391975",
    categoryId: "465",
    slugPath: "Vine/Louis-Jadot-Pinot-Noir-2021-Sammenlign-Priser",
    label: "Louis Jadot Pinot Noir 2021",
  },
  "Bodegas Muga Reserva Rioja": {
    productId: "3200123264",
    categoryId: "465",
    slugPath:
      "Vine/Bodegas-Muga-Reserva-2017-Tempranillo-Rioja-14-75cl-Sammenlign-Priser",
    label: "Bodegas Muga Reserva Rioja",
  },
  "Bodegas Muga Cava Conde de Haro": {
    productId: "3210683312",
    categoryId: "465",
    slugPath: "Vine/Bodegas-Muga-Cava-Conde-de-Haro-Sammenlign-Priser",
    label: "Bodegas Muga Cava Conde de Haro",
  },
  "Kaiken Estate Malbec": {
    productId: "3200024386",
    categoryId: "465",
    slugPath:
      "Vine/Kaiken-Estate-2018-Malbec-Cabernet-Sauvignon-Mendoza-14-75cl-Sammenlign-Priser",
    label: "Kaiken Estate Malbec",
  },
  "El Enemigo Chardonnay 2023": {
    productId: "3214855149",
    categoryId: "465",
    slugPath: "Vine/El-Enemigo-Chardonnay-2023-Sammenlign-Priser",
    label: "El Enemigo Chardonnay 2023",
  },
  "MontGras Sauvignon Blanc": {
    productId: "3214923495",
    categoryId: "465",
    slugPath:
      "Vine/MontGras-Sauvignon-Blanc-39.00-kr.-pr.-flaske-Sammenlign-Priser",
    label: "MontGras Sauvignon Blanc",
  },
  "Fontodi Chianti Classico": {
    productId: "3214173268",
    categoryId: "465",
    slugPath:
      "Vine/Fontodi-Chianti-Classico-2017-Toscana-DOCG-OEKO-Sammenlign-Priser",
    label: "Fontodi Chianti Classico",
  },
  "Château Maucoil Côtes du Rhône Villages": {
    productId: "3214923127",
    categoryId: "465",
    slugPath:
      "Vine/Villages-2021-Grenache-Syrah-Carignan-Cotes-du-Rhone-14.5-75cl-Sammenlign-Priser",
    label: "Château Maucoil Côtes du Rhône Villages",
  },
  "Dr. Pauly Bergweiler Spätburgunder": {
    productId: "3247165969",
    categoryId: "465",
    slugPath:
      "Vine/Dr.-Pauly-Bergweiler-Noble-House-Spaetburgunder-Sammenlign-Priser",
    label: "Dr. Pauly Bergweiler Spätburgunder",
  },
  "Cairanne Mas des Falaises": {
    productId: "3444609574",
    categoryId: "465",
    slugPath:
      "Vine/Princes-Cairanne-Mas-des-Falaises-2020-Cellier-des-Sammenlign-Priser",
    label: "Cairanne Mas des Falaises",
  },
  "MontGras Reserva Zinfandel": {
    productId: "3214943770",
    categoryId: "465",
    slugPath:
      "Vine/MontGras-Reserva-Zinfandel-36.50-kr.-pr.-flaske-Sammenlign-Priser",
    label: "MontGras Reserva Zinfandel",
  },
  "Bibbiano Chianti Classico Riserva": {
    productId: "3222842827",
    categoryId: "465",
    slugPath:
      "Vine/Bibbiano-Bibbiano-Chianti-Classico-Riserva-2019-Roed-750-ml-Sammenlign-Priser",
    label: "Bibbiano Chianti Classico Riserva",
  },
  "Albert Bichot Chablis Les Vaillons": {
    productId: "3753767630",
    categoryId: "465",
    slugPath:
      "Vine/Albert-Bichot-Chablis-2023-Les-Vaillons-Premier-CRU-Hvidvin-Sammenlign-Priser",
    label: "Albert Bichot Chablis Les Vaillons",
  },
  "Bodegas Muga Blanco Rioja": {
    productId: "3208596652",
    categoryId: "465",
    slugPath: "Vine/Bodegas-Muga-Rioja-Blanco-2022-Sammenlign-Priser",
    label: "Bodegas Muga Blanco Rioja",
  },
  "Ankarsrum Assistent Original AKM 6230": {
    productId: "3209765720",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/Ankarsrum-Assistent-AKM-6230-Matt-Black-Sammenlign-Priser",
    label: "Ankarsrum AKM 6230 Matt Black",
  },
  "KitchenAid Artisan 5KSM175": {
    productId: "5169602",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/KitchenAid-Artisan-5KSM175PSEDR-Sammenlign-Priser",
    label: "KitchenAid Artisan 5KSM175",
  },
  "Kenwood Titanium Chef Baker KVC85": {
    productId: "3200334334",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/Kenwood-Titanium-Chef-Baker-KVC85.004-Sammenlign-Priser",
    label: "Kenwood Titanium Chef Baker KVC85.004SI",
  },
  "Wilfa ProBaker Timer KM2GY-T70": {
    productId: "3209844435",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/Wilfa-KM2GY-T70-Probaker-Timer-food-processor-Sammenlign-Priser",
    label: "Wilfa ProBaker Timer KM2GY-T70",
  },
  "Kenwood Chef XL KVL4100S": {
    productId: "3907105",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/Kenwood-Chef-XL-KVL4100S-Sammenlign-Priser",
    label: "Kenwood Chef XL KVL4100S",
  },
  "dampstativ rustfrit stål": {
    productId: "3517572454",
    categoryId: "1266",
    slugPath:
      "Kasseroller-Stegepander/Stainless-Steel-Steaming-Rack-Sammenlign-Priser",
    label: "Dampstativ i rustfrit stål",
  },
  "Grandado dampkurv": {
    productId: "3698358802",
    categoryId: "1266",
    slugPath:
      "Kasseroller-Stegepander/Grandado-Dampkurv-i-Rustfrit-Staal-Sammenlign-Priser",
    label: "Grandado dampkurv i rustfrit stål",
  },
  "Instant Pot tætningsring 6/8 L": {
    productId: "3738854046",
    categoryId: "249",
    slugPath:
      "Madkogere/Instant-Pot-Silikone-Taetningsring-til-Instant-Pot-Elektrisk-Trykkoger-6-8-L-Roed-Sammenlign-Priser",
    label: "Instant Pot silikonering 6/8 L",
  },
  "Nostik silikone bagemåtte": {
    productId: "3208165102",
    categoryId: "1268",
    slugPath:
      "Bagetilbehoer/Nostik-Bagemaatte-i-Silikone-38-x-58-cm-Sammenlign-Priser",
    label: "Nostik silikonebagemåtte",
  },
  "Otego silikone bagemåtte": {
    productId: "3402129993",
    categoryId: "1268",
    slugPath: "Bagetilbehoer/Otego-Silikone-Non-Stick-40x60-cm-Sammenlign-Priser",
    label: "Otego silikone bagemåtte 40×60",
  },
  "OBH Nordica Easy Grind": {
    productId: "3503083",
    categoryId: "621",
    slugPath: "Kaffekvaerne/OBH-Nordica-Easy-Grind-GD4008S0-Sammenlign-Priser",
    label: "OBH Nordica Easy Grind",
  },
  "Kamille elektrisk krydderikværn": {
    productId: "3709182470",
    categoryId: "461",
    slugPath:
      "Koekkentilbehoer/Kamille-7061-Elektrisk-Krydderikvaern-Sammenlign-Priser",
    label: "Kamille 7061 elektrisk krydderikværn",
  },
  "Wellgro sylteglas skruelåg": {
    productId: "3630178499",
    categoryId: "461",
    slugPath:
      "Koekkentilbehoer/Wellgro-Sylteglas-Med-Skruelaag-400-ml-4-Pak-Roed-Koekkenbeholder-Sammenlign-Priser",
    label: "Wellgro sylteglas med skruelåg 400 ml",
  },
  "Steel Function syltetragt": {
    productId: "3311776282",
    categoryId: "461",
    slugPath:
      "Koekkentilbehoer/Steel-Function-Tragt-i-rustfrit-staal-OE-10.5-cm-Soelv-Sammenlign-Priser",
    label: "Steel Function ståltragt 10,5 cm",
  },
  "INF ståltragte": {
    productId: "3403396666",
    categoryId: "461",
    slugPath:
      "Koekkentilbehoer/INF-304-Rustfri-Staaltragte-Paafyldning-Flasker-3-Stoerrelse-3-Delt-Tragt-3stk-Sammenlign-Priser",
    label: "INF rustfri ståltragte, 3 stk.",
  },
  "Arebos konserveringsmaskine": {
    productId: "3402117717",
    categoryId: "249",
    slugPath:
      "Madkogere/Arebos-Automatisk-Konserveringsmaskine-28L-Thermostat-Sammenlign-Priser",
    label: "Arebos konserveringsmaskine 28 L",
  },
  "Weck henkogningsautomat": {
    productId: "3524429219",
    categoryId: "249",
    slugPath: "Madkogere/Weck-Einkochautomat-WAT-15-A-Emaille-Sammenlign-Priser",
    label: "Weck Einkochautomat WAT 15 A",
  },
  "Kenwood FDP22.130GY": {
    productId: "3203651298",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/Kenwood-FDP22.130GY-Sammenlign-Priser",
    label: "Kenwood FDP22.130GY",
  },
  "Ninja BN650EU": {
    productId: "3200041824",
    categoryId: "1244",
    slugPath: "Koekkenmaskiner-Foodprocessorer/Ninja-BN650EU-Sammenlign-Priser",
    label: "Ninja BN650EU",
  },
  "Wilfa FP1B-1000": {
    productId: "3207890285",
    categoryId: "1244",
    slugPath:
      "Koekkenmaskiner-Foodprocessorer/Wilfa-FP1B-1000-Sammenlign-Priser",
    label: "Wilfa FP1B-1000",
  },
  "Osti ostehøvl": {
    productId: "3201697448",
    categoryId: "461",
    label: "Osti ostehøvl",
  },
  "Boska ostehøvl": {
    productId: "3415748791",
    categoryId: "461",
    slugPath: "Koekkentilbehoer/Boska-Amigo-Kaesereibe-Reibe-Sammenlign-Priser",
    label: "Boska Amigo ostehøvl",
  },
  "Joseph Joseph JuiceMax": {
    productId: "3200181254",
    categoryId: "83",
    slugPath:
      "Juicere/Joseph-Joseph-JuiceMax-Dual-Action-Juicer-Sammenlign-Priser",
    label: "Joseph Joseph JuiceMax citruspresser",
  },
  "Hendi citruspresser": {
    productId: "3403373830",
    categoryId: "83",
    slugPath: "Juicere/Hendi-Citruspresser-Rustfrit-Staal-Sammenlign-Priser",
    label: "Hendi citruspresser i rustfrit stål",
  },
  "Frøken Jensens Kogebog": {
    productId: "3200443291",
    categoryId: "802",
    slugPath: "Boeger/Froeken-Jensens-Kogebog-(Indbundet)-Sammenlign-Priser",
    label: "Frøken Jensens Kogebog",
  },
  "Valdemarsro Aftensmad": {
    productId: "2001679690",
    categoryId: "802",
    slugPath: "Boeger/Valdemarsro-Aftensmad-(Indbundet-2019)-Sammenlign-Priser",
    label: "Valdemarsro – Aftensmad",
  },
  "Mummum nemme retter": {
    productId: "3205008798",
    categoryId: "802",
    slugPath:
      "Boeger/mummum-nemme-retter-paa-budget-(Indbundet-2023)-Sammenlign-Priser",
    label: "Mummum – nemme retter på budget",
  },
  "Hvad Spiser Koch'en": {
    productId: "3572201684",
    categoryId: "802",
    slugPath:
      "Boeger/Hvad-Spiser-Koch-en-Jesper-Koch-(Indbundet-2026)-Sammenlign-Priser",
    label: "Hvad Spiser Koch'en",
  },
  "Ottolenghi kogebog 1": {
    productId: "2000497097",
    categoryId: "802",
    slugPath: "Boeger/Ottolenghi-kogebog-1-(Indbundet-2017)-Sammenlign-Priser",
    label: "Ottolenghi – kogebog 1",
  },
};

/** Match frontmatter productName til PriceRunner-katalog (præcis eller præfiks). */
export function findPriceRunnerProduct(productName: string): {
  query: string;
  productId: string;
  categoryId: string;
  label: string;
  slugPath?: string;
} | null {
  const exact = PRICERUNNER_PRODUCTS[productName];
  if (exact) return { query: productName, ...exact };

  const entry = Object.entries(PRICERUNNER_PRODUCTS).find(
    ([query]) =>
      productName.startsWith(query) || query.startsWith(productName)
  );
  if (!entry) return null;
  return { query: entry[0], ...entry[1] };
}
