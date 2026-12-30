import { getTopicNav, recipeMatchesTopic } from "./topic-nav";
import { getAllRecipes } from "./recipes";
import { slugifyTag } from "./slug";
import type { Recipe, Topic } from "./types";

export const topics: Topic[] = [
  {
    slug: "sovs",
    name: "Sovs",
    headline: "Sovs opskrifter",
    description:
      "Bearnaise, brun sovs, aioli, remoulade og dips — saucer og tilbehør på tværs af pande, grill, ovn og airfryer.",
  },
  {
    slug: "olier",
    name: "Olier",
    headline: "Olie opskrifter",
    description:
      "Chiliolie, urteolier og smagsolier — hjemmelavede olier til pasta, grill, salat og dumplings.",
  },
  {
    slug: "kage",
    name: "Kage",
    headline: "Kage opskrifter",
    description:
      "Banankage, scones, muffins og pandekager — bagværk fra airfryer, ovn og pande uden unødig fuss.",
  },
  {
    slug: "dessert",
    name: "Dessert",
    headline: "Dessert opskrifter",
    description:
      "Dessert, is og chokolade — sødt til sidst, uanset om du bager, steger eller køler ned.",
  },
  {
    slug: "kaffe",
    name: "Kaffe",
    headline: "Kaffe opskrifter",
    description:
      "Kaffe med kant — koldbryg, espresso tonic, bulletproof og iskaffe. Fokus på temperatur, kværn, udtræk og grej, ikke café-menu.",
  },
  {
    slug: "mad-med-kaffe",
    name: "Mad med kaffe",
    headline: "Opskrifter med kaffe",
    description:
      "Kaffe i maden — rubs, brisket, affogato og det søde til kanden. Ikke en café-guide, men kitchen session med kaffe som ingrediens.",
  },
  {
    slug: "pasta",
    name: "Pasta",
    headline: "Pasta opskrifter",
    description:
      "Pasta i alle afskygninger — hurtige hverdagsretter og festmad med sauce, kød eller grønt.",
  },
  {
    slug: "suppe",
    name: "Suppe",
    headline: "Suppe opskrifter",
    description:
      "Varmende supper til efterår og vinter — gryde, trykkoger og det der gør en kedelig dag bedre.",
  },
  {
    slug: "salat",
    name: "Salat",
    headline: "Salat opskrifter",
    description:
      "Salater til frokost og middag — friske, mættende og nemme at skalere op til flere.",
  },
  {
    slug: "kylling",
    name: "Kylling",
    headline: "Kyllinge opskrifter",
    description:
      "Hel kylling, bryst og lår — fra hurtig hverdagsmad til grill og ovn med sprødt skind.",
  },
  {
    slug: "fisk",
    name: "Fisk",
    headline: "Fiske opskrifter",
    description:
      "Laks, torsk, sild og aborre — fisk på pande, i ovn, på grill og som pålæg.",
  },
  {
    slug: "vegetar",
    name: "Vegetar",
    headline: "Vegetar opskrifter",
    description:
      "Grønt, bælgfrugter og svampe — mættende vegetarmad uden at det bliver kedeligt.",
  },
  {
    slug: "broed",
    name: "Brød",
    headline: "Brød opskrifter",
    description:
      "Hvedebrød, rugbrød, focaccia og fladbrød — bagt i ovn, Dutch Oven, pizzaovn og airfryer.",
  },
  {
    slug: "snack",
    name: "Snack",
    headline: "Snack opskrifter",
    description:
      "Snacks, forretter og småretter — til madpakke, fest eller når sulten melder sig mellem måltiderne.",
  },
  {
    slug: "noedder",
    name: "Nødder",
    headline: "Nødde opskrifter",
    description:
      "Mandler, cashew, valnødder, peanuts, pistacier — plus græskarkerner, solsikkekerner, edamame og kikærter som snack.",
  },
  {
    slug: "palaeg",
    name: "Pålæg",
    headline: "Pålægs opskrifter",
    description:
      "Hjemmelavet pålæg til smørrebrød — sild, salater, fedt og det der gør frokosten bedre.",
  },
  {
    slug: "kartofler",
    name: "Kartofler",
    headline: "Kartoffel opskrifter",
    description:
      "Kartofler, rösti, pommes og fritter — det klassiske tilbehør i alle afskygninger.",
  },
  {
    slug: "ost",
    name: "Ost",
    headline: "Ost opskrifter",
    description:
      "Retter med ost i centrum — gratin, pizza, dips og det der smelter godt.",
  },
  {
    slug: "tilbehoer",
    name: "Tilbehør",
    headline: "Tilbehørs opskrifter",
    description:
      "Grønt, kartofler og det ekstra til hovedretten — sides der holder hele måltidet sammen.",
  },
  {
    slug: "oksekoed",
    name: "Oksekød",
    headline: "Oksekøds opskrifter",
    description:
      "Bøf, entrecôte og mørbrad — oksekød på grill, pande, ovn og støbejern.",
  },
  {
    slug: "svinekoed",
    name: "Svinekød",
    headline: "Svinekøds opskrifter",
    description:
      "Flæskesteg, ribben, medister og svin på tværs af ovn, grill, gryde og pande.",
  },
  {
    slug: "lam",
    name: "Lam",
    headline: "Lam opskrifter",
    description:
      "Lammekølle, koteletter og lam på grill, i gryde og på spyd — til påske, søndag og hverdag.",
  },
  {
    slug: "vildt",
    name: "Vildt",
    headline: "Vildt opskrifter",
    description:
      "Fasan, vildsvin og gryder med enebær og svampe — vildt i gryde, på bål og i ovn.",
  },
  {
    slug: "and",
    name: "And",
    headline: "Ande opskrifter",
    description:
      "Hel and, andebryst og sprødt skind — til Mortensaften, jul og en almindelig søndag.",
  },
  {
    slug: "frokost",
    name: "Frokost",
    headline: "Frokost opskrifter",
    description:
      "Retter til frokostbordet — smørrebrød, salater, pålæg og det der holder til en lang middagspause.",
  },
  {
    slug: "morgenmad",
    name: "Morgenmad",
    headline: "Morgenmad og brunch",
    description:
      "Æg, grød, pandekager og det der kan stå på bordet, når folk vågner i utakt.",
  },
  {
    slug: "madpakke",
    name: "Madpakke",
    headline: "Madpakke opskrifter",
    description:
      "Mad der tåler en madkasse — boller, salater og rester, der stadig smager godt, når de er kolde.",
  },
  {
    slug: "aftensmad",
    name: "Aftensmad",
    headline: "Aftensmad",
    description:
      "Hverdagsretter til aftensbordet — gryde, pande og ovn, når klokken er mere sulten end festlig.",
  },
  {
    slug: "vegansk",
    name: "Vegansk",
    headline: "Veganske opskrifter",
    description:
      "Retter uden animalsk — pesto, dressing og fermenteret, hvor smagen kommer fra fedt, syre og umami.",
  },
  {
    slug: "smoerrebroed",
    name: "Smørrebrød",
    headline: "Smørrebrøds opskrifter",
    description:
      "Klassisk dansk frokost — hjemmelavet pålæg, sild og salater til det åbne ansigt.",
  },
  {
    slug: "bacon",
    name: "Bacon",
    headline: "Bacon opskrifter",
    description:
      "Sprødt bacon som hovedrolle — breakfast, topping, wrap og det der gør det hele bedre.",
  },
  {
    slug: "deli",
    name: "Deli",
    headline: "Deli-projekter",
    description:
      "Tålmodighed, saltprocenter og intens umami — koldrøget laks, pastrami, rullepølse, bacon og jerky som fulde deli-sessions.",
  },
  {
    slug: "pizza",
    name: "Pizza",
    headline: "Pizza opskrifter",
    description:
      "Pizza og calzone — fra pizzaovn og grill til airfryer og støbejern.",
  },
  {
    slug: "chili",
    name: "Chili",
    headline: "Chili opskrifter",
    description:
      "Chili con carne, vegetar-chili og varme gryderetter med bid i.",
  },
  {
    slug: "one-pot",
    name: "One pot",
    headline: "One-pot-opskrifter",
    description:
      "One-pot-opskrifter — alt i én gryde, pande eller fad. Mindre opvask, mere smag.",
  },
  {
    slug: "dansk-klassiker",
    name: "Dansk klassiker",
    headline: "Danske klassikere",
    description:
      "Mormor-mad og danske favoritter — frikadeller, brun sovs og det der smager af barndom.",
  },
  {
    slug: "protein",
    name: "Protein & Funktionelt",
    headline: "Protein & Funktionelt",
    description:
      "Proteinpulver, hytteost og sunde bage-alternativer uden fitness-brochure — tekstur, mæthed og teknik der faktisk virker.",
  },
  {
    slug: "festmad",
    name: "Festmad",
    headline: "Festmad",
    description:
      "Retter til gæster og særlige lejligheder — imponerende uden at stå i køkkenet hele dagen.",
  },
  {
    slug: "hvidloeg",
    name: "Hvidløg",
    headline: "Hvidløgs opskrifter",
    description:
      "Retter med hvidløg i centrum — rost, confiteret, marinader og alt det aromatiske.",
  },
  {
    slug: "keto",
    name: "Low-Carb & Keto",
    headline: "Low-Carb & Keto",
    description:
      "Carnivore, keto og elektrolytter — maksimal skorpe, umami og salt, når kulhydraterne er skåret væk.",
  },
  {
    slug: "carnivore-koekken",
    name: "Carnivore-køkkenet",
    headline: "Carnivore & keto i køkkenet",
    description:
      "Kød, æg og fedt med maksimal smag — tørsaltning, støbejern og skorpe, når kulhydraterne er valgt fra. Ikke en kur. Teknik.",
  },
  {
    slug: "low-carb-umami",
    name: "Low-carb umami",
    headline: "Low-carb umami",
    description:
      "Erstat sukker med salt, fermentering og dehydrering — dyb umami uden krydderisaucer fulde af stivelse.",
  },
  {
    slug: "elektrolyt-koekken",
    name: "Elektrolyt-køkkenet",
    headline: "Elektrolyt-køkkenet",
    description:
      "Salt, mineraler og bone broth når kulhydraterne ryger — hvorfor kvalitetssalt holder energien, uden slankesprog.",
  },
];

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getAllTopicSlugs(): string[] {
  return topics.map((t) => t.slug);
}

export function recipeMatchesTopicSlug(
  recipe: Pick<Recipe, "tags">,
  topicSlug: string
): boolean {
  const nav = getTopicNav(topicSlug);
  if (!nav) return false;
  return recipeMatchesTopic(recipe.tags, nav, slugifyTag);
}

export function getRecipesByTopic(slug: string): Recipe[] {
  return getAllRecipes().filter((recipe) =>
    recipeMatchesTopicSlug(recipe, slug)
  );
}

function pickTopicCover(matching: Recipe[]): Recipe | undefined {
  if (matching.length === 0) return undefined;
  const featured = matching.filter((recipe) => recipe.featured);
  const pool = featured.length > 0 ? featured : matching;
  return [...pool].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )[0];
}

export function getTopicCounts(): {
  topic: Topic;
  count: number;
  image: string;
  imageAlt: string;
}[] {
  const recipes = getAllRecipes();
  return topics.flatMap((topic) => {
    const matching = recipes.filter((recipe) =>
      recipeMatchesTopicSlug(recipe, topic.slug)
    );
    if (matching.length === 0) return [];

    const cover = pickTopicCover(matching);
    return [
      {
        topic,
        count: matching.length,
        image: topic.image ?? cover?.image ?? "",
        imageAlt: topic.imageAlt ?? cover?.imageAlt ?? topic.name,
      },
    ];
  });
}
