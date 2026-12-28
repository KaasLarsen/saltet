import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ADSENSE_CLIENT, adsenseFormatReady, adsenseSlotFor } from "./adsense";

describe("adsense config", () => {
  it("keeps the publisher id used on the site", () => {
    assert.equal(ADSENSE_CLIENT, "ca-pub-7373148222153531");
  });

  it("treats missing slot env as not ready", () => {
    assert.equal(adsenseSlotFor("in-article"), undefined);
    assert.equal(adsenseFormatReady("in-article"), false);
    assert.equal(adsenseFormatReady("in-feed"), false);
    assert.equal(adsenseFormatReady("multiplex"), false);
    assert.equal(adsenseFormatReady("display"), false);
  });
});
