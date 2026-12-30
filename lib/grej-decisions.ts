/**
 * Beslutningstræer til grej-valg — hvert leaf lander i en PriceRunner-query
 * der findes i PRICERUNNER_PRODUCTS.
 */

export type GrejDecisionId =
  | "airfryer"
  | "stoebjernspande"
  | "trykkoger"
  | "plancha"
  | "pizzaovn"
  | "stegetermometer"
  | "gasgrill"
  | "sousvide"
  | "kaffe"
  | "dehydrator"
  | "fermentering"
  | "palaegsmaskine"
  | "vakuumpakker"
  | "koedhakker"
  | "stoebjernsgryde"
  | "stavblender"
  | "blender"
  | "maelkeskummer"
  | "kulgrill"
  | "bagestaal"
  | "roeremaskine"
  | "koldroegning"
  | "ismaskine"
  | "mandolin"
  | "rotisseri";

export interface DecisionChoice {
  id: string;
  label: string;
  hint?: string;
  /** Næste step-id, eller outcome-id hvis dette er sidste valg. */
  nextStepId?: string;
  outcomeId?: string;
}

export interface DecisionStep {
  id: string;
  question: string;
  choices: DecisionChoice[];
}

export interface DecisionOutcome {
  id: string;
  title: string;
  summary: string;
  buy: string;
  skip: string;
  query: string;
  label: string;
  guideHref: string;
  guideLabel: string;
}

export interface GrejDecisionConfig {
  id: GrejDecisionId;
  title: string;
  intro: string;
  startStepId: string;
  steps: DecisionStep[];
  outcomes: DecisionOutcome[];
}

const AIRFRYER: GrejDecisionConfig = {
  id: "airfryer",
  title: "Vælg din airfryer",
  intro: "To hurtige spørgsmål. Så får du ét konkret bud — med aktuelle priser.",
  startStepId: "household",
  steps: [
    {
      id: "household",
      question: "Hvor mange spiser I typisk?",
      choices: [
        {
          id: "solo",
          label: "1–2 personer",
          hint: "Lille bord, én kurv er nok",
          nextStepId: "solo-need",
        },
        {
          id: "family",
          label: "3+ / familie",
          hint: "Sides + hovedret samme aften",
          nextStepId: "family-need",
        },
      ],
    },
    {
      id: "solo-need",
      question: "Hvad er vigtigst for jer?",
      choices: [
        {
          id: "compact",
          label: "Kompakt og billig",
          hint: "Fylder mindst muligt",
          outcomeId: "cosori",
        },
        {
          id: "everyday",
          label: "Hverdag uden pis",
          hint: "Kendt brand, én kurv",
          outcomeId: "philips",
        },
      ],
    },
    {
      id: "family-need",
      question: "Skal I stege to ting samtidigt?",
      choices: [
        {
          id: "dual",
          label: "Ja — to faste skuffer",
          hint: "Pommes + kylling, Smart Finish",
          outcomeId: "ninja-dual",
        },
        {
          id: "flex",
          label: "Nogle gange ét stort stykke",
          hint: "Hel kylling eller to zoner",
          outcomeId: "ninja-flex",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "cosori",
      title: "Cosori Pro LE 4,7 L",
      summary:
        "Lille bord, 1–2 personer, stadig nok til en portion fritter. Skip dual-zone-prisen hvis I alligevel kun fylder én kurv.",
      buy: "I er 1–2, bordet er smalt, og I vil have sprødhed uden at købe 9 L I ikke har plads til.",
      skip: "I laver ofte to retter samtidigt, eller I er en familie på 4 med sides.",
      query: "Cosori Pro LE 4.7L",
      label: "Cosori Pro LE 4,7 L",
      guideHref: "/grej/bedste-airfryer",
      guideLabel: "Hele airfryer-guiden",
    },
    {
      id: "philips",
      title: "Philips 2000 Series NA230",
      summary:
        "Én kurv, kendt brand, nok liter til hverdag uden dual-zone-præmie. Du betaler for fornuftig cirkulation — ikke app-teater.",
      buy: "I vil have et forudsigeligt single-basket-valg til hverdagspommes og genopvarmning.",
      skip: "I har brug for to zoner, eller I vil have den absolut billigste kompakte.",
      query: "Philips Airfryer 2000 Series NA230",
      label: "Philips 2000 Series NA230",
      guideHref: "/grej/bedste-airfryer",
      guideLabel: "Hele airfryer-guiden",
    },
    {
      id: "ninja-dual",
      title: "Ninja Foodi Max Dual Zone AF400",
      summary:
        "To faste skuffer. Pommes i den ene, kylling i den anden, Smart Finish så det lander samtidigt.",
      buy: "Familien laver to ting samtidigt, og I vil have det færdigt på samme tidspunkt.",
      skip: "I steger oftere ét stort stykke (hel kylling) end to parallelle retter.",
      query: "Ninja Foodi Max Dual Zone AF400",
      label: "Ninja Foodi Max Dual Zone AF400",
      guideHref: "/grej/bedste-airfryer",
      guideLabel: "Hele airfryer-guiden",
    },
    {
      id: "ninja-flex",
      title: "Ninja FlexDrawer AF500",
      summary:
        "MegaZone når du steger ét stort stykke — skillevæg når du vil have to zoner. Til dem der skifter i samme uge.",
      buy: "I skifter mellem «hel kylling» og «to retter» og vil have én maskine der kan begge dele.",
      skip: "I kun laver dual-zone-hverdagsmad — så er faste skuffer billigere og enklere.",
      query: "Ninja FlexDrawer AF500",
      label: "Ninja FlexDrawer AF500",
      guideHref: "/grej/bedste-airfryer",
      guideLabel: "Hele airfryer-guiden",
    },
  ],
};

const STOEBJERNSPANDE: GrejDecisionConfig = {
  id: "stoebjernspande",
  title: "Vælg din støbejernspande",
  intro: "Ét job ad gangen. To spørgsmål, ét konkret grej med priser.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Hvad skal panden primært kunne?",
      choices: [
        {
          id: "sear",
          label: "Stegeskorpe / steak / smash",
          hint: "Masse og varme på komfur",
          nextStepId: "sear-style",
        },
        {
          id: "braise",
          label: "Grydebrød / lang simre",
          hint: "Låg, dybde, ovn",
          outcomeId: "dutch",
        },
      ],
    },
    {
      id: "sear-style",
      question: "Vægt eller respons?",
      choices: [
        {
          id: "heavy",
          label: "Klassisk støbejern",
          hint: "Varmelagring, ribeye, smash",
          outcomeId: "lodge",
        },
        {
          id: "light",
          label: "Let carbonstål",
          hint: "Hurtig respons, mindre vægt",
          outcomeId: "debuyer",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "lodge",
      title: "Lodge støbejernspande 26 cm",
      summary:
        "Masse, varme, ribeye og smash uden at panden kollapser. Klassikeren til komfur.",
      buy: "Du vil have stegeskorpe og varmelagring — og du accepterer vægten.",
      skip: "Du vil have hurtig temperaturændring, eller du laver mest grydebrød.",
      query: "Lodge støbejernspande",
      label: "Lodge støbejernspande 26 cm",
      guideHref: "/grej/bedste-stoebjernspande",
      guideLabel: "Hele støbejerns-guiden",
    },
    {
      id: "debuyer",
      title: "De Buyer Mineral B 28 cm",
      summary:
        "Carbonstål med hurtig respons, wok-agtig stegning og mindre vægt end Lodge. Skal seasones.",
      buy: "Du vil have skorpe uden at løfte en mursten, og du seasoner gerne selv.",
      skip: "Du vil have maksimal varmelagring til tykke steaks, eller du hader vedligeholdelse.",
      query: "De Buyer Mineral B pande",
      label: "De Buyer Mineral B Element 28cm",
      guideHref: "/grej/bedste-stoebjernspande",
      guideLabel: "Hele støbejerns-guiden",
    },
    {
      id: "dutch",
      title: "Lodge Dutch Oven 26 cm / 4,7 L",
      summary:
        "Grydebrød, pulled pork og lang simre under låg. Andet job end panden — køb den til det.",
      buy: "Du bager brød eller simmer i timer og har brug for låg + dybde.",
      skip: "Du steger steak og smash — så er en flad pande det rigtige værktøj.",
      query: "dutch oven støbejern",
      label: "Lodge Dutch Oven 26 cm / 4,7 L",
      guideHref: "/grej/bedste-stoebjernspande",
      guideLabel: "Hele støbejerns-guiden",
    },
  ],
};

const TRYKKOGER: GrejDecisionConfig = {
  id: "trykkoger",
  title: "Vælg din trykkoger",
  intro: "To spørgsmål. Så får du den gryde der matcher komfur og skab — med priser.",
  startStepId: "type",
  steps: [
    {
      id: "type",
      question: "Elektrisk multi eller klassisk stål?",
      choices: [
        {
          id: "electric",
          label: "Elektrisk (Instant Pot-typen)",
          hint: "Timer, programmer, hverdag",
          nextStepId: "electric-extra",
        },
        {
          id: "steel",
          label: "Klassisk stål på komfur",
          hint: "Mere kontrol, længere levetid",
          outcomeId: "wmf",
        },
      ],
    },
    {
      id: "electric-extra",
      question: "Skal den også kunne airfry?",
      choices: [
        {
          id: "pressure-only",
          label: "Nej — kun tryk",
          hint: "Pulled pork uden nattevagt",
          outcomeId: "instant",
        },
        {
          id: "combi",
          label: "Ja — tryk + airfry-låg",
          hint: "Hvis skabet mangler airfryer",
          outcomeId: "duo-crisp",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "instant",
      title: "Instant Pot Duo 6 L",
      summary:
        "Elektrisk tryk, timer, forudsigelig pulled pork uden at stå over gryden. Standardvalget til de fleste køkkener.",
      buy: "I vil have hverdagstryk med programmer — og I har allerede en airfryer (eller vil ikke blande).",
      skip: "I vil have komfur-kontrol i stål, eller I mangler airfryer og vil have begge dele i én gryde.",
      query: "Instant Pot trykkoger",
      label: "Instant Pot Duo 6 5,7 L",
      guideHref: "/grej/bedste-trykkoger",
      guideLabel: "Hele trykkoger-guiden",
    },
    {
      id: "wmf",
      title: "WMF Perfect Plus",
      summary:
        "Klassisk stål på komfur. Mere kontrol over bruningen, og den holder hvis du allerede har en god kogeplade.",
      buy: "Du vil brune i samme gryde, styre varmen selv, og slippe for elektronik.",
      skip: "Du vil sætte den i gang og gå — så er elektrisk multi det rigtige.",
      query: "WMF Perfect Plus",
      label: "WMF Perfect Plus",
      guideHref: "/grej/bedste-trykkoger",
      guideLabel: "Hele trykkoger-guiden",
    },
    {
      id: "duo-crisp",
      title: "Instant Pot Duo Crisp + Air Fryer",
      summary:
        "Tryk + airfry-låg i samme gryde. Giver mening når skabet ikke allerede har en airfryer.",
      buy: "I mangler airfryer og vil have tryk + crisp uden to maskiner.",
      skip: "I har allerede en god airfryer — så er Duo Crisp dobbeltfunktionalitet I ikke bruger.",
      query: "Instant Pot Duo Crisp",
      label: "Instant Pot Duo Crisp + Air Fryer",
      guideHref: "/grej/bedste-trykkoger",
      guideLabel: "Hele trykkoger-guiden",
    },
  ],
};

const PLANCHA: GrejDecisionConfig = {
  id: "plancha",
  title: "Vælg din plancha",
  intro: "To spørgsmål. Så får du bord-gas, have-plancha eller grill-indsats — med priser.",
  startStepId: "setup",
  steps: [
    {
      id: "setup",
      question: "Har I allerede en gasgrill ude?",
      choices: [
        {
          id: "has-grill",
          label: "Ja — grillen står klar",
          hint: "Smash uden én maskine mere",
          outcomeId: "napoleon",
        },
        {
          id: "no-grill",
          label: "Nej — vi skal have plade",
          hint: "Dedikeret plancha",
          nextStepId: "size",
        },
      ],
    },
    {
      id: "size",
      question: "Bord/smash eller have/gæster?",
      choices: [
        {
          id: "tabletop",
          label: "Bord-gas til smash",
          hint: "Streetfood, tacos, sliders",
          outcomeId: "blackstone",
        },
        {
          id: "garden",
          label: "Have-plancha til flere",
          hint: "Bøf + grønt samtidigt",
          outcomeId: "cozze",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "blackstone",
      title: "Blackstone 2144EU",
      summary:
        "Bord-gas, rå stålplade, to brændere. Bygget til smash og streetfood — ikke til emalje-nemhed.",
      buy: "Smash er ugens rytme, og I har gas + udendørs plads til en tabletop.",
      skip: "I vil have emalje-nemhed, kun el på altanen, eller smash 2× om året på støbejern.",
      query: "Blackstone 2144EU",
      label: "Blackstone 2144EU tabletop plancha",
      guideHref: "/grej/bedste-plancha",
      guideLabel: "Hele plancha-guiden",
    },
    {
      id: "cozze",
      title: "Cozze G-800 Plancha",
      summary:
        "Mere plade, mere have. Når I steger til gæster og vil have plads til bøf + grønt samtidigt.",
      buy: "I steger til flere, har haveplads, og vil have mere end en mini-tabletop.",
      skip: "Altan/mikro-setup — så er Blackstone tabletop eller grill-indsats mere realistisk.",
      query: "Cozze G-800 Plancha",
      label: "Cozze G-800 Plancha",
      guideHref: "/grej/bedste-plancha",
      guideLabel: "Hele plancha-guiden",
    },
    {
      id: "napoleon",
      title: "Napoleon reversibel plancha",
      summary:
        "Plade til gasgrill I allerede har. Smash uden at købe en hel Blackstone-station.",
      buy: "Gasgrillen står allerede ude, og I vil have smash uden én maskine mere.",
      skip: "I steger smash hver uge og vil have dedikeret plade + fedthåndtering.",
      query: "Napoleon Reversible Griddle 56426",
      label: "Napoleon reversibel plancha 56426",
      guideHref: "/grej/bedste-plancha",
      guideLabel: "Hele plancha-guiden",
    },
  ],
};

const PIZZAOVN: GrejDecisionConfig = {
  id: "pizzaovn",
  title: "Vælg din pizzaovn",
  intro: "To spørgsmål. Så får du Koda, Karu eller Roccbox — med aktuelle priser.",
  startStepId: "fuel",
  steps: [
    {
      id: "fuel",
      question: "Kun gas — eller vil I også have røg/træ?",
      choices: [
        {
          id: "gas-only",
          label: "Kun gas",
          hint: "Tænd, 20 minutter, pizza",
          nextStepId: "gas-level",
        },
        {
          id: "flex-fuel",
          label: "Gas + træ/piller-fleks",
          hint: "Røg nogle fredage",
          outcomeId: "karu",
        },
      ],
    },
    {
      id: "gas-level",
      question: "Fredagsgadget eller hobby-station?",
      choices: [
        {
          id: "everyday",
          label: "Hurtig indsteg",
          hint: "Mindst drama, 12 tommer",
          outcomeId: "koda",
        },
        {
          id: "serious",
          label: "Robust station",
          hint: "Pizza er en vane",
          outcomeId: "gozney",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "koda",
      title: "Ooni Koda 12",
      summary:
        "Gas, tænd, 20 minutter, margherita. Mindst drama for leopardpletter i baghaven.",
      buy: "I vil have pizza fredag uden brændsels-projekt, og 12 tommer er nok.",
      skip: "I kræver røg hver gang, eller I vil have en tungere hobby-station.",
      query: "Ooni Koda gas pizzaovn",
      label: "Ooni Koda 12",
      guideHref: "/grej/hvilken-pizzaovn",
      guideLabel: "Hele pizzaovn-guiden",
    },
    {
      id: "karu",
      title: "Ooni Karu 12",
      summary:
        "Samme 12\"-klasse, men mulighed for mere brændsels-fleks. Til dig der vil røg nogle fredage — ikke hver gang.",
      buy: "I vil skifte mellem gas-hverdag og træ-fredag i samme ovn.",
      skip: "I ved allerede at gas er nok — så spar Karu-præmien og køb Koda.",
      query: "Ooni Karu pizzaovn",
      label: "Ooni Karu 12",
      guideHref: "/grej/hvilken-pizzaovn",
      guideLabel: "Hele pizzaovn-guiden",
    },
    {
      id: "gozney",
      title: "Gozney Roccbox",
      summary:
        "Tungere, mere «jeg mener det»-ovn. Når pizza er hobby, ikke gadget.",
      buy: "Pizza er en vane, ikke et impuls-køb — og I vil have en robust 12-tommer station.",
      skip: "I tester hobbyen første gang med stramt budget — start Koda.",
      query: "Gozney pizzaovn",
      label: "Gozney Roccbox",
      guideHref: "/grej/hvilken-pizzaovn",
      guideLabel: "Hele pizzaovn-guiden",
    },
  ],
};

const STEGETERMOMETER: GrejDecisionConfig = {
  id: "stegetermometer",
  title: "Vælg dit stegetermometer",
  intro: "To spørgsmål. Instant-read eller trådløs leave-in — med priser under anbefalingen.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Hvad skal termometret primært kunne?",
      choices: [
        {
          id: "instant",
          label: "Hurtige tjek",
          hint: "Steak, and, culotte — stik og luk",
          nextStepId: "instant-budget",
        },
        {
          id: "leave-in",
          label: "Lang steg uden at åbne",
          hint: "Grill/ovn i timer + alarm",
          outcomeId: "meater",
        },
      ],
    },
    {
      id: "instant-budget",
      question: "Steger du kød ofte?",
      choices: [
        {
          id: "often",
          label: "Ja — hver uge",
          hint: "Hastighed og holdbarhed",
          outcomeId: "thermapen",
        },
        {
          id: "rarely",
          label: "Sjældent / budget først",
          hint: "Godt nok med kalibrering",
          outcomeId: "budget",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "thermapen",
      title: "ETI Thermapen ONE",
      summary:
        "Under få sekunder til stabil aflæsning. Foldbar sonde, solidt hængsel. Til dig der åbner grillen, stikker, lukker — uden at stå og vente.",
      buy: "Du steger steak, culotte og kylling jævnligt — og hader at holde låget åbent.",
      skip: "Du steger kød et par gange om året, eller budgettet skal gå til bedre kød først.",
      query: "Thermapen ONE",
      label: "ETI Thermapen ONE",
      guideHref: "/grej/thermapen-vs-billigt-stegetermometer",
      guideLabel: "Thermapen vs. billigt",
    },
    {
      id: "budget",
      title: "Billigt digitalt stegetermometer",
      summary:
        "Display, sonde, pris under en flaske vin. Virker til andesteg to gange om året — hvis du kalibrerer og accepterer langsommere tal.",
      buy: "Du skal bruge et termometer nu, steger sjældent, og vil bruge pengene på kød.",
      skip: "Du steger hver uge og allerede irriterer dig over langsomme, sjaskede stik.",
      query: "billigt instant-read termometer",
      label: "Dangrill digitalt stegetermometer",
      guideHref: "/grej/thermapen-vs-billigt-stegetermometer",
      guideLabel: "Thermapen vs. billigt",
    },
    {
      id: "meater",
      title: "MEATER Plus",
      summary:
        "Trådløs leave-in med base uden for grillen. Til lang steg, alarm og graf — ikke til hurtige steak-stik.",
      buy: "I laver lange grill-/ovnsessioner og vil have alarm uden at åbne låget hvert tiende minut.",
      skip: "I kun laver hurtige steaks — så er instant-read det rigtige værktøj.",
      query: "trådløst stegetermometer",
      label: "MEATER Plus",
      guideHref: "/grej/tradlost-stegetermometer",
      guideLabel: "Trådløst stegetermometer",
    },
  ],
};

const GASGRILL: GrejDecisionConfig = {
  id: "gasgrill",
  title: "Vælg din gasgrill",
  intro: "To spørgsmål. Så får du Spirit, Genesis eller Napoleon — med aktuelle priser.",
  startStepId: "brand",
  steps: [
    {
      id: "brand",
      question: "Weber-tryghed eller bedst value?",
      choices: [
        {
          id: "value",
          label: "Value uden toppris",
          hint: "Zoner og låg — tjek brændere",
          outcomeId: "napoleon",
        },
        {
          id: "weber",
          label: "Weber-økosystem",
          hint: "Reservedele I kender",
          nextStepId: "weber-level",
        },
      ],
    },
    {
      id: "weber-level",
      question: "Hverdagsgrill eller sommerkomfur?",
      choices: [
        {
          id: "everyday",
          label: "Hverdag / culotte",
          hint: "Fire brændere uden Genesis-præmie",
          outcomeId: "spirit",
        },
        {
          id: "station",
          label: "Seriøs station",
          hint: "Gæster, côte de bœuf, mere power",
          outcomeId: "genesis",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "spirit",
      title: "Weber Spirit E-410",
      summary:
        "Fire brændere, kendt reservedelsnet, forudsigelig hverdagsgrill. Culotte, burger, pølser — uden Genesis-præmie.",
      buy: "I griller ugentligt og vil have Weber-sikkerhed uden Genesis-budget.",
      skip: "I vil have max station/features, eller kun griller to gange om sommeren.",
      query: "Weber Spirit E-410",
      label: "Weber Spirit E-410 Gasgrill",
      guideHref: "/grej/bedste-gasgrill",
      guideLabel: "Hele gasgrill-guiden",
    },
    {
      id: "genesis",
      title: "Weber Genesis E-335W",
      summary:
        "Mere power og station-følelse. Når grillen er sommerens komfur, ikke et weekend-legetøj.",
      buy: "Grillen er jeres sommerkomfur, og I vil have mere end Spirit.",
      skip: "Spirit dækker allerede jeres uge — så er Genesis overkill.",
      query: "Weber Genesis E-335W",
      label: "Weber Genesis E-335W Gasgrill",
      guideHref: "/grej/bedste-gasgrill",
      guideLabel: "Hele gasgrill-guiden",
    },
    {
      id: "napoleon",
      title: "Napoleon Rogue 425",
      summary:
        "Solid 3–4 brænder-klasse uden kun at betale for logo. Til dig der vil have zoner og låg uden toppris.",
      buy: "I vil have 3–4 brændere og låg uden toppris.",
      skip: "I vil have Weber-økosystem (Crafted, reservedele I kender) for enhver pris.",
      query: "Napoleon Rogue 425",
      label: "Napoleon Rogue 425",
      guideHref: "/grej/bedste-gasgrill",
      guideLabel: "Hele gasgrill-guiden",
    },
  ],
};

const SOUSVIDE: GrejDecisionConfig = {
  id: "sousvide",
  title: "Vælg sous vide-setup",
  intro: "To spørgsmål. Stav til steak, Wi-Fi til lange bade — eller vakuum hvis staven allerede er købt.",
  startStepId: "need",
  steps: [
    {
      id: "need",
      question: "Hvad mangler I?",
      choices: [
        {
          id: "has-stav",
          label: "Vi har stav — mangler vakuum",
          hint: "Lange bade og lager",
          outcomeId: "vacuum",
        },
        {
          id: "need-stav",
          label: "Vi mangler staven",
          hint: "Clip, watt, stabilitet",
          nextStepId: "stav-type",
        },
      ],
    },
    {
      id: "stav-type",
      question: "Steak/weekend eller lange bade væk hjemmefra?",
      choices: [
        {
          id: "steak",
          label: "Steak og weekend",
          hint: "Drejeknap + display slår appen",
          outcomeId: "steba",
        },
        {
          id: "long",
          label: "Lange bade + fjernalarm",
          hint: "Wi-Fi er rart når du er ude",
          outcomeId: "anova",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "steba",
      title: "Steba SV 50",
      summary:
        "Drejeknap og display. Til ribeye og weekend — uden konto, firmware og cloud.",
      buy: "I laver steak og culotte i bad, og vil have ±0,5 °C uden app-teater.",
      skip: "I kører ofte 24–36 timers bade væk hjemmefra og vil have fjernalarm.",
      query: "Steba SV 50",
      label: "Steba SV 50",
      guideHref: "/grej/sous-vide-stave",
      guideLabel: "Sous vide-stav-guiden",
    },
    {
      id: "anova",
      title: "Anova Precision Cooker 3.0",
      summary:
        "Samme præcisionsklasse, plus app til lange bade. Køb Wi-Fi til brisket/pulled pork — ikke til første ribeye.",
      buy: "I er ofte væk under lange bade og vil have alarm på telefonen.",
      skip: "I kun laver steak i weekenden — så er SV 50 med drejeknap og display nok.",
      query: "Anova sous vide",
      label: "Anova Precision Cooker 3.0",
      guideHref: "/grej/sous-vide-stave",
      guideLabel: "Sous vide-stav-guiden",
    },
    {
      id: "vacuum",
      title: "OBH Nordica Season Pro (vakuumpakker)",
      summary:
        "Vakuum er nice til langt bad og lager — ikke nødvendigt til første ribeye med zip-pose.",
      buy: "I har allerede stav og laver lange bade eller meal prep i poser.",
      skip: "I kun laver korte steak-bade — vandfortrængning i zip-pose er nok.",
      query: "vakuumpakker",
      label: "OBH Nordica Season Pro 7941",
      guideHref: "/grej/vakuumpakkere",
      guideLabel: "Vakuumpakker-guiden",
    },
  ],
};

const KAFFE: GrejDecisionConfig = {
  id: "kaffe",
  title: "Vælg kaffe-motor",
  intro: "To spørgsmål. Filterkande til gæster, espresso til dig — eller mælkeskummer hvis maskinen allerede står der.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Hvad er det primære job?",
      choices: [
        {
          id: "guests",
          label: "Kande til gæster / hverdag",
          hint: "Én bryg, ti kopper",
          outcomeId: "moccamaster",
        },
        {
          id: "shots",
          label: "Espresso / latte til dig",
          hint: "Shots, tamp, mælk",
          nextStepId: "espresso-extra",
        },
      ],
    },
    {
      id: "espresso-extra",
      question: "Har I allerede espressomaskine?",
      choices: [
        {
          id: "need-machine",
          label: "Nej — vi mangler maskinen",
          hint: "Kværn + portafilter i én",
          outcomeId: "sage",
        },
        {
          id: "need-frother",
          label: "Ja — vi mangler mikroskum",
          hint: "Mælk uden damparm-kamp",
          outcomeId: "frother",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "moccamaster",
      title: "Moccamaster KBG Select",
      summary:
        "Vand gennem malet kaffe i papir. 6 minutter, 1,25 liter. Maskinen du tænder mens du rydder risten.",
      buy: "I vil have volumen og forudsigelighed til gæster og hverdagskande.",
      skip: "I kun drikker espresso/latte og vil stå ved maskinen hver morgen.",
      query: "Moccamaster KBG Select",
      label: "Moccamaster KBG Select",
      guideHref: "/grej/espresso-vs-moccamaster",
      guideLabel: "Espresso vs. Moccamaster",
    },
    {
      id: "sage",
      title: "Sage Barista Express",
      summary:
        "Indbygget kværn, portafilter, damparm. Indgangen til ægte espresso — med den daglige opvask der følger med.",
      buy: "I vil have to shots om morgenen og lyst til mælk — og accepterer tamp + rens.",
      skip: "I skal servere otte kopper efter grill — så er filter hurtigere.",
      query: "Sage Barista Express",
      label: "Sage Barista Express",
      guideHref: "/grej/espresso-vs-moccamaster",
      guideLabel: "Espresso vs. Moccamaster",
    },
    {
      id: "frother",
      title: "Sage SMF600 mælkeskummer",
      summary:
        "Mikroskum uden at kæmpe med damparmen. Til dig der allerede har espresso og vil have latte der holder.",
      buy: "Maskinen står der, men mælken bliver store bobler i stedet for mikroskum.",
      skip: "I mangler stadig maskinen — køb Barista Express først.",
      query: "Sage SMF600",
      label: "Sage SMF600",
      guideHref: "/grej/maelkeskummer-mikroskum",
      guideLabel: "Mælkeskummer-guiden",
    },
  ],
};

const DEHYDRATOR: GrejDecisionConfig = {
  id: "dehydrator",
  title: "Vælg dehydrator",
  intro: "Ét spørgsmål. Skuffer til jerky — eller runde bakker til urter og chips.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Hvad skal I primært tørre?",
      choices: [
        {
          id: "jerky",
          label: "Jerky / mængde",
          hint: "Kg kød, færre rotationer",
          outcomeId: "skuffer",
        },
        {
          id: "herbs",
          label: "Urter, chips, frugt",
          hint: "Billigere indgang — roter bakker",
          outcomeId: "rund",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "skuffer",
      title: "Steba ED 8 (skuffer)",
      summary:
        "Skuffer med blæser: jævnere luft, mindre rotation. Til jerky i mængde og nat-kørsler med timer.",
      buy: "I tørrer jerky eller flere bakker samtidigt og vil undgå at bytte bakker hver anden time.",
      skip: "I kun tørrer en håndfuld urter — så er airfryer eller en billigere rund stak nok.",
      query: "dehydrator skuffer",
      label: "Steba ED 8",
      guideHref: "/grej/dehydrator-koebsguide",
      guideLabel: "Hele dehydrator-guiden",
    },
    {
      id: "rund",
      title: "Excalibur / rund bakke-type",
      summary:
        "Lavere indgangspris. Varme i bund betyder: roter bakker. Fint til urter, æblechips og frugt.",
      buy: "I tørrer urter og chips, accepterer rotation, og vil ikke betale skuffe-præmie endnu.",
      skip: "I laver jerky i kg — så vinder skuffer med bagblæser.",
      query: "dehydrator rund bakker",
      label: "Excalibur 4926T",
      guideHref: "/grej/dehydrator-koebsguide",
      guideLabel: "Hele dehydrator-guiden",
    },
  ],
};

const FERMENTERING: GrejDecisionConfig = {
  id: "fermentering",
  title: "Vælg fermenteringsgrej",
  intro: "To spørgsmål. Patentglas, gærlås eller vakuum — med aktuelle priser.",
  startStepId: "scale",
  steps: [
    {
      id: "scale",
      question: "Hvad gærer I?",
      choices: [
        {
          id: "small-test",
          label: "Små chili-tests",
          hint: "Pose, hold øje med gas",
          outcomeId: "vacuum",
        },
        {
          id: "proper",
          label: "Kål / chili i glas",
          hint: "Sauerkraut, kimchi, hot sauce",
          nextStepId: "glas-type",
        },
      ],
    },
    {
      id: "glas-type",
      question: "Vil I bøvse selv — eller have gærlås?",
      choices: [
        {
          id: "burp",
          label: "Patentglas (jeg bøvser)",
          hint: "Billigt, disciplin første dage",
          outcomeId: "patent",
        },
        {
          id: "airlock",
          label: "Glas med gærlås",
          hint: "CO₂ ud, luft ude — mindre drama",
          outcomeId: "airlock",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "patent",
      title: "Weck patentglas 0,85 L",
      summary:
        "Billigt, tæt gummi. Du bøvser: åbn kort, tryk vægt ned. Fint til første sauerkraut hvis du husker daglig luftning.",
      buy: "I starter med kål, vil lære at bøvse, og vil ikke købe et sæt I aldrig bruger.",
      skip: "I gærer ofte chili/lange forløb og glemmer at åbne — så er gærlås mere tilgivende.",
      query: "patentglas fermentering",
      label: "Weck patentglas 0,85 L",
      guideHref: "/grej/fermenteringsglas",
      guideLabel: "Fermenteringsglas-guiden",
    },
    {
      id: "airlock",
      title: "Kilner fermenteringssæt med gærlås",
      summary:
        "Hæld vand i låsen. Den bøvser selv. Bedst til chili og lange kålforløb — mindre kahm, mindre drama.",
      buy: "I gærer ofte og vil have CO₂ ud uden daglig babying.",
      skip: "I laver ét glas sauerkraut om året — start med patentglas.",
      query: "gærlås fermentering glas",
      label: "Kilner Fermenteringssæt 1 L",
      guideHref: "/grej/fermenteringsglas",
      guideLabel: "Fermenteringsglas-guiden",
    },
    {
      id: "vacuum",
      title: "OBH Nordica Season Pro (vakuum)",
      summary:
        "Lidt lage, vakuum, hold øje med gas. Godt til små chili-tests — ikke til 5 kg kimchi.",
      buy: "I tester små batches og kan huske at tømme gas når posen spiler.",
      skip: "I laver hele kålhøsten — så er glas med vægt det rigtige kar.",
      query: "vakuumpakker",
      label: "OBH Nordica Season Pro 7941",
      guideHref: "/grej/fermenteringsglas",
      guideLabel: "Fermenteringsglas-guiden",
    },
  ],
};

const PALAEGSMASKINE: GrejDecisionConfig = {
  id: "palaegsmaskine",
  title: "Vælg pålægsmaskine",
  intro: "Ét spørgsmål. Semi-pro metal til ugentlig rullepølse — eller billig plast til weekend-ost.",
  startStepId: "freq",
  steps: [
    {
      id: "freq",
      question: "Hvor ofte skærer I?",
      choices: [
        {
          id: "weekly",
          label: "Hver uge / jul-sæson",
          hint: "Rullepølse, sprængt bryst, bacon",
          outcomeId: "pro",
        },
        {
          id: "rare",
          label: "Sjældent / weekend",
          hint: "Ost og fast koldt pålæg",
          outcomeId: "budget",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "pro",
      title: "Semi-pro metal (Graef-klassen)",
      summary:
        "Tung, stabil, kraftig motor. Papirtyndt sprængt oksebryst og rullepølse uden at flå fibrene.",
      buy: "I salter, presser og skærer hele vinteren — rullepølse, bryst, bacon.",
      skip: "I skærer pålæg to gange om året og har pladsproblemer.",
      query: "pålægsmaskine professionel",
      label: "Graef Master M90",
      guideHref: "/grej/palaegsmaskine-pro-vs-billig",
      guideLabel: "Pålægsmaskine-duellen",
    },
    {
      id: "budget",
      title: "Billig plast / husholdning",
      summary:
        "Fin til ost, brød og fast koldt pålæg én gang om måneden. Ikke til ugentlig rullepølse-produktion.",
      buy: "I skærer sjældent og vil have noget billigt der kan mere end en kniv.",
      skip: "I laver julesylte og rullepølse i sæson — så opgrader til metal.",
      query: "pålægsmaskine",
      label: "TriStar EM-2099",
      guideHref: "/grej/palaegsmaskine-pro-vs-billig",
      guideLabel: "Pålægsmaskine-duellen",
    },
  ],
};

const VAKUUMPAKKER: GrejDecisionConfig = {
  id: "vakuumpakker",
  title: "Vælg vakuumpakker",
  intro: "Ét spørgsmål. Kanal til tørt kød — eller kammer når marinade og væske er hverdag.",
  startStepId: "liquid",
  steps: [
    {
      id: "liquid",
      question: "Pakker I ofte med marinade eller væske?",
      choices: [
        {
          id: "dry",
          label: "Nej — mest tørt kød",
          hint: "Steak, meal prep, lange bade",
          outcomeId: "channel",
        },
        {
          id: "wet",
          label: "Ja — sauce, marinade, suppe",
          hint: "Væske i svejsen dræber kanal",
          outcomeId: "chamber",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "channel",
      title: "OBH Nordica Season Pro (kanal)",
      summary:
        "Billig kanalmaskine. Elsker tørt kød. Frys marinade til slush hvis du endelig skal svejse væske — ellers dør fugen.",
      buy: "I vakuumer steak, bacon og meal prep uden søl i posen.",
      skip: "I pakker ofte andelaar i sauce eller pulled pork i lage — så vinder kammer.",
      query: "vakuumpakker",
      label: "OBH Nordica Season Pro 7941",
      guideHref: "/grej/vakuumpakkere",
      guideLabel: "Vakuumpakker-guiden",
    },
    {
      id: "chamber",
      title: "Caso VacuChef 70 (kammer)",
      summary:
        "Hele kassen går i vakuum. Væske bliver i posen. Restaurenten i kælderen — støj, plads, pris.",
      buy: "I kører marinade, confit og mange poser og hader at tørre rillen hver gang.",
      skip: "I kun laver tør steak én gang om ugen — start med kanal.",
      query: "kammervakuum",
      label: "Caso VacuChef 70",
      guideHref: "/grej/vakuumpakkere",
      guideLabel: "Vakuumpakker-guiden",
    },
  ],
};

const KOEDHAKKER: GrejDecisionConfig = {
  id: "koedhakker",
  title: "Vælg kødhakker",
  intro: "Ét spørgsmål. Stand-alone til smash-religion — eller tilbehør hvis røremaskinen allerede står der.",
  startStepId: "setup",
  steps: [
    {
      id: "setup",
      question: "Hvad er setuppet?",
      choices: [
        {
          id: "volume",
          label: "Kg fars / smash er religion",
          hint: "Egen motor, tung snekke",
          outcomeId: "standalone",
        },
        {
          id: "mixer",
          label: "Vi har røremaskine",
          hint: "800 g om ugen er nok",
          outcomeId: "attachment",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "standalone",
      title: "Bosch ProPower (stand-alone)",
      summary:
        "Egen motor, tung snekke, hurtigere igennem. Nemmere at holde koldt når smash er religion — uden at slide dej-maskinen.",
      buy: "I hakker kg chuck til smash, medister eller kebab og vil have metal der ikke bliver lunken.",
      skip: "I har allerede KitchenAid/Ankarsrum og kun hakker 800 g i weekenden.",
      query: "kødhakker",
      label: "Bosch ProPower MFW68660",
      guideHref: "/grej/koedhakkere",
      guideLabel: "Kødhakker-guiden",
    },
    {
      id: "attachment",
      title: "KitchenAid-hakker-tilbehør",
      summary:
        "Metalhus på den motor I allerede har. Fint til burger og kebab én aften — ikke til 3 kg chuck i træk.",
      buy: "Røremaskinen står der, I hakker koldt i små batches, og I vil ikke købe endnu en motor.",
      skip: "Smash er ugentlig religion i kg — så køb stand-alone.",
      query: "kødhakker tilbehør røremaskine",
      label: "KitchenAid 5KSMFGA hakker-tilbehør",
      guideHref: "/grej/koedhakkere",
      guideLabel: "Kødhakker-guiden",
    },
  ],
};

const STOEBJERNSGRYDE: GrejDecisionConfig = {
  id: "stoebjernsgryde",
  title: "Vælg støbejernsgryde",
  intro: "To spørgsmål. Komfur/ovn uden fødder — eller bålgryde med fødder i den rigtige liter.",
  startStepId: "where",
  steps: [
    {
      id: "where",
      question: "Hvor skal gryden primært stå?",
      choices: [
        {
          id: "kitchen",
          label: "Komfur / ovn",
          hint: "Flad bund, induktion, grydebrød",
          outcomeId: "lodge",
        },
        {
          id: "fire",
          label: "Bål / gløder",
          hint: "Fødder + kul på låg",
          nextStepId: "fire-size",
        },
      ],
    },
    {
      id: "fire-size",
      question: "Hvor stor skal bålgryden være?",
      choices: [
        {
          id: "small",
          label: "Lille / to portioner",
          hint: "Sauce, lille grydebrød",
          outcomeId: "feet-small",
        },
        {
          id: "large",
          label: "Gæster / bolognese",
          hint: "7–9 L-klassen",
          outcomeId: "feet-large",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "lodge",
      title: "Lodge Dutch Oven 26 cm / 4,7 L",
      summary:
        "Flad bund til komfur og ovn. 4–6 L til klassisk grydebrød og hverdags-simre. Ingen fødder — induktion elsker den.",
      buy: "I bager grydebrød eller simmer pulled pork i ovnen og vil have tæt låg.",
      skip: "Gryden skal stå i gløder med kul på låget — så skal I have fødder.",
      query: "dutch oven støbejern",
      label: "Lodge Dutch Oven 26 cm / 4,7 L",
      guideHref: "/grej/stoebjernsgryde-storrelsesguide",
      guideLabel: "Dutch Oven-størrelsesguiden",
    },
    {
      id: "feet-small",
      title: "Petromax Dutch Oven ft3 (med fødder)",
      summary:
        "Fødder = luft under bunden og kul på låg. Lille størrelse til to portioner og sauce ude — ikke til induktion.",
      buy: "I laver bålmad til to og vil have gløder under og på låg.",
      skip: "I skal have 8 liter til gæster, eller gryden skal også kunne induktion.",
      query: "dutch oven med fødder",
      label: "Petromax Dutch Oven ft3",
      guideHref: "/grej/stoebjernsgryde-storrelsesguide",
      guideLabel: "Dutch Oven-størrelsesguiden",
    },
    {
      id: "feet-large",
      title: "Petromax Dutch Oven ft18 (8 L)",
      summary:
        "Gæster, bål-bolognese, pulled pork ude. Tung. Fødder til gløder — ikke til glat induktion derhjemme.",
      buy: "I lager bålmad til flere og accepterer vægten.",
      skip: "I kun bager ét landbrød i ovnen — så er Lodge uden fødder nok.",
      query: "Dutch Oven støbejern 8 liter",
      label: "Petromax Dutch Oven ft18",
      guideHref: "/grej/stoebjernsgryde-storrelsesguide",
      guideLabel: "Dutch Oven-størrelsesguiden",
    },
  ],
};

const STAVBLENDER: GrejDecisionConfig = {
  id: "stavblender",
  title: "Vælg stavblender",
  intro: "Ét spørgsmål. Emulsion og aioli — eller watt til grydesuppe.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Hvad er det primære job?",
      choices: [
        {
          id: "soup",
          label: "Suppe / puré i gryden",
          hint: "Watt + klokke der ikke sprøjter",
          outcomeId: "classic",
        },
        {
          id: "mayo",
          label: "Mayonnaise / aioli",
          hint: "Tæt klokke, emulsion i glas",
          outcomeId: "swiss",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "classic",
      title: "Bamix Classic 140W",
      summary:
        "Klokke + kniv der klarer grydesuppe uden tsunami. Watt er loft — kontinuerlig brug i gryden betyder mere end peak på æsken.",
      buy: "I blender jordskokkesuppe og puré i gryden og vil have noget der holder til hverdag.",
      skip: "Aioli og mayo er hovedjobbet — så vælg SwissLine med tættere emulsion-setup.",
      query: "stavblender",
      label: "Bamix Classic 140W",
      guideHref: "/grej/stavblender",
      guideLabel: "Stavblender-guiden",
    },
    {
      id: "swiss",
      title: "Bamix SwissLine 200W",
      summary:
        "Tæt klokke der suger olie ned i æggeblommen. Til aioli og mayo i højt glas — uden stænk og brudt emulsion.",
      buy: "I laver aioli, mayo og hollandaise-finish og vil have klokke der faktisk tætner.",
      skip: "I kun kører kartoffelsuppe — Classic er nok.",
      query: "stavblender mayonnaise",
      label: "Bamix SwissLine 200W",
      guideHref: "/grej/stavblender",
      guideLabel: "Stavblender-guiden",
    },
  ],
};

const BLENDER: GrejDecisionConfig = {
  id: "blender",
  title: "Vælg blender",
  intro: "Ét spørgsmål. To-go-kop til tasken — eller kande til bowl og flere glas.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Skal blenderen med ud — eller stå på køkkenbordet?",
      choices: [
        {
          id: "togo",
          label: "To-go / én portion",
          hint: "Blend og drik af samme kop",
          outcomeId: "blast",
        },
        {
          id: "jug",
          label: "Kande / bowl og flere glas",
          hint: "Frossen frugt, fibre, mere end ét glas",
          outcomeId: "detect",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "blast",
      title: "Ninja Blast",
      summary:
        "Trådløs kop på 530 ml. Blend, skru låget på, tag den med. Til én smoothie — ikke til açaí-bowl eller en kande til fire.",
      buy: "Du vil have én kold smoothie med i tasken, og køkkenbordet skal ikke have en kande stående.",
      skip: "Du laver bowls til ske, blender grønkål til to, eller fylder frossen frugt til randen. Så er kanden det rigtige job.",
      query: "Ninja Blast blender",
      label: "Ninja Blast trådløs blender",
      guideHref: "/grej/blender",
      guideLabel: "Blender-guiden",
    },
    {
      id: "detect",
      title: "Ninja TB201EU Detect Pro",
      summary:
        "Kande på 2,1 liter og 1200 W. Plads til frossen frugt, grønkål og en bowl der skal kunne holde en ske. Detect tilpasser blendet — du skal stadig skrabe kanten.",
      buy: "I blender til mere end ét glas, laver bowls, eller bruger frossen frugt som hverdag.",
      skip: "Smoothien skal med i tasken hver morgen. Så er Blast den kop I faktisk bruger.",
      query: "Ninja Detect Pro blender",
      label: "Ninja TB201EU Detect Pro",
      guideHref: "/grej/blender",
      guideLabel: "Blender-guiden",
    },
  ],
};

const MAELKESKUMMER: GrejDecisionConfig = {
  id: "maelkeskummer",
  title: "Vælg mælkeskummer",
  intro: "To spørgsmål. Magnet-kande til latte — eller manuel pisk til mikroskum uden damparm.",
  startStepId: "method",
  steps: [
    {
      id: "method",
      question: "Automatisk kande eller manuel pisk?",
      choices: [
        {
          id: "auto",
          label: "Automatisk kande",
          hint: "Varmer og pisker selv",
          nextStepId: "auto-level",
        },
        {
          id: "manual",
          label: "Manuel / mini-pisker",
          hint: "Du styrer temperaturen",
          outcomeId: "nano",
        },
      ],
    },
    {
      id: "auto-level",
      question: "Mikroskum til latte — eller hurtig skumhat?",
      choices: [
        {
          id: "pro",
          label: "Mikroskum / latte art",
          hint: "Temperaturstop, blank skum",
          outcomeId: "sage",
        },
        {
          id: "budget",
          label: "Hurtig hverdagsskummer",
          hint: "Nespresso-sporet, billigere",
          outcomeId: "aeroccino",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "sage",
      title: "Sage The Milk Café SMF600",
      summary:
        "Magnet-skummer med temperaturkontrol. Stop ved 60–65 °C — ellers dør proteinerne, og du får boblebad i stedet for fløjl.",
      buy: "I drikker latte ofte og vil have blankt mikroskum uden damparm-kamp.",
      skip: "I kun vil have varm skumhat til kakao — så er Aeroccino nok.",
      query: "Sage SMF600",
      label: "Sage The Milk Café SMF600",
      guideHref: "/grej/maelkeskummer-mikroskum",
      guideLabel: "Mælkeskummer-guiden",
    },
    {
      id: "aeroccino",
      title: "Nespresso Aeroccino 4",
      summary:
        "Hurtig hverdagsskummer. Fin til kakao og simpel skum — ikke café-mikroskum. Stop den før mælken koger.",
      buy: "I vil have varm skum hurtigt uden at betale Sage-præmie.",
      skip: "I jagter latte art og blank overflade — så er Sage eller NanoFoamer bedre.",
      query: "Nespresso Aeroccino 4",
      label: "Nespresso Aeroccino 4",
      guideHref: "/grej/maelkeskummer-mikroskum",
      guideLabel: "Mælkeskummer-guiden",
    },
    {
      id: "nano",
      title: "Subminimal NanoFoamer Lithium",
      summary:
        "Manuel mini-pisker der faktisk kan mikroskum. Du varmer mælken selv til 60–65 °C — så pisker du net, ikke boblebad.",
      buy: "I vil styre temperaturen selv og have portabelt grej uden kande på bordet.",
      skip: "I vil trykke én knap og gå — så er magnet-kande nemmere.",
      query: "Subminimal NanoFoamer Lithium",
      label: "Subminimal NanoFoamer Lithium",
      guideHref: "/grej/maelkeskummer-mikroskum",
      guideLabel: "Mælkeskummer-guiden",
    },
  ],
};

const KULGRILL: GrejDecisionConfig = {
  id: "kulgrill",
  title: "Vælg grill: kul eller gas",
  intro: "Ét spørgsmål. Kuglegrill til røg og weekend — eller gas når tirsdag skal være klar på fem minutter.",
  startStepId: "fuel",
  steps: [
    {
      id: "fuel",
      question: "Hvad vinder hos jer — røg eller hastighed?",
      choices: [
        {
          id: "smoke",
          label: "Røg / weekend / hele dyr",
          hint: "Kul, låg, tålmodighed",
          outcomeId: "kugle",
        },
        {
          id: "speed",
          label: "Tirsdag på fem minutter",
          hint: "Tænd og steg — gas",
          outcomeId: "spirit",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "kugle",
      title: "Weber Master-Touch GBS (kul)",
      summary:
        "Kuglegrill med låg. Røg, zoner, hele dyr. Du betaler i tændingstid og aske — og får den smag gas ikke kan lyve sig til.",
      buy: "I griller i weekenden, vil have røg, og accepterer 20–40 minutter før kødet rammer risten.",
      skip: "I skal have smash og pølser klar på fem minutter midt i ugen — så vinder gas.",
      query: "kuglegrill kul",
      label: "Weber Master-Touch GBS E-5755",
      guideHref: "/grej/gas-plancha-vs-kul-grill",
      guideLabel: "Gas-plancha vs. kul-grill",
    },
    {
      id: "spirit",
      title: "Weber Spirit E-410 (gas)",
      summary:
        "Tænd. Fem minutter. Hverdagsgas uden aske. Usikker på Spirit vs. Genesis vs. value? Tag den fulde gasgrill-genvej bagefter.",
      buy: "I griller midt i ugen og vil have varme uden at babye briketter.",
      skip: "Røg og lav-og-langsom er hovedjobbet — så er kuglen det rigtige køb.",
      query: "Weber Spirit E-410",
      label: "Weber Spirit E-410 Gasgrill",
      guideHref: "/grej/vaelg-gasgrill",
      guideLabel: "Vælg gasgrill på 30 sekunder",
    },
  ],
};

const BAGESTAAL: GrejDecisionConfig = {
  id: "bagestaal",
  title: "Vælg bagestål eller sten",
  intro: "Ét spørgsmål. 6 mm stål til pizza-leopard i hjemmeovn — eller sten til focaccia og langt brød.",
  startStepId: "bake",
  steps: [
    {
      id: "bake",
      question: "Hvad bager I primært?",
      choices: [
        {
          id: "pizza",
          label: "Pizza / leopard i hjemmeovn",
          hint: "Hurtig varme til bunden",
          outcomeId: "steel",
        },
        {
          id: "bread",
          label: "Focaccia / langt brød",
          hint: "Længere bagetid, blødere sæt",
          outcomeId: "stone",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "steel",
      title: "Bagestål 6 mm",
      summary:
        "Stål leder varme nu. 30–45 min forvarm på max. Det tætteste I kommer på leopard uden haveovn. Vend pladen midt i sessionen.",
      buy: "I bager pizza i køkkenovnen og vil have chok i bunden — ikke bleg bund.",
      skip: "I mest bager focaccia og langt brød — sten eller gryde er klassikeren.",
      query: "bagestål pizza 6 mm",
      label: "Gastrotools Bagestål",
      guideHref: "/grej/bagestaal-vs-bagesten",
      guideLabel: "Bagestål vs. bagesten",
    },
    {
      id: "stone",
      title: "Ildfast pizzasten",
      summary:
        "Sten holder varme og afgiver den langsommere. 45–60 min forvarm. Fin til focaccia og brød der skal bage længe — blødere sæt end stål.",
      buy: "I bager focaccia, fladt brød og vil have billigere indgang end 6 mm stål.",
      skip: "I jagter pizza-leopard i hjemmeovn — så vinder stål.",
      query: "pizzasten ildfast",
      label: "Weber Crafted Gourmet pizzasten",
      guideHref: "/grej/bagestaal-vs-bagesten",
      guideLabel: "Bagestål vs. bagesten",
    },
  ],
};

const ROEREMASKINE: GrejDecisionConfig = {
  id: "roeremaskine",
  title: "Vælg røremaskine-setup",
  intro: "Ét spørgsmål. Planetarisk til hverdag — eller hakker-tilbehør hvis maskinen allerede står der.",
  startStepId: "need",
  steps: [
    {
      id: "need",
      question: "Hvad mangler I?",
      choices: [
        {
          id: "mixer",
          label: "Selve maskinen",
          hint: "Kage, creme, hverdagsdej",
          outcomeId: "artisan",
        },
        {
          id: "grinder",
          label: "Hakker til den vi har",
          hint: "Smash-fars, kebab, medister",
          outcomeId: "attachment",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "artisan",
      title: "KitchenAid Artisan 5KSM125",
      summary:
        "Planetarisk: én maskine til kage, creme og dej. Pizza over 70 % hydrering: korte ælt, pause, termometer — ellers bliver dejen for varm. Spiralælter er næste opgradering når pizza er sport.",
      buy: "I vil have én maskine til hverdag og accepterer pause + termometer til våd pizzadej.",
      skip: "Maskinen står der allerede, og I kun mangler at hakke kød — køb tilbehør.",
      query: "KitchenAid Artisan 5KSM125",
      label: "KitchenAid Artisan 5KSM125",
      guideHref: "/grej/spiral-vs-planetarisk-roeremaskine",
      guideLabel: "Spiral vs. planetarisk",
    },
    {
      id: "attachment",
      title: "KitchenAid-hakker-tilbehør",
      summary:
        "Metalhus på den motor I har. Fint til 800 g smash-fars — ikke til 3 kg i træk. Koldt kød, metal-snekke.",
      buy: "Artisan står der, I hakker burger/kebab i weekenden, og I vil ikke købe endnu en motor.",
      skip: "I mangler stadig selve røremaskinen — køb Artisan først. Kg-smash: se vælg kødhakker.",
      query: "kødhakker tilbehør røremaskine",
      label: "KitchenAid 5KSMFGA hakker-tilbehør",
      guideHref: "/grej/koedhakkere",
      guideLabel: "Kødhakker-guiden",
    },
  ],
};

const KOLDROEGNING: GrejDecisionConfig = {
  id: "koldroegning",
  title: "Vælg koldrøg-grej",
  intro: "Ét spørgsmål. Labyrint-bakke til timer på laks — eller røgpistol til mayo på to minutter.",
  startStepId: "job",
  steps: [
    {
      id: "job",
      question: "Hvad skal røges?",
      choices: [
        {
          id: "hours",
          label: "Laks / bacon / timer",
          hint: "Tynd røg under 25 °C",
          outcomeId: "bakke",
        },
        {
          id: "minutes",
          label: "Mayo / ost / dip",
          hint: "Overfladerøg på 1–3 minutter",
          outcomeId: "pistol",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "bakke",
      title: "Koldrøgningsbakke (labyrint)",
      summary:
        "Stållunte med fint smuld i kuglegrillen. Timer under 25 °C til laks, bacon og salt — ikke et offset-røgeri, men det billige svar.",
      buy: "I koldrøger fisk eller bacon i timer og har grill med låg.",
      skip: "I kun vil have røgpift i mayo eller flødeost — så er pistolen det rigtige værktøj.",
      query: "koldrøgningsgenerator grill",
      label: "Mustang Cold Smoke Generator",
      guideHref: "/grej/koldroegningsbakke",
      guideLabel: "Koldrøgningsbakke-guiden",
    },
    {
      id: "pistol",
      title: "Røgpistol / Smoking Gun",
      summary:
        "Røg-pen til fedt under klokke eller i pose. 60–180 sekunder. Erstatter ikke bakken til laks — den vinder på dips og bord-show.",
      buy: "I vil give mayo, ost eller tunsalat et røgpift uden at tænde grillen.",
      skip: "I skal røge en lakseside i timer — køb labyrint-bakken.",
      query: "røgpistol",
      label: "Steba Smoking Box Smoke Gun",
      guideHref: "/grej/roegpistol-smoking-gun",
      guideLabel: "Røgpistol-testen",
    },
  ],
};

const ISMASKINE: GrejDecisionConfig = {
  id: "ismaskine",
  title: "Vælg ismaskine",
  intro: "Ét spørgsmål. Kompressor til jævn kulde og batch to — eller fryse-skål når det er én vanilje om året.",
  startStepId: "freq",
  steps: [
    {
      id: "freq",
      question: "Hvor ofte laver I is?",
      choices: [
        {
          id: "often",
          label: "Ofte / flere batches",
          hint: "Sommer, dessert, batch to med det samme",
          outcomeId: "compressor",
        },
        {
          id: "rare",
          label: "Sjældent / én gang",
          hint: "Nytår, én vanilje, fryserplads",
          outcomeId: "bowl",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "compressor",
      title: "Ismaskine med kompressor",
      summary:
        "Mini-fryser med motor. Holder kulden hele vejen — mindre krystaller, batch to uden 24 timer i fryseren. Dyr, tung, larmer.",
      buy: "I laver is mere end tre gange om sommeren og hader at vente på en fryse-skål.",
      skip: "Det er én batch om året — så er skål-maskinen nok.",
      query: "ismaskine kompressor",
      label: "Magimix Gelato Expert",
      guideHref: "/grej/ismaskine-kompressor-vs-fryseelement",
      guideLabel: "Kompressor vs. fryse-skål",
    },
    {
      id: "bowl",
      title: "Ismaskine med fryse-skål",
      summary:
        "Skål 24 timer i fryseren, én batch, så i fryseren igen. Billig. Glemmer I skålen, får I milkshake.",
      buy: "I laver is sjældent og har plads til skålen i fryseren et døgn i forvejen.",
      skip: "I vil køre batch to med det samme — kompressor vinder.",
      query: "ismaskine fryseelement",
      label: "Wilfa ICM-C15",
      guideHref: "/grej/ismaskine-kompressor-vs-fryseelement",
      guideLabel: "Kompressor vs. fryse-skål",
    },
  ],
};

const MANDOLIN: GrejDecisionConfig = {
  id: "mandolin",
  title: "Vælg mandolinjern",
  intro: "To spørgsmål. Benriner til tempo — eller slede når sikkerhed betyder mere end sekunder.",
  startStepId: "priority",
  steps: [
    {
      id: "priority",
      question: "Hvad er vigtigst?",
      choices: [
        {
          id: "speed",
          label: "Skarpest og hurtigst",
          hint: "Åben klinge + handske",
          outcomeId: "benriner",
        },
        {
          id: "safety",
          label: "Slede / begynder-sikkerhed",
          hint: "Fingrene væk fra klingen",
          nextStepId: "sled-type",
        },
      ],
    },
    {
      id: "sled-type",
      question: "Simpel slede eller V-skærer med indsatser?",
      choices: [
        {
          id: "simple",
          label: "Simpel slede (OXO-type)",
          hint: "Færre dele, nem start",
          outcomeId: "oxo",
        },
        {
          id: "vtype",
          label: "V-skærer + indsatser",
          hint: "Allround, fylder mere",
          outcomeId: "borner",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "benriner",
      title: "Benriner Super",
      summary:
        "Japansk åben mandolin: skarpest, hurtigst, udskiftelige blade. Ærlig risiko — brug skærehandske når sleden slipper.",
      buy: "I skærer fennikel, kartoffel og kål ofte og vil have restaurant-tempo.",
      skip: "I nægter åben klinge — så vælg OXO eller Börner med slede.",
      query: "mandolinjern",
      label: "Benriner Super mandolinjern",
      guideHref: "/grej/mandolinjern",
      guideLabel: "Mandolin-typeguiden",
    },
    {
      id: "oxo",
      title: "OXO Good Grips Mandolin",
      summary:
        "Slede + håndtag. God til begyndere der faktisk bruger sleden. Langsommere end Benriner — fingrene takker.",
      buy: "I vil have sikkerhed først og skærer i hverdagen uden restaurant-tempo.",
      skip: "I vil have skarpest muligt og accepterer handske — Benriner vinder.",
      query: "OXO mandolin",
      label: "OXO Good Grips Mandolinjern",
      guideHref: "/grej/mandolinjern",
      guideLabel: "Mandolin-typeguiden",
    },
    {
      id: "borner",
      title: "Börner V3 Mandolin",
      summary:
        "V-skærer med slede og indsatser. Allround til julienne og tynde skiver — flere dele at vaske, mere skab-plads.",
      buy: "I vil have slede + flere snitmønstre og accepterer mere opvask.",
      skip: "I vil have færrest dele — OXO — eller maksimal skarphed — Benriner.",
      query: "Börner mandolin",
      label: "Börner V3 Mandolin",
      guideHref: "/grej/mandolinjern",
      guideLabel: "Mandolin-typeguiden",
    },
  ],
};

const ROTISSERI: GrejDecisionConfig = {
  id: "rotisseri",
  title: "Vælg rotisseri-setup",
  intro: "Ét spørgsmål. Universal-motor til den grill I har — eller kuglegrill først hvis I mangler ilden.",
  startStepId: "have-grill",
  steps: [
    {
      id: "have-grill",
      question: "Har I allerede grill med plads til spyd?",
      choices: [
        {
          id: "yes",
          label: "Ja — vi mangler motor/spyd",
          hint: "And, ananas, flæskesteg",
          outcomeId: "kit",
        },
        {
          id: "no",
          label: "Nej — vi mangler grillen",
          hint: "Rotisseri uden ild er pynt",
          outcomeId: "kugle",
        },
      ],
    },
  ],
  outcomes: [
    {
      id: "kit",
      title: "Universal rotisseri-kit",
      summary:
        "Motor + spyd der passer bredden. Mål åbningen, tjek kg-rating. Metalgear. Balance and før I tænder — ubalance slår motoren ihjel.",
      buy: "I laver hel fugl, porchetta eller show-ananas mere end to gange om året på en grill I allerede har.",
      skip: "I mangler stadig grillen — køb kugle eller gas først. Pølse på rist behøver ikke motor.",
      query: "rotisseri grill universal",
      label: "Weber rotisserie til Spirit",
      guideHref: "/grej/rotisseri-til-grillen",
      guideLabel: "Rotisseri-købsguiden",
    },
    {
      id: "kugle",
      title: "Weber Master-Touch GBS (kul)",
      summary:
        "Først ild og låg — så rotisseri. Kuglen er indgangen til indirekte varme. Rotisseri-kit kommer bagefter, når bredde og vægt matcher.",
      buy: "I vil have grill + senere rotisseri, og røg/weekend er OK.",
      skip: "Grillen står der allerede — køb kun motor og spyd. Vil have gas-hastighed: se vælg gasgrill.",
      query: "kuglegrill kul",
      label: "Weber Master-Touch GBS E-5755",
      guideHref: "/grej/vaelg-kulgrill",
      guideLabel: "Vælg kulgrill eller gas",
    },
  ],
};

export const GREJ_DECISIONS: Record<GrejDecisionId, GrejDecisionConfig> = {
  airfryer: AIRFRYER,
  stoebjernspande: STOEBJERNSPANDE,
  trykkoger: TRYKKOGER,
  plancha: PLANCHA,
  pizzaovn: PIZZAOVN,
  stegetermometer: STEGETERMOMETER,
  gasgrill: GASGRILL,
  sousvide: SOUSVIDE,
  kaffe: KAFFE,
  dehydrator: DEHYDRATOR,
  fermentering: FERMENTERING,
  palaegsmaskine: PALAEGSMASKINE,
  vakuumpakker: VAKUUMPAKKER,
  koedhakker: KOEDHAKKER,
  stoebjernsgryde: STOEBJERNSGRYDE,
  stavblender: STAVBLENDER,
  blender: BLENDER,
  maelkeskummer: MAELKESKUMMER,
  kulgrill: KULGRILL,
  bagestaal: BAGESTAAL,
  roeremaskine: ROEREMASKINE,
  koldroegning: KOLDROEGNING,
  ismaskine: ISMASKINE,
  mandolin: MANDOLIN,
  rotisseri: ROTISSERI,
};

export function getGrejDecision(
  id: string
): GrejDecisionConfig | undefined {
  if (id in GREJ_DECISIONS) {
    return GREJ_DECISIONS[id as GrejDecisionId];
  }
  return undefined;
}
