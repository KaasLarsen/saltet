import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getRecipesByCategory } from "./recipes.ts";
import {
  filterSmoothieFinderRecipes,
  parseSmoothieFinder,
  SMOOTHIE_FINDER_QUESTIONS,
  smoothieFinderMatch,
  type SmoothieFinderRecipe,
  type SmoothieFinderValues,
} from "./smoothie-finder.ts";

const SMOOTHIES = getRecipesByCategory("smoothies");

function bySlug(slug: string): SmoothieFinderRecipe {
  const recipe = SMOOTHIES.find((item) => item.slug === slug);
  assert.ok(recipe, `mangler opskrift ${slug}`);
  return recipe;
}

function hits(values: SmoothieFinderValues): SmoothieFinderRecipe[] {
  return filterSmoothieFinderRecipes(SMOOTHIES, values);
}

describe("parseSmoothieFinder", () => {
  it("læser det delbare eksempel fra planen", () => {
    assert.deepEqual(parseSmoothieFinder("?i=groen&smag=let&glas=banan"), {
      i: "groen",
      smag: "let",
      glas: "banan",
    });
  });

  it("læser URLSearchParams og et query-objekt", () => {
    assert.deepEqual(
      parseSmoothieFinder(new URLSearchParams("i=baer&smag=soed")),
      { i: "baer", smag: "soed" }
    );
    assert.deepEqual(
      parseSmoothieFinder({ i: "bowl", glas: ["kakao"], smag: "frisk" }),
      { i: "bowl", smag: "frisk", glas: "kakao" }
    );
  });

  it("ignorerer tomme og ukendte værdier", () => {
    assert.deepEqual(parseSmoothieFinder(""), {});
    assert.deepEqual(parseSmoothieFinder("i=alle&smag=ukendt&glas=mælk"), {});
    assert.deepEqual(parseSmoothieFinder({ i: " GROEN " }), { i: "groen" });
  });
});

describe("smoothieFinderMatch", () => {
  it("matcher tomt filter på alle opskrifter", () => {
    assert.equal(SMOOTHIES.length, 101);
    assert.equal(hits({}).length, SMOOTHIES.length);
  });

  it("bruger klynge-tags til indhold", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("agurk-selleri-aeble-smoothie"), {
        i: "groen",
      }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-smoothie"), { i: "groen" }),
      false
    );
    assert.equal(
      smoothieFinderMatch(bySlug("acai-bowl"), { i: "bowl" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("saltkaramel-proteinshake"), { i: "protein" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("iskaffe-smoothie"), { i: "kaffe" }),
      true
    );
  });

  it("matcher sød på tropisk, dessert og bær med banan eller honning", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("mango-lassi"), { smag: "soed" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("kakao-chili-smoothie"), { smag: "soed" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-banan-smoothie"), { smag: "soed" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-smoothie"), { smag: "soed" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("agurk-selleri-aeble-smoothie"), {
        smag: "soed",
      }),
      false
    );
  });

  it("matcher frisk og syrlig uden kakao-dessert", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("groenkaal-aeble-ingefaer-smoothie"), {
        smag: "frisk",
      }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("blaabaer-citron-timian-smoothie"), {
        smag: "frisk",
      }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("avocado-chokolade-smoothie"), {
        smag: "frisk",
      }),
      false
    );
  });

  it("matcher mættende med protein på Højprotein eller protein", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("skyr-hindbaer-kardemomme-smoothie"), {
        smag: "maettende",
      }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("baer-skyr-bowl"), { smag: "maettende" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-smoothie"), { smag: "maettende" }),
      false
    );
  });

  it("matcher let og grøn på Grøn eller grønt uden tung nøddecreme", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("spinat-avocado-lime-smoothie"), {
        smag: "let",
      }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("kiwi-aeble-spinat-smoothie"), { smag: "let" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("kaffe-mandelsmoer-smoothie"), { smag: "let" }),
      false
    );
  });

  it("matcher glas på titel, beskrivelse, tags og ingredienser", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-banan-smoothie"), { glas: "banan" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-smoothie"), { glas: "mejeri" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("hytteost-blaabaer-smoothie"), {
        glas: "mejeri",
      }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("chokolade-tahin-smoothie"), { glas: "kakao" }),
      true
    );
    assert.equal(
      smoothieFinderMatch(bySlug("sort-tahin-banan-smoothie"), {
        glas: "noedder",
      }),
      true
    );
  });

  it("tæller ikke «uden» som et hit i glasset", () => {
    assert.equal(
      smoothieFinderMatch(bySlug("jordbaer-banan-smoothie"), { glas: "mejeri" }),
      false
    );
    assert.equal(
      smoothieFinderMatch(bySlug("squash-blaabaer-smoothie"), { glas: "banan" }),
      false
    );
  });

  it("kombinerer svar på tværs af spørgsmål", () => {
    const groenLet = hits({ i: "groen", smag: "let" });
    assert.ok(groenLet.length >= 1);
    assert.ok(
      groenLet.every((recipe) =>
        recipe.tags.some((tag) => tag === "Grøn")
      )
    );

    const combined = hits({ i: "groen", smag: "let", glas: "banan" });
    assert.ok(
      combined.every((recipe) =>
        smoothieFinderMatch(recipe, {
          i: "groen",
          smag: "let",
          glas: "banan",
        })
      )
    );
  });
});

describe("hvert smoothie-svar", () => {
  it("giver mindst ét hit i den rigtige katalog", () => {
    assert.equal(SMOOTHIES.length, 101);

    for (const question of SMOOTHIE_FINDER_QUESTIONS) {
      for (const option of question.options) {
        const values = {
          [question.param]: option.value,
        } as SmoothieFinderValues;
        const matched = hits(values);
        assert.ok(
          matched.length >= 1,
          `${question.param}=${option.value} gav ingen hits`
        );
      }
    }
  });
});
