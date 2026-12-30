/**
 * Produktbilleder fra Partner-ads feeds (`billedurl`).
 * Matchet manuelt til AFFILIATE_OFFERS via vareurl/produktnavn.
 * Hotlink til forhandler-CDN — kopier ikke lokalt (Partner-ads-anbefaling).
 *
 * PriceRunner-only grej (Lodge, Petromax, Weber, Ninja, Ooni, …) har intet
 * Partner-ads-feed her — dem viser vi uden billede indtil videre.
 */
export const AFFILIATE_FEED_IMAGES: Record<string, string> = {
  // Homeshop — feed 67428/1383
  "homeshop-airfryer":
    "https://cdn.homeshop.dk/357435-large_default/philips-na352-00-dual-basket-airfryer.jpg",
  "homeshop-smash-burger-jern":
    "https://cdn.homeshop.dk/374921-large_default/broil-king-smash-burger-jern.jpg",
  "homeshop-grillspartel-bred":
    "https://cdn.homeshop.dk/46159-large_default/broil-king-imperial-grillspartel-bred---64011.jpg",
  "homeshop-burger-palet":
    "https://cdn.homeshop.dk/387652-large_default/napoleon-plancha-burgerpalet-gatl015.jpg",

  /**
   * Proshop — feed 67757/1399.
   * CDN (`www.proshop.dk/Images/…`) giver 403 uden browser-UA, så billederne
   * er cached lokalt fra feedets billedurl (produkt-id i filnavnet).
   * Smeg MFF11 creme og CRISPi PRO havde tom billedurl i feedet; kortene
   * bruger anmeldelsens produktfoto af samme model.
   */
  "meater-plus": "/affiliate/proshop/meater-plus.jpg",
  "meater-pro": "/affiliate/proshop/meater-pro.jpg",
  "meater-pro-duo": "/affiliate/proshop/meater-pro-duo.png",
  "ninja-woodfire": "/affiliate/proshop/ninja-woodfire.jpg",
  "ninja-woodfire-pro-xl": "/affiliate/proshop/ninja-woodfire-pro-xl.jpg",
  "proshop-philips-ep2334": "/affiliate/proshop/proshop-philips-ep2334.jpg",
  "proshop-philips-ep3321": "/affiliate/proshop/proshop-philips-ep3321.jpg",
  "proshop-philips-ep5447": "/affiliate/proshop/proshop-philips-ep5447.jpg",
  "proshop-delonghi-magnifica-s": "/affiliate/proshop/proshop-delonghi-magnifica-s.jpg",
  "proshop-sage-barista-express": "/affiliate/proshop/proshop-sage-barista-express.jpg",
  "proshop-sage-barista-pro": "/affiliate/proshop/proshop-sage-barista-pro.jpg",
  "proshop-severin-sm-3585": "/affiliate/proshop/proshop-severin-sm-3585.jpg",
  "proshop-smeg-mff11": "/affiliate/proshop/proshop-smeg-mff11.jpg",
  "proshop-kenwood-chef-xl-kvl4100s":
    "/affiliate/proshop/proshop-kenwood-chef-xl-kvl4100s.jpg",
  "proshop-kitchenaid-artisan-5ksm125":
    "/affiliate/proshop/proshop-kitchenaid-artisan-5ksm125.jpg",
  "proshop-kitchenaid-artisan-5ksm175":
    "/affiliate/proshop/proshop-kitchenaid-artisan-5ksm175.jpg",
  "proshop-ninja-crispi-4-i-1": "/affiliate/proshop/proshop-ninja-crispi-4-i-1.jpg",
  "proshop-ninja-crispi-pro": "/affiliate/proshop/proshop-ninja-crispi-pro.jpg",
  "proshop-ninja-double-stack-xl":
    "/affiliate/proshop/proshop-ninja-double-stack-xl.jpg",
  "proshop-ninja-flexdrawer-af500":
    "/affiliate/proshop/proshop-ninja-flexdrawer-af500.jpg",
  "proshop-ninja-foodi-max-dual-zone-af400":
    "/affiliate/proshop/proshop-ninja-foodi-max-dual-zone-af400.jpg",
  "proshop-ninja-max-pro-af180": "/affiliate/proshop/proshop-ninja-max-pro-af180.jpg",
  "proshop-ninja-foodi-max-smartlid":
    "/affiliate/proshop/proshop-ninja-foodi-max-smartlid.jpg",
  "proshop-obh-nordica-easy-fry-mega":
    "/affiliate/proshop/proshop-obh-nordica-easy-fry-mega.jpg",
  "proshop-cosori-dual-blaze-twinfry":
    "/affiliate/proshop/proshop-cosori-dual-blaze-twinfry.jpg",
  "proshop-ooni-koda-12": "/affiliate/proshop/proshop-ooni-koda-12.jpg",
  "proshop-philips-hd9880-combi-7000":
    "/affiliate/proshop/proshop-philips-hd9880-combi-7000.jpg",
  "proshop-philips-na352-dual-basket":
    "/affiliate/proshop/proshop-philips-na352-dual-basket.jpg",
  "proshop-philips-na555-dual-basket":
    "/affiliate/proshop/proshop-philips-na555-dual-basket.jpg",
  "proshop-taurus-steak-max-2600":
    "/affiliate/proshop/proshop-taurus-steak-max-2600.jpg",
  "proshop-tefal-dual-easy-fry-ey901n":
    "/affiliate/proshop/proshop-tefal-dual-easy-fry-ey901n.jpg",
  "proshop-tefal-easy-fry-grill-precision-ey5058":
    "/affiliate/proshop/proshop-tefal-easy-fry-grill-precision-ey5058.jpg",
  "proshop-tefal-secure-5-neo": "/affiliate/proshop/proshop-tefal-secure-5-neo.jpg",
  "proshop-xiaomi-smart-air-fryer-65l":
    "/affiliate/proshop/proshop-xiaomi-smart-air-fryer-65l.jpg",

  // KitchenOne — feed 79283/1862
  "kitchenone-instant-pot":
    "https://media.enad.io/20dccf88-6cf1-4912-a8a3-40dbcf6e8e0f/ygvdpXfuJEyL-instant-pot-duo-plus-trykkoger-81-112-3079-01-eu-65827-1.jpg?format=jpeg",
  "kitchenone-ninja-blast":
    "https://media.enad.io/20dccf88-6cf1-4912-a8a3-40dbcf6e8e0f/wyIBIa-71014_1.jpg?format=jpeg",
  "kitchenone-ninja-detect-pro":
    "https://media.enad.io/20dccf88-6cf1-4912-a8a3-40dbcf6e8e0f/kCZIyI-71017_1.jpg?format=jpeg",
  "kitchenone-nutribullet-power-core":
    "https://media.enad.io/20dccf88-6cf1-4912-a8a3-40dbcf6e8e0f/84163-1.jpg?format=jpeg",

  // Boligcenter — feed 106581/3324
  "boligcenter-stegepande":
    "https://cdn.ecdn.dk/boligcenter/img/p/7/6/9/7/7/5/769775.jpg",
  "boligcenter-stoebjernsgryde":
    "https://cdn.ecdn.dk/boligcenter/img/p/6/0/3/2/3/9/3/6032393.jpg",
  "boligcenter-gryder":
    "https://cdn.ecdn.dk/boligcenter/img/p/6/0/3/2/3/9/3/6032393.jpg",
  "boligcenter-saucegryde":
    "https://cdn.ecdn.dk/boligcenter/img/p/1/1/6/3/6/0/0/9/11636009.jpg",

  // Fredstone — feed 109359/3559
  fredstone:
    "https://shop91320.sfstatic.io/upload_dir/shop/20251012_7576_Original-ratio_1920x1440_U_100-2.jpg",
  "fredstone-bagesten":
    "https://shop91320.sfstatic.io/upload_dir/shop/20251012_7571_Original-ratio_1920x1440_U_100-2.jpg",

  // Rito — feed 30371/218
  "rito-sylteglas": "https://assets1.rito.link/194288-rito_product/194288.jpg",

  // DH Wines — feed 108173/3461
  "dh-wines-hvid":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Simonsig-Chenin-Blanc.jpg?v=1754387339",
  "dh-wines-rood":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/quinta-sebastiao-syrah-tinta-roriz-2021-816937.jpg?v=1779433030",
  "dh-wines":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Simonsig-Chenin-Blanc.jpg?v=1754387339",
  "dh-la-villette-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/la-villette-pinot-noir-2022-379039.jpg?v=1779433552",
  "dh-casali-barbera":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Casali-del-Barone-Barbera-150_1-Piemonte-2024.jpg?v=1758011628",
  "dh-promesse-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Promesse-Pinot-Noir.jpg?v=1754402175",
  "dh-vina-marro-rioja":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Vina-Marro.jpg?v=1769449456",
  "dh-gsm-villette":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/gsm-maison-de-la-villette-2022-941697.jpg?v=1779434370",
  "dh-paul-jaboulet":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/paul-jaboulet-parallele-45-2023-oko-801509.jpg?v=1779433442",
  "dh-cava-vega-brut":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Vega-Medien-Cava-brut.jpg?v=1751275105",
  "dh-simonsig-vonkel":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Simonsig-Kaapse-Vonkel-Brut-Stellenbosch-2023.jpg?v=1777029013",
  "dh-lormarins-brut":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/anthonij-rupert-lormarins-brut-classique-710225.png?v=1779433033",
  "dh-cremant-bourgogne":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/cremant-de-bourgogne-brut-cave-de-bissey-365022.jpg?v=1779433796",
  "dh-yves-loison-champagne":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/yves-loison-champagne-clovis-brut-118493.jpg?v=1779433275",
  "johnsen-moulin-deole":
    "https://www.johnsenwine.dk/wp-content/uploads/2026/09/Cotes-du-Rhone-Grande-Reserve-Marquis-Moulin-dEole-2024.png",
  "lauridsen-bourgogne-pinot":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/pinot.webp?v=1765398614",
  "winther-oriol-cava":
    "https://winthervin.dk/wp-content/uploads/2021/03/Oriol_Rosse_Cava_Brut_winthervin.png",
  "dh-montes-cabernet":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Montes.jpg?v=1783067986",
  "dh-vinaria-malbec":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Vinaria-Vale-Malbec.jpg?v=1755361665",
  "dh-protea-shiraz":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Protea-Shiraz-2023.jpg?v=1786354727",
  "dh-paradise-chardonnay":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/paradise-valley-chardonnay-unwooded-2023-919053.jpg?v=1779432460",
  "dh-reinisch-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Johanneshof-Reinisch-2023-Pinot-Noir_-Thermenregion_-Oestrig-OeKO.jpg?v=1775220559",
  "dh-mount-fishtail-sb":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Mount-Fishtail-2025.jpg?v=1778485416",
  "dh-scout-riesling":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Scout-Riesling.jpg?v=1752077735",
  "dh-trottieres-chenin":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Henin.jpg?v=1769177297",
  "dh-salcheto-chianti":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Salcheto-Chianti.jpg?v=1793963229",
  "dh-vinosia-primitivo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Primitivo2004.jpg?v=1773760534",
  "dh-prato-barbera":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Prato-DOro.jpg?v=1765372012",
  "johnsen-ste-michelle-cab":
    "https://www.johnsenwine.dk/wp-content/uploads/2021/10/Chateau-Michelle-Cabernet-Sauvignon-Limited-Edition.png",
  "johnsen-hors-norme-sb":
    "https://www.johnsenwine.dk/wp-content/uploads/2026/07/2024-Sauvignon-Blanc-Hors-Norme-IGP-Loire-Domaine-Steve-Millet.png",
  "buus-aime-riesling":
    "https://buusvine.dk/wp-content/uploads/2026/09/aime-stentz-riesling-2024-7077.png",
  "buus-spinosa-chianti":
    "https://buusvine.dk/wp-content/uploads/2026/09/la-spinosa-chianti-colli-fiorentini-2023-10860.png",
  "dh-son-prim-merlot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Son-Prim-Merlot.jpg?v=1779173626",
  "dh-lapierre-beaujolais":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Le-Beaujolais-2023.jpg?v=1756806937",
  "dh-abbotts-languedoc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Languedoc-Rouge-2023.jpg?v=1776253474",
  "dh-reinisch-zweigelt":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Ried-Frauenfeld.jpg?v=1778762932",
  "dh-pacalet-fleurie":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Fleurie-2024.jpg?v=1756902816",
  "dh-pio-cesare-dolcetto":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/pio-cesare-dolcetto-dalba-2022-piemonte-334812.jpg?v=1779432467",
  "dh-echeverria-syrah":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/2018-SYRAH-GRAN-RESERVA.jpg?v=1762412100",
  "dh-gabriaux-medoc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/chateau-les-gabriaux-medoc-uden-aargang.png?v=1795009742",
  "dh-borsao-berola":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/bodegas-borsao-berola-2018-432241.jpg?v=1779431856",
  "dh-scout-zinfandel":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/ancient-bush-vine-zinfandel-mokelumne-river-scout-2023-745938.jpg?v=1779433187",
  "dh-volpe-primitivo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Uno-Primitivo-20224.jpg?v=1759489774",
  "dh-nielsen-dolcetto":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/1-Primogenito.jpg?v=1789547243",
  "dh-alma-chianti":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Alma-2024.jpg?v=1789553892",
  "dh-coste-montepulciano":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Coste-di-moro.jpg?v=1754401346",
  "dh-faliero-nebbiolo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Faliero-Langhe-Nebbiolo-2022.jpg?v=1758198079",
  "dh-notton-chablis":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Notton-Chablis.jpg?v=1752227039",
  "dh-hubert-beck-pb":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/PINOT-BLANC-Alsace_-Hubert-Beck-2023.jpg?v=1752245917",
  "dh-geils-chardonnay":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/geils-chardonnay-2023-trocken-weingut-geils-rheinhessen-770522.jpg?v=1747774637",
  "dh-attis-albarino":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/attis-albarino-de-la-mar-el-mero-2023-592010.jpg?v=1779434048",
  "dh-valdecuevas-verdejo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Verdejo-Valdecuevas-hvid.jpg?v=1768708638",
  "dh-anadigna-sobre-lias":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/bodegas-anadigna-sobre-lias-albarino-2023-711404.jpg?v=1779434111",
  "johnsen-jadot-beaujolais":
    "https://www.johnsenwine.dk/wp-content/uploads/2021/07/Louis-Jadot-Beaujolais-1.png",
  "johnsen-chablis-delaroche":
    "https://www.johnsenwine.dk/wp-content/uploads/2026/04/delaroche.jpg",
  "buus-corsini-dolcetto":
    "https://buusvine.dk/wp-content/uploads/2022/09/DOLCETTO.png",
  "buus-corsini-nebbiolo":
    "https://buusvine.dk/wp-content/uploads/2026/11/nebbiolo.png",
  "lauridsen-muscadet":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/7BxsvPJgYpfgtwryaaHosB.jpg?v=1793126960",
  "winther-colombe-castillon":
    "https://winthervin.dk/wp-content/uploads/2023/05/Design-uden-navn-4.png",
  "winther-hillside-zinfandel":
    "https://winthervin.dk/wp-content/uploads/2020/02/hillside_blacklabel_zinfandel_winthervin-1.png",
  "dh-soft-south-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/soft-south-silky-crush-pinot-noir.png?v=1795091736",
  "dh-geils-spatburgunder":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/weingut-geils-spatburgunder-2022-trocken-rheinhessen-496850.jpg?v=1747774637",
  "dh-mille-grignolino":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/mille-vite-piemonte-grignolino-doc-2021-345951.jpg?v=1779432659",
  "dh-barberis-barbera":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Barberis-Barbera-d_Asti-DOCG-2020.jpg?v=1772128589",
  "dh-neil-ellis-cinsault":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/cinsault-short-left-neil-ellis-2021-746269.jpg?v=1779432965",
  "dh-puppu-nerello":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Puppu-2024.jpg?v=1775665969",
  "dh-beyerskloof-pinotage":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Beyerskloof-Pinotage-2024.jpg?v=1758097847",
  "dh-sud-negroamaro":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/SUD-Negroamaro.jpg?v=1781773309",
  "dh-cellier-cdr":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/cellier-des-princes-red-main.png?v=1796394498",
  "dh-haut-blanville-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/haut-blanville-grande-reserve-pinot-noir-2021-142658.jpg?v=1779432216",
  "dh-sugar-mill-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/sugar-mill-pinot-noir-wilson-vineyard-clarksburg-scout-2023-281518.jpg?v=1779433186",
  "dh-vengore-barbera":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Campolungo.jpg?v=1793801305",
  "dh-geils-riesling":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/geils-riesling-2023-trocken-weingut-geils-rheinhessen-171596.jpg?v=1747774636",
  "dh-doce-lunas":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/el-grillo-y-la-luna-12-lunas-tinto-2020-635512.jpg?v=1779434044",
  "dh-atalaya-laya":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Atalaya-Laya-2023.jpg?v=1772612350",
  "buus-macon-mancey":
    "https://buusvine.dk/wp-content/uploads/2026/09/les-vignerons-de-mancey-m-con-mancey-rouge-2022-10712.jpg",
  "buus-sopra-barbera":
    "https://buusvine.dk/wp-content/uploads/2026/09/sopra-berruti-barbera-d-asti-docg-2019-7114.png",
  "lauridsen-samorens":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/coterhone.webp?v=1765395358",
  "johnsen-esterhazy-pinot":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/06/pn.jpg?media=1796987199",
  "lauridsen-saint-amour":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/J3L76s3SEETFTgZdKqSoLP.jpg?v=1793126978",
  "dh-musa-primitivo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/musa-rocca-antica-med-glas.png?v=1795094716",
  "dh-juan-gil":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/juan-gil-silver-label-2019-512313.jpg?v=1779432710",
  "dh-zeni-ripasso":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Zeni-Ripasso-Valpolicella-Superiore-2023_111aea43-9de9-43f8-937b-aa435bd17c09.jpg?v=1758011392",
  "dh-talo-primitivo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/primitivo-di-manduria-talo-doc-san-marzano-vini-2022-912109.jpg?v=1779433558",
  "dh-paralupi":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/varvaglione-paralupi-appassimento-2022-212277.jpg?v=1779434022",
  "dh-arakoon-gutsy":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Big-fat-Gutsy.jpg?v=1795080662",
  "dh-metayage-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Metayage-Pinot-Noir-2022.jpg?v=1759491014",
  "dh-pierrond-villages":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Cotes-du-Rhone-Villages.jpg?v=1759136639",
  "dh-ontanon-rioja":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Ontanon-Crianza-2021_40328b7f-89a2-4d68-b2c7-64e018a4fbc5.jpg?v=1772468153",
  "dh-odon-crianza":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/senoro-de-odon-crianza-2020-376363.jpg?v=1779433209",
  "dh-orphica-monastrell":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/La-Orphica-Monastrell.jpg?v=1772611743",
  "dh-rosso-passo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Rosso-Passo-2024.jpg?v=1775909126",
  "dh-luli-primitivo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/masca-del-tacco-luli-primitivo-limited-edition-2021-558626.jpg?v=1779432722",
  "dh-talo-negroamaro":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/talo-negroamaro-2022-feudi-di-san-marzano-900979.jpg?v=1779434012",
  "dh-immortalis-monastrell":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Immortalis-Monastrell-2021.jpg?v=1758709822",
  "lauridsen-sartori-ripasso":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/Santori.webp?v=1765399809",
  "lauridsen-immortalis-priorat":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/products/Immortalispriorat_720x_e5607652-8d64-4772-9afe-7cbfeebb4323.jpg?v=1680090044",
  "johnsen-chapoutier-belleruche":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/11/chapoutier-belleruche-cotes-du-rhone-rouge.jpg",
  "lauridsen-senda":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/BodegaPagoAylesSendadeLenadoresVinodePago.jpg?v=1708618280",
  "buus-amormio-barbera":
    "https://buusvine.dk/wp-content/uploads/2026/09/antonio-bellicoso-barbera-d-asti-docg-amormio-2021-8321.png",
  "dh-klein-constantia-sb":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Klein-Constantia-Sauvignon-Blanc-2022.jpg?v=1758711688",
  "dh-manz-riesling":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Manz-mineralgestein.jpg?v=1752221957",
  "dh-pesau-gruner":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/pesau2024-main.png?v=1796814070",
  "dh-patrice-chablis":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/christophe-patrice-chablis-2023-802672.png?v=1779433267",
  "dh-latour-macon":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Louis-Latour-Grand-Ardeche.jpg?v=1754479866",
  "dh-geils-grauburgunder":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/geils-grauer-burgunder-2023-trocken-weingut-geils-rheinhessen-164288.jpg?v=1779434379",
  "dh-fontenille-blanc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/chateau-de-fontenille-entres-deux-mers-2023-419197.jpg?v=1779433772",
  "dh-jaboulet-blanc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/parallele-45-blanc-2023-cotes-de-rhone-paul-jaboulet-oko-562977.jpg?v=1779432675",
  "dh-kuentz-pinot-blanc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Kuentz-Bas-Pinot-Blanc-2019.jpg?v=1778830157",
  "dh-schaefer-riesling":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Karl-Schaefer-Riesling-2024.jpg?v=1788253817",
  "dh-txakoli":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Uno.jpg?v=1772124770",
  "dh-saint-bris":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Saint-Bris-2022.jpg?v=1754588933",
  "dh-finlayson-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/david-finlayson-pinot-noir-2022-173207.jpg?v=1779432000",
  "dh-echeverria-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/2020-PINOT-NOIR-GRAN-RESERVA.jpg?v=1762412433",
  "dh-recas-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Solevari-2023.jpg?v=1760620763",
  "lauridsen-wild-pig-sb":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/V5uECCiKtQKkRm5gVV2tj8.png?v=1793126956",
  "lauridsen-macon-villages":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/qM49eofYmNkc2UUhs2EzqX.jpg?v=1793126981",
  "lauridsen-giennois":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/HNfqV6gmXUtExf29U8oRWP.jpg?v=1793126961",
  "lauridsen-wild-pig-chardonnay":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/HBbYtv6tpqG8AjTKoXgzbQ.png?v=1793126958",
  "lauridsen-oh01-pinot":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/pino.jpg?v=1738782601",
  "dh-beck-gewurz":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/hubert-beck-gewurztraminer-main-uden-aargang.png?v=1796913732",
  "dh-simonsig-gewurz":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/simonsig-gewurtztraminer-2022-stellenbosch-591119.jpg?v=1779433045",
  "dh-kendall-riesling":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/kendall-jackson-riesling-2022-vintners-reserve-914126.jpg?v=1779433695",
  "dh-sofia-giro":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/sofia-canizares-giro-uden-aargang.png?v=1795039268",
  "dh-trenza-monastrell":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/trenza-la-nymphina-monastrell-2020-490160.jpg?v=1779432666",
  "dh-secateurs":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/badenhorst-secateurs-red-blend-2018-615198.jpg?v=1779431841",
  "dh-kaltern-sb":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Kaltern-Sauvignon.jpg?v=1784296658",
  "dh-kaltern-riesling":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Kaltern-Riesling.jpg?v=1784296245",
  "dh-latour-aligote":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/louis-latour-bourgogne-aligote-2022-863993.jpg?v=1779433398",
  "dh-soave":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/ilatium-morini-le-calle-soave-2023-332595.jpg?v=1779434286",
  "dh-nobu-pecorino":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/nobu-1830-pecorino-2023-931406.jpg?v=1779434017",
  "dh-passi-reali":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/passione-natura-passi-reali-oko-rosso-2022-436625.jpg?v=1779432461",
  "dh-beck-pinot-gris":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Hubert-Beck-Pinot-Gris-2022.jpg?v=1772211218",
  "dh-mille-chardonnay":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/mille-vite-piemonte-chardonnay-doc-2022-555126.jpg?v=1751019296",
  "dh-nielsen-bianco":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/5-Monferrato.jpg?v=1789483329",
  "johnsen-k-white":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/12/k-white-kellerei-kaltern-alto-adige-v2.jpg?media=1796987199",
  "lauridsen-bourgogne-chardonnay":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/pDArHQKj9o3AQLrPmUsxci.png?v=1793126980",
  "lauridsen-bardolino-rose":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/BardolinoChiarettoDOCClassico.jpg?v=1682688501",
  "lauridsen-filebasse":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/fyWsbnRZKCfpMvozDdXzsb.jpg?v=1793126988",
  "lauridsen-american-wings":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/americanwing.webp?v=1769773232",
  "dh-celtis":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Domaine-des-Celtis-Rouge.jpg?v=1771423742",
  "dh-vacqueyras":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Vacqueyras.jpg?v=1793975377",
  "dh-plan-de-dieu":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Cotes-du-Rhone-Villages-_Plan-de-Dieu_-2021.jpg?v=1758657756",
  "dh-van-volxem":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Van-Volxem-Riesling-Trocken.jpg?v=1754482751",
  "dh-lenotti-pinot-grigio":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Lenotti-Pinot-Grigio.jpg?v=1769505185",
  "dh-barberis-superiore":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Barberis-Barbera-d_Asti-DOCG-Superiore-2019.jpg?v=1772128948",
  "dh-finlayson-cab":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/edgebaston-david-finlayson-cabernet-sauvignon-2021-557115.jpg?v=1779433275",
  "dh-kadette":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/kanonkop-kadette-cape-blend-2020-308120.jpg?v=1779432838",
  "dh-gayere":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/domaine-de-la-gayere-rasteau-le-clos-danais-et-adrien-2018-rouge-867789.jpg?v=1779432086",
  "dh-misty-cove":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/pinot-noir-oko-marlborough-misty-cove-wines-2020-136331.jpg?v=1779432955",
  "dh-ressia-barbera":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/ressia-barbera-dalba-doc-2022-117329.jpg?v=1779432605",
  "dh-vengore-nebbiolo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Belgardo.jpg?v=1793797788",
  "dh-rapaura-pinot":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Rapaura-Pinot-Noir-Valley.jpg?v=1753343915",
  "dh-coussan":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/coussan-le-jardin-rouge-2020-449449.png?v=1779433039",
  "dh-cetto-nebbiolo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/L.A.CETTO-Nebbiolo-Private-Reserve-2019.jpg?v=1758014314",
  "johnsen-guigal-cdr":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/01/guigal.png?media=1796987199",
  "johnsen-dr-loosen":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/05/loosen.jpg?media=1796987199",
  "johnsen-deloach-pinot":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/03/80591324-1.webp?media=1796987199",
  "lauridsen-moulin-a-vent":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/7Y5XCku7w7sWyAMYfWq3pd.jpg?v=1793126967",
  "lauridsen-morgon":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/6PrKkaUiwnjBD6UAo8sqxJ.jpg?v=1793126966",
  "dh-salceda":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Vina-Salceda-Ceianza.jpg?v=1755360233",
  "dh-funkstille":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Funkstill.jpg?v=1783518097",
  "dh-jurtschitsch":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Gruner-Veltliner-1-ltr.jpg?v=1778084623",
  "dh-muga-blanco":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/muga-blanco-rioja-2023-729255.jpg?v=1779433888",
  "dh-barbuntin":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/quinta-de-couselo-barbuntin-albarino-2021-415606.jpg?v=1779432482",
  "dh-el-abuelo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/el-abuelo-reserva-2019-742602.jpg?v=1779433175",
  "dh-neil-ellis-wc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/products/neil-ellis-west-coast-sauvignon-blanc-2024-108907.jpg?v=1779432449",
  "dh-moonboy":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/moonboy-chardonnay-eco-2022-755241.jpg?v=1779432964",
  "dh-arneis":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Sandrome-Terre-Alfieri.jpg?v=1793796678",
  "dh-scout-nebbiolo":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Scout-Nebbiolo.jpg?v=1765899337",
  "dh-rieger-bdn":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/Rieger-Pinot-Noir.jpg?v=1753797000",
  "dh-vriesenhof":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/vriesenhof-pinotage-2017-937809.jpg?v=1779433183",
  "dh-fudre":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/bodegas-anadigna-fudre-albarino-2021-796923.jpg?v=1779434055",
  "dh-duas-quintas":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/RP-Douro-2023.jpg?v=1762877724",
  "dh-cellier-blanc":
    "https://cdn.shopify.com/s/files/1/0816/5435/0170/files/cellier-des-princes-white-main.png?v=1796394498",
  "johnsen-ondarre":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/07/ogran.jpg?media=1796987199",
  "johnsen-cinco-islas":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2026/01/58371124-1.jpeg?media=1796987199",
  "johnsen-delaunay-pinot":
    "https://www-static.johnsenwine.dk/wp-content/uploads/2025/12/0360661-0x5f-delaunay-0x5f-pinot-0x5f-noir-0x5f-septembre-1713206213384.jpeg?media=1796987199",
  "lauridsen-camparnaud":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/camparnaud_provence_prestige_1.webp?v=1764343882",
  "lauridsen-immortalis-albarino":
    "https://cdn.shopify.com/s/files/1/0712/8101/7152/files/3064936-2022.w1200.webp?v=1693494754",

  // Sablen.dk — ingen Partner-ads-feed; lokal banner + Shopify CDN
  sablen: "/affiliate/sablen/banner-110928.png",
  "sablen-champagnesabler":
    "https://sablen.dk/cdn/shop/files/shutterstocksmall_b1555b35-1528-4fe2-a5a8-af8d61bd9d17.png?crop=center&height=1200&v=1777439120&width=1200",

  // Økologisk-Supermarked — feed 99972/2863
  "oko-hvedemel":
    "https://www.okologisk-supermarked.dk/images/produkter/1467.jpg",
  "oko-olivenolie":
    "https://www.okologisk-supermarked.dk/images/produkter/10603.jpg",
  "okologisk-supermarked":
    "https://www.okologisk-supermarked.dk/images/produkter/1467.jpg",
  "oko-plantforce":
    "https://www.okologisk-supermarked.dk/images/produkter/12063.jpg",
  "oko-hamp-protein":
    "https://www.okologisk-supermarked.dk/images/produkter/12226.jpg",

  // Med24 — feed 42807/522
  "med24-whey":
    "https://www.med24.dk/imgsrv/2025-01-28/22103722/1/bodylab-whey-100-vanilla-milkshake-400-g-85849.jpg?c=IOCAei",
  "med24-elektrolytter":
    "https://www.med24.dk/imgsrv/2026-02-26/26010462/1/natur-drogeriet-elektrolytter-100-ml-4161.jpg?c=Irw6rL",

  // Muscle Supplements DK — feed 117096/4337
  "ms-whey-vanilla":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Nutrend-Whey-Core-Vanilla-900g.webp",
  "ms-whey-neutral":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Nutrend-Whey-Core-Unflavoured-900g.jpg",
  "ms-casein":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Applied-Nutrition-100-Casein-Protein-Vanilla-Cream-900g.jpg",
  "ms-kollagen":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Applied-Nutrition-Collagen-Peptides-Unflavoured-300g.jpg",
  "ms-plant-vanilla":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Allnutrition-Vegan-Protein-Vanilla-500g.jpg",
  "med24-casein":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Applied-Nutrition-100-Casein-Protein-Vanilla-Cream-900g.jpg",
  "helsebixen-kollagen":
    "https://musclesupplements.dk/wp-content/uploads/2026/06/Applied-Nutrition-Collagen-Peptides-Unflavoured-300g.jpg",

  // Helsebixen — feed 28715/181
  "helsebixen-mct":
    "https://cdn.helsebixen.dk/cdn-cgi/image/width=1600,format=auto/public/media/8c/45/af/1779364677/123321_p.png",
  "helsebixen-elektrolyt":
    "https://cdn.helsebixen.dk/cdn-cgi/image/width=1600,format=auto/public/media/b8/1b/15/1780519711/124731_p.png",

  // Øko — bage-alternativer (genbrug mel-thumb indtil feed-SKU)
  "oko-bage-alternativer":
    "https://www.okologisk-supermarked.dk/images/produkter/10603.jpg",

  // Freehand Coffee Club — feed 106500/3312
  "freehand-buono":
    "https://cdn.shopify.com/s/files/1/0775/6765/6264/files/freehandbuonokaffebonner.webp?v=1775647250",
  "freehand-firmly":
    "https://cdn.shopify.com/s/files/1/0775/6765/6264/files/firmly1kg.webp?v=1695283729",
  "freehand-gently":
    "https://cdn.shopify.com/s/files/1/0775/6765/6264/products/gently1kg.webp?v=1695284018",

  // Matchacha — feed 112117/3795
  "matchacha-ceremonial-30g":
    "https://cdn.shopify.com/s/files/1/0634/4851/4787/files/30g_matcha.jpg?v=1764685343",
  "matchacha-ceremonial-50g":
    "https://cdn.shopify.com/s/files/1/0634/4851/4787/files/50g_matcha_fra_matchacha.jpg?v=1764080859",
  "matchacha-begynder-saet":
    "https://cdn.shopify.com/s/files/1/0634/4851/4787/files/begyndersaet_matcha_0c7c9601-2254-4cda-80c4-582991b11738.jpg?v=1764075575",

  // Espresso Tools — feed 118105/4449
  "espresso-tools-barista-saet":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/Gemini_Generated_Image_l2w2u0l2w2u0l2w2.png?v=1762006750",
  "espresso-tools-portafilter-sage-54":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/products/IMG_8810.jpg?v=1687090024",
  "espresso-tools-kaffevaegt":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/kaffevaegt-packshot-1.jpg?v=1795264987",
  "espresso-tools-maelkekande":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/IMG_2142_5c7143e4-b21b-478a-b833-b9684f7d0299.jpg?v=1703019218",
  "espresso-tools-knockbox":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/IMG_2141.jpg?v=1703018039",
  "espresso-tools-doseringsring-sage":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/IMG_5183.jpg?v=1762026602",
  "espresso-tools-vandfilter-sage":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/4_styk.png?v=1758978561",
  "espresso-tools-blindfilter-54":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/hf_20260806_172852_1ef71673-c7fd-4c00-856e-fbdd9654c905.png?v=1786355694",
  "espresso-tools-pour-over":
    "https://cdn.shopify.com/s/files/1/0691/6004/2778/files/IMG_7780.jpg?v=1762010231",

  // Kaffekoncept — feed 114884/4098
  "kaffekoncept-shop":
    "https://kaffekoncept.dk/media/catalog/product/8/0/80_1000.png",
  "kaffekoncept-80-gourmet":
    "https://kaffekoncept.dk/media/catalog/product/8/0/80_1000.png",
  "kaffekoncept-80-espresso":
    "https://kaffekoncept.dk/media/catalog/product/8/0/80_esp.png",

  // Beer Me — feed 74625/1666
  "beer-me":
    "https://cdn-main.ideal.shop/images/by_hash/07ee285b144628835e7351bd78a76b16567e7e096cb30ca7782a08a6e47f96be/500-0/6blandede.jpg",
  "beer-me-moerk":
    "https://cdn-main.ideal.shop/images/by_hash/dd1054f3fac42e317fda0790288f3eea27ad95a7ca3036626d35a3999dfe85c6/500-0/estoniaporter.jpg",
  "beer-me-lys":
    "https://cdn-main.ideal.shop/images/by_hash/8740a645b77b603ee8b82d11a1eb12694c894b8b9c46a4d2f7382058fb7fdccd/500-0/tenpilsjpg.jpg",

  // Kaffepro — Adtraction feed pfid=2557
  kaffepro:
    "https://cdn.shopify.com/s/files/1/0273/6491/7331/files/KaffeproGoldenHarvest-1kgKaffebonner.jpg?v=1732117091",
  "kaffepro-golden-harvest":
    "https://cdn.shopify.com/s/files/1/0273/6491/7331/files/KaffeproGoldenHarvest-1kgKaffebonner.jpg?v=1732117091",
  "kaffepro-morning-bloom":
    "https://cdn.shopify.com/s/files/1/0273/6491/7331/files/KaffeproMorningBloom-1kgKaffebonner.jpg?v=1732117244",
  "kaffepro-nordic-dawn":
    "https://cdn.shopify.com/s/files/1/0273/6491/7331/files/Kaffepro_Nordic_Dusk_-_500g_Kaffebonner_side.jpg?v=1792506940",
};
