import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  copenhagenDateKey,
  DAILY_FINDS,
  getDailyFind,
  resolveDailyFind,
} from "./daily-find.ts";
import { PRICERUNNER_PRODUCTS } from "./pricerunner-products.ts";

describe("daily find", () => {
  it("læser kalenderdato i Europe/Copenhagen", () => {
    assert.equal(
      copenhagenDateKey(new Date("2026-12-27T23:30:00.000Z")),
      "2026-12-28"
    );
    assert.equal(
      copenhagenDateKey(new Date("2026-12-28T22:30:00.000Z")),
      "2026-12-28"
    );
    assert.equal(
      copenhagenDateKey(new Date("2026-12-28T23:30:00.000Z")),
      "2026-12-29"
    );
  });

  it("giver samme fund for samme københavnske dato", () => {
    const morning = new Date("2026-12-28T08:00:00.000Z");
    const evening = new Date("2026-12-28T21:00:00.000Z");
    assert.equal(copenhagenDateKey(morning), copenhagenDateKey(evening));
    assert.deepEqual(getDailyFind(morning), getDailyFind(evening));
  });

  it("skifter til næste produkt næste dag", () => {
    const today = new Date("2026-12-28T12:00:00.000Z");
    const tomorrow = new Date("2026-12-29T12:00:00.000Z");
    const current = getDailyFind(today);
    const next = getDailyFind(tomorrow);
    const index = DAILY_FINDS.findIndex((find) => find.query === current.query);
    assert.notEqual(index, -1);
    assert.equal(next.query, DAILY_FINDS[(index + 1) % DAILY_FINDS.length].query);
  });

  it("har alle queries i PriceRunner-kataloget", () => {
    for (const find of DAILY_FINDS) {
      assert.ok(
        PRICERUNNER_PRODUCTS[find.query],
        `mangler katalogpost for ${find.query}`
      );
      const resolved = resolveDailyFind(find);
      assert.ok(resolved);
      assert.equal(resolved?.productId, PRICERUNNER_PRODUCTS[find.query].productId);
    }
  });
});
