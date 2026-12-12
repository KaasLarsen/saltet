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
    assert.equal(matchWineFromList("svinemørbrad", FIXTURES, rank), null);
    assert.equal(matchWineFromList("skinkeculotte", FIXTURES, rank), null);
    assert.equal(matchWineFromList("torsk", FIXTURES, rank), null);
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
    assert.equal(matchWinePairing("svinemørbrad"), null);
    assert.equal(matchWinePairing("skinkeculotte"), null);
    assert.equal(matchWinePairing("torsk"), null);
    assert.equal(matchWinePairing("steg"), null);
  });
});
