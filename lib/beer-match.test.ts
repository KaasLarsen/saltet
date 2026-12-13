import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getBeerAffiliateOfferForRecipe } from "./affiliate.ts";

describe("øl på opskriften", () => {
  it("mørk porter peger på Estoni Porter", () => {
    const offer = getBeerAffiliateOfferForRecipe({
      ingredients: [
        "1 flaske mørkt øl (stout, porter eller dansk mørkt, 33–44 cl)",
      ],
    });
    assert.equal(offer?.id, "beer-me-moerk");
    assert.equal(offer?.variant, "beer");
  });

  it("dåseøl peger på Ten Pils", () => {
    const offer = getBeerAffiliateOfferForRecipe({
      ingredients: ["1 dåse øl (33 cl), halvdelen drukket eller hældt fra"],
    });
    assert.equal(offer?.id, "beer-me-lys");
  });

  it("uspecificeret øl peger på shoppen", () => {
    const offer = getBeerAffiliateOfferForRecipe({
      ingredients: ["2 dl øl eller bouillon"],
    });
    assert.equal(offer?.id, "beer-me");
  });

  it("mørk slår lys, når begge står i listen", () => {
    const offer = getBeerAffiliateOfferForRecipe({
      ingredients: ["1 dl øl (pilsner eller mørkt øl)"],
    });
    assert.equal(offer?.id, "beer-me-moerk");
  });

  it("hvidtølssukker og øllebrød tænder ikke CTA", () => {
    assert.equal(
      getBeerAffiliateOfferForRecipe({
        ingredients: ["Hvidtølssukker eller kanelsukker"],
      }),
      undefined
    );
    assert.equal(
      getBeerAffiliateOfferForRecipe({
        ingredients: ["4 skiver daggammelt rugbrød til øllebrød"],
      }),
      undefined
    );
  });
});
