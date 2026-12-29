import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isHomeFireworksActive } from "./home-fireworks.ts";

describe("home fireworks window", () => {
  it("er aktiv i december og de første dage af januar 2027", () => {
    assert.equal(isHomeFireworksActive(new Date("2026-12-29T12:00:00.000Z")), true);
    assert.equal(isHomeFireworksActive(new Date("2026-12-31T23:30:00.000Z")), true);
    assert.equal(isHomeFireworksActive(new Date("2027-01-01T12:00:00.000Z")), true);
    assert.equal(isHomeFireworksActive(new Date("2027-01-02T12:00:00.000Z")), true);
  });

  it("er stadig aktiv, mens det er 2. januar i København", () => {
    const stillSecond = new Date("2027-01-02T22:30:00.000Z");
    const lastMillisecond = new Date("2027-01-02T22:59:59.999Z");
    assert.equal(isHomeFireworksActive(stillSecond), true);
    assert.equal(isHomeFireworksActive(lastMillisecond), true);
  });

  it("slukker ved midnat 3. januar i København", () => {
    const midnight = new Date("2027-01-02T23:00:00.000Z");
    const alreadyThird = new Date("2027-01-02T23:30:00.000Z");
    const third = new Date("2027-01-03T12:00:00.000Z");
    assert.equal(isHomeFireworksActive(midnight), false);
    assert.equal(isHomeFireworksActive(alreadyThird), false);
    assert.equal(isHomeFireworksActive(third), false);
  });

  it("vender ikke tilbage næste år", () => {
    assert.equal(isHomeFireworksActive(new Date("2027-02-01T12:00:00.000Z")), false);
    assert.equal(isHomeFireworksActive(new Date("2027-12-31T12:00:00.000Z")), false);
    assert.equal(isHomeFireworksActive(new Date("2028-01-01T12:00:00.000Z")), false);
    assert.equal(isHomeFireworksActive(new Date("2028-01-02T12:00:00.000Z")), false);
  });
});
