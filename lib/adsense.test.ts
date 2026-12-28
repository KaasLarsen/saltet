import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { adsenseSlotFor, readSlot, withInArticleAd } from "./adsense";

describe("adsense config", () => {
  it("ignores blank slot values", () => {
    assert.equal(readSlot("  "), undefined);
    assert.equal(readSlot(" 123 "), "123");
    assert.equal(adsenseSlotFor("in-article", {}), undefined);
  });

  it("requires a layout key for in-feed units", () => {
    assert.equal(adsenseSlotFor("in-feed", { inFeed: "1" }), undefined);
    assert.equal(
      adsenseSlotFor("in-feed", { inFeed: "1", inFeedLayoutKey: "k" }),
      "1"
    );
  });

  it("places the in-article unit before the second section", () => {
    const source = "Intro\n\n## A\n\nTekst\n\n## B\n\nMere";
    assert.equal(
      withInArticleAd(source),
      "Intro\n\n## A\n\nTekst\n\n<AdSenseInArticle />\n\n## B\n\nMere"
    );
    assert.equal(withInArticleAd("Kun tekst"), "Kun tekst");
  });
});
