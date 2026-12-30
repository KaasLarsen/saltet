import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAffiliateOfferForRecipe } from "./affiliate.ts";

const BLENDER_OFFER_IDS = [
  "kitchenone-ninja-blast",
  "kitchenone-ninja-detect-pro",
  "kitchenone-nutribullet-power-core",
];

describe("smoothie-blender på opskriften", () => {
  it("smoothie-kategori matcher Ninja Blast", () => {
    const offer = getAffiliateOfferForRecipe({ category: "smoothies" });
    assert.equal(offer?.id, "kitchenone-ninja-blast");
    assert.equal(offer?.variant, "grej");
    assert.match(offer?.href ?? "", /klikbanner\.php/);
    assert.match(offer?.href ?? "", /bannerid=18776/);
  });

  it("smoothie med blender-grej matcher stadig Ninja Blast", () => {
    const offer = getAffiliateOfferForRecipe(
      { category: "smoothies" },
      ["vaelg-blender", "blender"]
    );
    assert.equal(offer?.id, "kitchenone-ninja-blast");
  });

  it("dips matcher stadig ikke et blender-offer", () => {
    const byCategory = getAffiliateOfferForRecipe({ category: "dips" });
    const withGrej = getAffiliateOfferForRecipe(
      { category: "dips" },
      ["vaelg-stavblender", "stavblender"]
    );
    assert.equal(
      byCategory ? BLENDER_OFFER_IDS.includes(byCategory.id) : false,
      false
    );
    assert.equal(
      withGrej ? BLENDER_OFFER_IDS.includes(withGrej.id) : false,
      false
    );
  });
});
