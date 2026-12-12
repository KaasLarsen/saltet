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
   */
  "meater-plus": "/affiliate/proshop/meater-plus.jpg",
  "meater-pro": "/affiliate/proshop/meater-pro.jpg",
  "meater-pro-duo": "/affiliate/proshop/meater-pro-duo.png",
  "ninja-woodfire": "/affiliate/proshop/ninja-woodfire.jpg",
  "ninja-woodfire-pro-xl": "/affiliate/proshop/ninja-woodfire-pro-xl.jpg",

  // KitchenOne — feed 79283/1862
  "kitchenone-instant-pot":
    "https://media.enad.io/20dccf88-6cf1-4912-a8a3-40dbcf6e8e0f/ygvdpXfuJEyL-instant-pot-duo-plus-trykkoger-81-112-3079-01-eu-65827-1.jpg?format=jpeg",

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

  // Kaffekoncept — feed 114884/4098
  "kaffekoncept-shop":
    "https://kaffekoncept.dk/media/catalog/product/8/0/80_1000.png",
  "kaffekoncept-80-gourmet":
    "https://kaffekoncept.dk/media/catalog/product/8/0/80_1000.png",
  "kaffekoncept-80-espresso":
    "https://kaffekoncept.dk/media/catalog/product/8/0/80_esp.png",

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
