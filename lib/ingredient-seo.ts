import { ingredientNavBySlug } from "@/lib/ingredient-nav";
import { SEASON_NAV_LABELS } from "@/lib/season-nav";

export interface IngredientPriceRunner {
  query: string;
  label?: string;
  productId?: string;
}

export interface IngredientSeoEntry {
  slug: string;
  /** Bruges i meta description (max ~155 tegn). */
  metaDescription: string;
  /** Overskrift under opskriftsgridet. */
  heading?: string;
  /** 2–4 afsnit om råvaren. */
  paragraphs: readonly string[];
  /** Valgfri grej-widget — udelades hvis ikke sat. */
  priceRunner?: IngredientPriceRunner;
}

/**
 * Kurateret SEO + grej til råvarer med idéer.
 * Øvrige indexable råvarer får fallback via getIngredientSeo().
 */
export const INGREDIENT_SEO: readonly IngredientSeoEntry[] = [
  {
    slug: "spidskaal",
    metaDescription:
      "Spidskål er mild, sød og hurtig at tilberede — find opskrifter, tips til sæson og grej til at snitte den fint.",
    paragraphs: [
      "Spidskål er den hurtige kål: mildere end hvidkål, sødere i snitfladen, og den falder sammen på panden uden at miste bid. Den egner sig til både salat, wok, wraps og flødestuvning.",
      "Sæsonen topper fra sensommer til vinter. Vælg faste hoveder uden gule blade. Yderbladene kan være lidt seje — brug dem til fond, eller snit dem fint.",
      "Madspildstip: et halvt hoved holder sig i køleskabet i flere dage, hvis du pakker snitfladen ind. Fintsnittet spidskål bliver hurtigere slatten — snit lige før brug, eller massér med dressing.",
    ],
    priceRunner: {
      query: "OXO mandolin",
      label: "Mandolin til spidskål",
    },
  },
  {
    slug: "rosenkaal",
    metaDescription:
      "Rosenkål smager bedst ved høj varme — bagt, stegt eller rå. Se opskrifter, sæsontips og grej til tynde skiver.",
    paragraphs: [
      "Rosenkål har fået en renæssance, fordi høj varme forvandler bitterhed til sødme. Halverede rosenkål med dyb skorpe på snitfladen smager helt anderledes end kogte hele.",
      "De er i sæson fra efterår til tidligt forår — og tåler frost. Små, faste hoveder er mildere; store, løse kan smage mere «kål».",
      "Brug yderbladene til chips i airfryeren, midten til pande eller gratin, og de rå skiver til vintersalat med æble, appelsin eller granatæble.",
    ],
    priceRunner: {
      query: "OXO mandolin",
      label: "Mandolin til rosenkålssalat",
    },
  },
  {
    slug: "hokkaido",
    metaDescription:
      "Hokkaido er efterårets taknemmelige græskar — skræl kan spises, kødet bliver cremet. Opskrifter, tips og grej.",
    paragraphs: [
      "Hokkaido er det orange græskar, der redder både supper, puréer, boller og dessert. Skrællen er spiselig, når den er tynd og ren — ellers skræl dybt og brug kødet.",
      "Holdbarheden er lang på køligt sted. Et helt hokkaido kan ligge uger. Skåret frugt skal bruges hurtigt eller fryses som puré.",
      "Gem kernerne: skyl, tør, rist med salt. Puré i portioner er guld til kage, risotto og karry, når sæsonen er ovre.",
    ],
    priceRunner: {
      query: "dutch oven støbejern",
      label: "Dutch oven til hokkaido-gryder",
    },
  },
  {
    slug: "rucola",
    metaDescription:
      "Rucola mister hurtigt sprødheden — pesto, salater og hurtige retter redder bakken. Opskrifter og tips.",
    paragraphs: [
      "Rucola er peberagtig, frisk og utålmodig i køleskabet. Den bedste strategi er at bruge den hurtigt: pesto, salat, topping på pizza eller pasta.",
      "Vælg sprøde stilke uden slim. Slatten rucola kan stadig blendes til pesto med nødder, hvidløg og ost — det forlænger holdbarheden markant.",
      "Sommeren er højsæson, men bakker findes året rundt. Skyl kort, tør grundigt, og undgå at presse bladene flade i posen.",
    ],
    priceRunner: {
      query: "stavblender",
      label: "Stavblender til rucolapesto",
    },
  },
  {
    slug: "purloeg",
    metaDescription:
      "Purløg er den milde allium til dressing, dip og topping. Sådan bruger du en hel bakke op — og hvilket grej der hjælper.",
    paragraphs: [
      "Purløg giver frisk løgsmag uden den skarpe kant. Den hører sommeren til, men friskhakket fryser fint i små portioner til dressinger og omeletter.",
      "Snit med skarp kniv — en sløv kniv maser stilkene og giver bitre safter. Tilføj purløg til sidst i varme retter, så den grønne farve og aroma bliver.",
      "Rest-tip: bland med smør, creme fraiche eller yoghurt. Det er den hurtigste «red min bakke»-sauce til kartofler og fisk.",
    ],
    priceRunner: {
      query: "Microplane rivejern",
      label: "Fint rivejern / zester",
    },
  },
  {
    slug: "aerter",
    metaDescription:
      "Ærter — friske, frosne eller tørrede — er protein, sødme og farve. Opskrifter, sæson og tips til at bruge dem op.",
    paragraphs: [
      "Friske ærter er forår og tidlig sommer; frosne ærter er den ærlige hverdagsversion resten af året. Begge dele fungerer i supper, dips, risotto og side dishes.",
      "Friske bælge skal være knasende og grønne. Overmodne ærter bliver melede — brug dem i mos eller supper i stedet for salat.",
      "Tørrede flækærter er en anden historie: langsomt kogt, salt og mættende. De hører vintergryderne til.",
    ],
    priceRunner: {
      query: "stavblender",
      label: "Stavblender til ærtepuré",
    },
  },
  {
    slug: "persillerod",
    metaDescription:
      "Persillerod er den oversete vinterrod — nøddeagtig, fin og god til mos, suppe og bagning. Opskrifter og tips.",
    paragraphs: [
      "Persillerod forveksles ofte med pastinak, men smager mere af persille og jord. Den egner sig til fritter, cremet suppe, mos og ovnstegte både med honning.",
      "Sæsonen er efterår og vinter. Vælg faste rødder uden bløde pletter. Meget tykke rødder kan have en træagtig kerne — skær den væk.",
      "Skræl dybt, og brug den med det samme, eller læg snitfladen i koldt vand med lidt citron, så den ikke mørkner.",
    ],
    priceRunner: {
      query: "OXO mandolin",
      label: "Mandolin til rodfrugtsfritter",
    },
  },
  {
    slug: "aeble",
    metaDescription:
      "Æbler er efterårets mest taknemmelige råvare — til mos, crumble, chutney og salte gryder. Opskrifter og tips.",
    paragraphs: [
      "Æbler holder sig længe, smager både sødt og syrligt, og redder både dessert og det salte køkken. Syrlige sorter til kompot og sauce; sødere til snack og kage.",
      "Dansk æblesæson topper fra august til november, men lagrede æbler bærer vinteren. Bløde æbler er ikke spild — de er klar til mos, crumble og chutney.",
      "Skræl og kernehus kan koges til gele eller smides i fond. Brunede æbleskiver på panden løfter koteletter, medister og kål.",
    ],
    priceRunner: {
      query: "køkkenvægt digital",
      label: "Køkkenvægt til bagning",
    },
  },
  {
    slug: "groenkaal",
    metaDescription:
      "Grønkål er efterårets kraftigste blad — rå, cremet, ovnstegt eller som chips. Opskrifter, tips og grej.",
    paragraphs: [
      "Grønkål tåler frost og holder sig i køleskabet længere end de fleste salater. Den fungerer rå (masseret), stuvede i fløde, bagt med kant eller som chips.",
      "Fjern de tykke midterstokke til salat og chips; til gryderetter kan mere stilk være med, hvis den hakkes fint. Frossen grønkål er fin til stuvning og grød.",
      "Bitter? Mere fedme (smør, bacon, ost), mere syre (citron, æble) og høj varme. Det er den simple formel.",
    ],
    priceRunner: {
      query: "Ninja airfryer",
      label: "Airfryer til grønkålschips",
    },
  },
  {
    slug: "quinoa",
    metaDescription:
      "Quinoa er proteinrig, glutenfri basis — til salater, deller og one-pot. Sådan skyller, koger og bruger du den.",
    paragraphs: [
      "Quinoa er frø, ikke korn, og den mætter uden at tykke som pasta. Skyl den godt — saponinerne yderst smager bittert, hvis de ikke skylles væk.",
      "Kogforhold ca. 1:2 quinoa til væske. Den er færdig, når kimspiralen løsner sig. Afkøl til salat, eller brug den varm i gryderetter.",
      "Rest-quinoa holder sig flere dage i køl og er klar til madpakke, æggepandekager eller vegetariske deller.",
    ],
    priceRunner: {
      query: "køkkenvægt digital",
      label: "Køkkenvægt til quinoa",
    },
  },
  {
    slug: "hytteost",
    metaDescription:
      "Hytteost er protein til morgenmad, boller og bagværk. Opskrifter, tips til konsistens og hvad du kan bytte med.",
    paragraphs: [
      "Hytteost er blevet en søge-hit, fordi den er mild, proteinrig og nem at smyge ind i både sødt og salt. Til boller og pandekager giver den saftighed uden meget fedt.",
      "Vælg den konsistens, opskriften kalder på: tør/hytteost med store kerner til salater; cremet til blend og bagværk. Dræn gerne ekstra valle, hvis dejen skal holde.",
      "Åbnet bæger holder få dage. Brug resten i dressinger, omeletter eller som topping på bagt frugt.",
    ],
    priceRunner: {
      query: "køkkenvægt digital",
      label: "Køkkenvægt til hytteostboller",
    },
  },
  {
    slug: "burrata",
    metaDescription:
      "Burrata er flødeostens luksusfætter — blød midte, mild skorpe. Sådan serverer du den, og hvad du matcher med.",
    paragraphs: [
      "Burrata skal spises frisk og tempereret. Kold lige fra køl smager fladt; 20 minutter på bordet ændrer hele oplevelsen.",
      "Klassikeren er tomat, olie og salt — men den tåler også bagte græskar, rucola, citrus og lidt chili. Skær den ikke i små stykker; bræk den, så midten løber.",
      "Holdbarheden er kort. Køb tæt på servering, og brug resten samme dag i pasta eller på ristet brød.",
    ],
    priceRunner: {
      query: "Lodge støbejernspande",
      label: "Pande til ristet brød",
    },
  },
  {
    slug: "chorizo",
    metaDescription:
      "Chorizo giver fedt, røg og paprika til gryder og pander. Tips til mild vs stærk, og hvordan du bruger fedtet.",
    paragraphs: [
      "Chorizo er en smagsmotor: paprika, fedt og salt. Steg den først, og brug fedtet til løg, kål eller bønner — det er der, retten bliver god.",
      "Mild chorizo til hverdag; stærk til gryder, hvor fløde eller bønner bløder kanten. Skær i skiver til pande, tern til hash og supper.",
      "Spansk-style (ofte fast, skærefast) og frisk/rå pølse-agtig chorizo opfører sig forskelligt — følg opskriften, eller smag dig frem på stegefladen.",
    ],
    priceRunner: {
      query: "Lodge støbejernspande",
      label: "Støbejernspande til chorizo",
    },
  },
  {
    slug: "roedloeg",
    metaDescription:
      "Rødløg er sødere og flottere end gule — til sylt, tærte og salat. Opskrifter, tips og grej til tynde skiver.",
    paragraphs: [
      "Rødløg er den milde, farverige allium. Rå i salater, syltede til burgere, karamelliserede til tærter og kompotter til ost.",
      "Tynde skiver er forskellen på «løg i munden» og «elegant lag». En mandolin gør det hurtigt — eller en skarp kniv og tålmodighed.",
      "Efter syltning holder de uger i køl. Karamelliserede rødløg kan fryses i små portioner til pizza og omeletter.",
    ],
    priceRunner: {
      query: "OXO mandolin",
      label: "Mandolin til rødløg",
    },
  },
  {
    slug: "roedspaette",
    metaDescription:
      "Rødspætte steges kort i smør, hel eller som filet. Opskrifter til pande, ovn, grill og airfryer.",
    paragraphs: [
      "Rødspætte er en fladfisk med tyndt kød. Den er færdig, når kødet lige slipper benet — et minut for længe, og den bliver tør og trevlet.",
      "Filet på pande: tør fisken, vend i rugmel eller bare salt, og steg i brunt smør. Hel fisk i ovn, på grill eller i salt bager længere, men samme regel: saften skal blive i kødet.",
      "Persillesovs, rejer og dild er det klassiske følge. Citron til sidst, ikke i panden fra start — syren koger fisken færdig, før skorpen er der.",
    ],
  },
  {
    slug: "kammusling",
    metaDescription:
      "Kammuslinger skal være tørre og panden hård. Kort steg, brunet smør, og de må ikke koge i deres egen væske.",
    paragraphs: [
      "En kammusling er færdig på et minut eller to pr. side. Læg den på en pande, der allerede er varm, og lad den ligge, til der er en brun kant. Vend én gang.",
      "Våde muslinger damper. Dup dem tørre, og salt lige før de rammer panden. Står de i en pyramide, koger de i stedet for at stege — giv dem plads.",
      "Brunet smør, hasselnød, chili og lime er nok. Sovs, der koger længe, gør den søde muskel sej.",
    ],
  },
  {
    slug: "oerred",
    metaDescription:
      "Ørred er magerere end laks og bliver tør, hvis den står for længe. Opskrifter med hel fisk og filet.",
    paragraphs: [
      "Ørred smager finere end laks og har mindre fedt til at redde en for lang stegning. Hel fisk over bål med rugmel og smør, eller filet i sous vide, hvor temperaturen ikke løber løbsk.",
      "Tør fisken. Salt i god tid på hel fisk, så skindet kan blive sprødt. Filet skal have skorpe på den ene side og stadig være saftig i midten.",
      "Citron, dild og peberrod hører til. Den tåler ikke den samme hårde rub som en fed laks.",
    ],
  },
];

const seoBySlug = new Map(INGREDIENT_SEO.map((entry) => [entry.slug, entry]));

function seasonPhrase(seasonSlugs: readonly string[] | undefined): string {
  if (!seasonSlugs?.length) return "året rundt";
  const labels = seasonSlugs
    .map((slug) => SEASON_NAV_LABELS[slug] ?? slug)
    .filter(Boolean);
  if (labels.length === 0) return "året rundt";
  if (labels.length === 1) return labels[0].toLowerCase();
  if (labels.length === 2) {
    return `${labels[0].toLowerCase()} og ${labels[1].toLowerCase()}`;
  }
  return `${labels
    .slice(0, -1)
    .map((l) => l.toLowerCase())
    .join(", ")} og ${labels[labels.length - 1].toLowerCase()}`;
}

function buildFallbackSeo(
  slug: string,
  name: string,
  seasonSlugs?: readonly string[]
): IngredientSeoEntry {
  const lower = name.toLowerCase();
  const season = seasonPhrase(seasonSlugs);
  return {
    slug,
    metaDescription: `Opskrifter med ${lower} på Saltet — tips til sæson, tilberedning og at få brugt resten op.`,
    paragraphs: [
      `${name} er en fast råvare i Saltets opskrifter — fra hurtige hverdagsretter til sæsongryder. Her samler vi inspiration, så du kan bruge det, du allerede har i køleskabet eller på lager.`,
      `Sæsonmæssigt hører ${lower} typisk til ${season}. Køb frisk, når kvaliteten er bedst, og tænk i restemad: mos, supper, salater og fritter er ofte den bedste vej, når noget skal bruges op.`,
      `Gå opskrifterne igennem ovenfor, eller hop videre i råvareindekset, hvis du har flere ting, der skal matches i samme måltid.`,
    ],
  };
}

export function getIngredientSeo(
  slug: string
): IngredientSeoEntry | undefined {
  const curated = seoBySlug.get(slug);
  if (curated) return curated;

  const nav = ingredientNavBySlug(slug);
  if (!nav) return undefined;
  return buildFallbackSeo(nav.slug, nav.name, nav.seasonSlugs);
}
