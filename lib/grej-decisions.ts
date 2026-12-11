/**
 * Beslutningstræer til grej-valg — hvert leaf lander i en PriceRunner-query
 * der findes i PRICERUNNER_PRODUCTS.
 */

export type GrejDecisionId = "airfryer" | "stoebjernspande" | "trykkoger";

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

export const GREJ_DECISIONS: Record<GrejDecisionId, GrejDecisionConfig> = {
  airfryer: AIRFRYER,
  stoebjernspande: STOEBJERNSPANDE,
  trykkoger: TRYKKOGER,
};

export function getGrejDecision(
  id: string
): GrejDecisionConfig | undefined {
  if (id in GREJ_DECISIONS) {
    return GREJ_DECISIONS[id as GrejDecisionId];
  }
  return undefined;
}
