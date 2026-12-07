import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SEARCH_SUGGESTION_LIMIT } from "./search-suggestion-shared.ts";
import {
  rankSearchSuggestions,
  type SearchSuggestionCandidate,
} from "./search-suggestions-rank.ts";

const candidates: SearchSuggestionCandidate[] = [
  {
    title: "Chiliflager",
    href: "/opskrifter/dehydrator/chiliflager-dehydrator",
    type: "opskrifter",
    fields: {
      title: "Chiliflager",
      slug: "chiliflager-dehydrator",
      tags: ["chili", "dehydrator"],
      description: "Tørrede chiliflager.",
      extras: ["dehydrator"],
    },
    haystack: "Chiliflager Tørrede chiliflager. dehydrator chiliflager-dehydrator chili dehydrator",
  },
  {
    title: "Chili con carne i trykkoger",
    href: "/opskrifter/trykkoger/chili-con-carne-trykkoger",
    type: "opskrifter",
    fields: {
      title: "Chili con carne i trykkoger",
      slug: "chili-con-carne-trykkoger",
      tags: ["chili", "trykkoger"],
      description: "Klassisk chili i trykkoger.",
      extras: ["trykkoger"],
    },
    haystack:
      "Chili con carne i trykkoger Klassisk chili i trykkoger. trykkoger chili-con-carne-trykkoger chili trykkoger",
  },
  {
    title: "Konfittering — mørhed og hold i rent fedt",
    href: "/guides/konfittering",
    type: "guides",
    fields: {
      title: "Konfittering — mørhed og hold i rent fedt",
      slug: "konfittering",
      tags: ["teknik"],
      description: "Guide til konfittering.",
    },
    haystack:
      "Konfittering — mørhed og hold i rent fedt Guide til konfittering. konfittering teknik",
  },
  {
    title: "Stavblender — watt, klokke og mayonnaise",
    href: "/grej/stavblender",
    type: "grej",
    fields: {
      title: "Stavblender — watt, klokke og mayonnaise",
      slug: "stavblender",
      tags: ["blender"],
      description: "Vælg den rigtige stavblender.",
      extras: ["koebsguide"],
    },
    haystack:
      "Stavblender — watt, klokke og mayonnaise Vælg den rigtige stavblender. stavblender koebsguide blender",
  },
  {
    title: "Severin SM 3585 Spuma 500 — anmeldelse af hverdags-induktionskanden",
    href: "/anmeldelser/severin-sm-3585",
    type: "anmeldelser",
    fields: {
      title: "Severin SM 3585 Spuma 500 — anmeldelse af hverdags-induktionskanden",
      slug: "severin-sm-3585",
      tags: ["maelkeskummer"],
      description: "Anmeldelse af Severin-kanden.",
      extras: ["Severin SM 3585", "maelkeskummer"],
    },
    haystack:
      "Severin SM 3585 Spuma 500 — anmeldelse af hverdags-induktionskanden Anmeldelse af Severin-kanden. severin-sm-3585 Severin SM 3585 maelkeskummer",
  },
  {
    title: "Stegt kylling",
    href: "/opskrifter/pande/stegt-kylling",
    type: "opskrifter",
    fields: {
      title: "Stegt kylling",
      slug: "stegt-kylling",
      tags: ["kylling"],
      description: "Sprød kylling.",
      extras: ["pande"],
    },
    haystack: "Stegt kylling Sprød kylling. pande stegt-kylling kylling",
  },
];

describe("rankSearchSuggestions", () => {
  it("returnerer tom liste for kort eller blank query", () => {
    assert.deepEqual(rankSearchSuggestions(candidates, ""), []);
    assert.deepEqual(rankSearchSuggestions(candidates, " "), []);
    assert.deepEqual(rankSearchSuggestions(candidates, "a"), []);
    assert.deepEqual(rankSearchSuggestions(candidates, " å "), []);
  });

  it("returnerer højst 3 forslag", () => {
    const suggestions = rankSearchSuggestions(candidates, "chili");
    assert.ok(suggestions.length > 0);
    assert.ok(suggestions.length <= SEARCH_SUGGESTION_LIMIT);
  });

  it("giver korrekte hrefs og typer for kendte titler", () => {
    const suggestions = rankSearchSuggestions(candidates, "Chiliflager");
    assert.ok(suggestions.length >= 1);

    const chili = suggestions.find((s) => s.title === "Chiliflager");
    assert.ok(chili, "forventede Chiliflager blandt forslag");
    assert.equal(chili.type, "opskrifter");
    assert.equal(chili.href, "/opskrifter/dehydrator/chiliflager-dehydrator");
  });

  it("kan foreslå guides, grej og anmeldelser", () => {
    const guide = rankSearchSuggestions(candidates, "Konfittering").find(
      (s) => s.type === "guides"
    );
    assert.ok(guide);
    assert.equal(guide.href, "/guides/konfittering");

    const grej = rankSearchSuggestions(candidates, "Stavblender").find(
      (s) => s.type === "grej"
    );
    assert.ok(grej);
    assert.equal(grej.href, "/grej/stavblender");

    const anmeldelse = rankSearchSuggestions(candidates, "Severin SM 3585").find(
      (s) => s.type === "anmeldelser"
    );
    assert.ok(anmeldelse);
    assert.equal(anmeldelse.href, "/anmeldelser/severin-sm-3585");
  });

  it("rangerer titel-match over irrelevante kandidater", () => {
    const suggestions = rankSearchSuggestions(candidates, "chili");
    assert.ok(suggestions.every((s) => /chili/i.test(s.title)));
    assert.ok(!suggestions.some((s) => s.title === "Stegt kylling"));
  });
});
