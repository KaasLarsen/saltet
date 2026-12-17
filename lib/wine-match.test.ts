import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { matchWineFromList, type WineMatchFields } from "./wine-match.ts";
import { WINE_NAV } from "./wine-nav.ts";
import { getAffiliateOffer } from "./affiliate.ts";
import { PRICERUNNER_PRODUCTS } from "./pricerunner-products.ts";
import {
  getAllWinePairings,
  getRelatedWineRecipes,
  getWinePairing,
  matchWinePairing,
} from "./wine.ts";

const FIXTURES: WineMatchFields[] = [
  {
    slug: "flaeskesteg",
    dish: "Flæskesteg",
    aliases: ["flæskesteg", "flæsk", "svinekød", "svinesteg"],
  },
  {
    slug: "and",
    dish: "And",
    aliases: ["and", "andesteg", "juleand", "mortensaften"],
  },
  {
    slug: "boef",
    dish: "Bøf",
    aliases: [
      "bøf",
      "oksekød",
      "ribeye",
      "entrecote",
      "oksemørbrad",
      "cote de boeuf",
    ],
  },
  {
    slug: "kylling",
    dish: "Kylling",
    aliases: ["kylling", "grillkylling", "kyllingelår", "kyllingebøf", "kyllingebøffer"],
  },
  {
    slug: "laks",
    dish: "Laks",
    aliases: ["laks", "lakseside", "gravad laks"],
  },
  {
    slug: "pizza",
    dish: "Pizza",
    aliases: ["pizza", "margherita"],
  },
  {
    slug: "nytaar",
    dish: "Nytår",
    aliases: ["nytår", "nytaar", "champagne", "bobler", "cava"],
  },
  {
    slug: "moerbrad",
    dish: "Svinemørbrad",
    aliases: ["svinemørbrad"],
  },
  {
    slug: "culotte",
    dish: "Skinkeculotte",
    aliases: ["skinkeculotte", "juleskinke", "glaseret skinke"],
  },
  {
    slug: "lam",
    dish: "Lam",
    aliases: ["lam", "lammekølle", "fårikål"],
  },
  {
    slug: "burger",
    dish: "Burger",
    aliases: ["burger", "burgere", "smash burger"],
  },
  {
    slug: "torsk",
    dish: "Torsk",
    aliases: ["torsk", "torskefilet", "nytårstorsk"],
  },
  {
    slug: "muslinger",
    dish: "Muslinger",
    aliases: ["muslinger", "blåmuslinger", "kammuslinger"],
  },
  {
    slug: "pasta",
    dish: "Pasta",
    aliases: ["pasta", "bolognese", "lasagne", "kødsovs"],
  },
];

function rank(slug: string): number {
  const index = FIXTURES.findIndex((item) => item.slug === slug);
  return index === -1 ? FIXTURES.length : index;
}

describe("matchWineFromList", () => {
  it("matcher flæskesteg på æ, ae og præfiks", () => {
    assert.equal(matchWineFromList("flæskesteg", FIXTURES, rank)?.slug, "flaeskesteg");
    assert.equal(matchWineFromList("FLAESKESTEG", FIXTURES, rank)?.slug, "flaeskesteg");
    assert.equal(matchWineFromList("flæsk", FIXTURES, rank)?.slug, "flaeskesteg");
    assert.equal(
      matchWineFromList("vin til flæskesteg", FIXTURES, rank)?.slug,
      "flaeskesteg"
    );
  });

  it("matcher and og nytår uden at bytte om på dem", () => {
    assert.equal(matchWineFromList("and", FIXTURES, rank)?.slug, "and");
    assert.equal(matchWineFromList("Andesteg", FIXTURES, rank)?.slug, "and");
    assert.equal(matchWineFromList("juleand", FIXTURES, rank)?.slug, "and");
    assert.equal(matchWineFromList("nytår", FIXTURES, rank)?.slug, "nytaar");
    assert.equal(matchWineFromList("nytaar", FIXTURES, rank)?.slug, "nytaar");
    assert.equal(matchWineFromList("champagne", FIXTURES, rank)?.slug, "nytaar");
    assert.equal(matchWineFromList("cava", FIXTURES, rank)?.slug, "nytaar");
  });

  it("matcher bøf, kylling, laks og pizza uden at stjæle naboerne", () => {
    assert.equal(matchWineFromList("bøf", FIXTURES, rank)?.slug, "boef");
    assert.equal(matchWineFromList("oksekød", FIXTURES, rank)?.slug, "boef");
    assert.equal(matchWineFromList("kylling", FIXTURES, rank)?.slug, "kylling");
    assert.equal(matchWineFromList("kyllingebøf", FIXTURES, rank)?.slug, "kylling");
    assert.equal(matchWineFromList("laks", FIXTURES, rank)?.slug, "laks");
    assert.equal(matchWineFromList("pizza", FIXTURES, rank)?.slug, "pizza");
    assert.equal(matchWineFromList("svinemørbrad", FIXTURES, rank)?.slug, "moerbrad");
    assert.equal(matchWineFromList("skinkeculotte", FIXTURES, rank)?.slug, "culotte");
    assert.equal(matchWineFromList("torsk", FIXTURES, rank)?.slug, "torsk");
    assert.equal(matchWineFromList("lammekølle", FIXTURES, rank)?.slug, "lam");
    assert.equal(matchWineFromList("burger", FIXTURES, rank)?.slug, "burger");
    assert.equal(matchWineFromList("bolognese", FIXTURES, rank)?.slug, "pasta");
    assert.equal(matchWineFromList("muslinger", FIXTURES, rank)?.slug, "muslinger");
    assert.equal(matchWineFromList("oksemørbrad", FIXTURES, rank)?.slug, "boef");
    assert.equal(matchWineFromList("mørbrad", FIXTURES, rank), null);
    assert.equal(matchWineFromList("culotte", FIXTURES, rank), null);
    assert.equal(matchWineFromList("kalveculotte", FIXTURES, rank), null);
  });

  it("afviser tomme og for løse søgninger", () => {
    assert.equal(matchWineFromList("   ", FIXTURES, rank), null);
    assert.equal(matchWineFromList("steg", FIXTURES, rank), null);
    assert.equal(matchWineFromList("vin", FIXTURES, rank), null);
  });
});

describe("vin-indhold", () => {
  it("har nav-siderne med tre flasker hver", () => {
    const pairings = getAllWinePairings();
    assert.deepEqual(
      pairings.map((pairing) => pairing.slug),
      WINE_NAV.map((item) => item.slug)
    );
    for (const pairing of pairings) {
      assert.equal(pairing.picks.length, 3, pairing.slug);
      for (const pick of pairing.picks) {
        assert.ok(getAffiliateOffer(pick.offerId), pick.offerId);
      }
      if (pairing.blendOfferId) {
        assert.ok(getAffiliateOffer(pairing.blendOfferId), pairing.blendOfferId);
      }
      assert.ok(pairing.extraPick, `${pairing.slug} extra`);
      assert.ok(
        pairing.extraPick && getAffiliateOffer(pairing.extraPick.offerId),
        pairing.extraPick?.offerId
      );
      assert.equal(
        getRelatedWineRecipes(pairing).length,
        pairing.relatedRecipes.length,
        pairing.slug
      );
      const page = getWinePairing(pairing.slug);
      assert.ok(page, pairing.slug);
      assert.ok(
        page && page.content.length > 800,
        `${pairing.slug} tekst`
      );
      const priceRunner = page?.priceRunner ?? pairing.priceRunner;
      assert.ok(priceRunner, `${pairing.slug} priceRunner`);
      const mapped = priceRunner
        ? PRICERUNNER_PRODUCTS[priceRunner.query]
        : undefined;
      assert.ok(mapped?.productId, priceRunner?.query);
      assert.ok(mapped?.categoryId, priceRunner?.query);
    }
  });

  it("matcher de rigtige sider fra indholdet", () => {
    assert.equal(matchWinePairing("flæskesteg")?.slug, "flaeskesteg");
    assert.equal(matchWinePairing("andesteg")?.slug, "and");
    assert.equal(matchWinePairing("nytårsaften")?.slug, "nytaar");
    assert.equal(matchWinePairing("bøf")?.slug, "boef");
    assert.equal(matchWinePairing("kyllingebøf")?.slug, "kylling");
    assert.equal(matchWinePairing("laks")?.slug, "laks");
    assert.equal(matchWinePairing("pizza")?.slug, "pizza");
    assert.equal(matchWinePairing("svinemørbrad")?.slug, "moerbrad");
    assert.equal(matchWinePairing("skinkeculotte")?.slug, "culotte");
    assert.equal(matchWinePairing("torsk")?.slug, "torsk");
    assert.equal(matchWinePairing("lam")?.slug, "lam");
    assert.equal(matchWinePairing("burger")?.slug, "burger");
    assert.equal(matchWinePairing("bolognese")?.slug, "pasta");
    assert.equal(matchWinePairing("kammuslinger")?.slug, "muslinger");
    assert.equal(matchWinePairing("oksemørbrad")?.slug, "boef");
    assert.equal(matchWinePairing("kyllingebøf")?.slug, "kylling");
    assert.equal(matchWinePairing("laks")?.slug, "laks");
    assert.equal(matchWinePairing("mørbrad"), null);
    assert.equal(matchWinePairing("culotte"), null);
    assert.equal(matchWinePairing("culotte"), null);
    assert.equal(matchWinePairing("kalveculotte")?.slug, "kalv");
    assert.equal(matchWinePairing("gås")?.slug, "gaas");
    assert.equal(matchWinePairing("andebryst")?.slug, "and");
    assert.equal(matchWinePairing("kalkun")?.slug, "kalkun");
    assert.equal(matchWinePairing("rådyr")?.slug, "vildt");
    assert.equal(matchWinePairing("hjort")?.slug, "vildt");
    assert.equal(matchWinePairing("roastbeef")?.slug, "roastbeef");
    assert.equal(matchWinePairing("oksekød")?.slug, "boef");
    assert.equal(matchWinePairing("steg"), null);
    assert.equal(matchWinePairing("stegt flæsk")?.slug, "stegt-flaesk");
    assert.equal(matchWinePairing("flæsk")?.slug, "flaeskesteg");
    assert.equal(matchWinePairing("frikadeller")?.slug, "frikadeller");
    assert.equal(matchWinePairing("medister")?.slug, "medister");
    assert.equal(matchWinePairing("forloren hare")?.slug, "forloren-hare");
    assert.equal(matchWinePairing("svinekoteletter")?.slug, "svinekoteletter");
    assert.equal(matchWinePairing("koteletter")?.slug, "svinekoteletter");
    assert.equal(matchWinePairing("lammekoteletter")?.slug, "lam");
    assert.equal(matchWinePairing("spareribs")?.slug, "spareribs");
    assert.equal(matchWinePairing("pulled pork")?.slug, "pulled-pork");
    assert.equal(matchWinePairing("bourguignon")?.slug, "oksetykkam");
    assert.equal(matchWinePairing("oksekød")?.slug, "boef");
    assert.equal(matchWinePairing("gullasch")?.slug, "gullasch");
    assert.equal(matchWinePairing("chili con carne")?.slug, "chili");
    assert.equal(matchWinePairing("rejer")?.slug, "rejer");
    assert.equal(matchWinePairing("jomfruhummer")?.slug, "hummer");
    assert.equal(matchWinePairing("rødspætte")?.slug, "roedspaette");
    assert.equal(matchWinePairing("kryddersild")?.slug, "sild");
    assert.equal(matchWinePairing("tunbøf")?.slug, "tun");
    assert.equal(matchWinePairing("makrel")?.slug, "tun");
    assert.equal(matchWinePairing("kylling i karry")?.slug, "karry");
    assert.equal(matchWinePairing("butter chicken")?.slug, "karry");
    assert.equal(matchWinePairing("tacos")?.slug, "tacos");
    assert.equal(matchWinePairing("sushi")?.slug, "sushi");
    assert.equal(matchWinePairing("risotto")?.slug, "risotto");
    assert.equal(matchWinePairing("pasta carbonara")?.slug, "carbonara");
    assert.equal(matchWinePairing("bolognese")?.slug, "pasta");
    assert.equal(matchWinePairing("ostebord")?.slug, "ost");
    assert.equal(matchWinePairing("blåskimmel")?.slug, "ost");
    assert.equal(matchWinePairing("tapas")?.slug, "tapas");
    assert.equal(matchWinePairing("hvide asparges")?.slug, "asparges");
    assert.equal(matchWinePairing("kantareller")?.slug, "svampe");
    assert.equal(matchWinePairing("svamperisotto")?.slug, "risotto");
    assert.equal(matchWinePairing("paella")?.slug, "paella");
    assert.equal(matchWinePairing("laks")?.slug, "laks");
  });
});
