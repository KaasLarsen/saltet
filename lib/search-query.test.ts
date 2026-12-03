import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  compareBySearchScore,
  scoreSearchFields,
  textMatchesQuery,
} from "./search-query.ts";

describe("textMatchesQuery", () => {
  it("matcher alle tokens (AND), ikke hele frasen", () => {
    assert.equal(
      textMatchesQuery("Syltede grønne tomater", "syltede tomater"),
      true
    );
    assert.equal(
      textMatchesQuery("syltede-cherrytomater", "syltede tomater"),
      true
    );
    assert.equal(textMatchesQuery("syltede agurker", "syltede tomater"), false);
  });

  it("er case-insensitive og ignorerer tom query", () => {
    assert.equal(textMatchesQuery("Chiliolie", "OLIE"), true);
    assert.equal(textMatchesQuery("hvad som helst", "   "), true);
  });

  it("folder æ/ø/å og digrafer, så gløgg/gloegg/glogg matcher", () => {
    const hay = "Hvid gløgg hvid-gloegg";
    assert.equal(textMatchesQuery(hay, "hvid gløgg"), true);
    assert.equal(textMatchesQuery(hay, "hvid gloegg"), true);
    assert.equal(textMatchesQuery(hay, "hvid glogg"), true);
    assert.equal(textMatchesQuery(hay, "gløgg"), true);
    assert.equal(textMatchesQuery(hay, "glogg"), true);
  });
});

describe("scoreSearchFields", () => {
  it("scorer titel/smagsolie-tag højere end kun-ingrediens olivenolie", () => {
    const oilTitle = scoreSearchFields(
      {
        title: "Klassisk chiliolie",
        slug: "chiliolie",
        tags: ["chiliolie", "olie", "smagsolie"],
        description: "Varm rød chiliolie til pizza og pasta.",
        ingredients: ["2 dl olivenolie", "3 spsk chiliflager"],
      },
      "olie"
    );

    const ingredientOnly = scoreSearchFields(
      {
        title: "Stegt kylling",
        slug: "stegt-kylling",
        tags: ["kylling", "pande"],
        description: "Sprød kylling til hverdag.",
        ingredients: ["1 spsk olivenolie", "4 kyllingelår"],
      },
      "olie"
    );

    assert.ok(
      oilTitle > ingredientOnly,
      `forventede chiliolie (${oilTitle}) > olivenolie-ingrediens (${ingredientOnly})`
    );
  });

  it("giver suffix-bonus når titel-ordet ender på tokenet", () => {
    const chiliolie = scoreSearchFields(
      { title: "Klassisk chiliolie", slug: "chiliolie" },
      "olie"
    );
    const folietorsk = scoreSearchFields(
      { title: "Folietorsk med sommergrønt", slug: "folietorsk-med-sommergroent" },
      "olie"
    );

    assert.ok(
      chiliolie > folietorsk,
      `forventede chiliolie (${chiliolie}) > folietorsk (${folietorsk})`
    );
  });
});

describe("compareBySearchScore", () => {
  it("sorterer højest score først og bruger tie-break ved lige", () => {
    assert.ok(compareBySearchScore(10, 200) > 0);
    assert.equal(compareBySearchScore(50, 50, -1), -1);
  });
});
