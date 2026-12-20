import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  copenhagenMonthDay,
  isJanuaryCampaignLive,
  JANUARY_TRACKS,
  JANUARY_WEEK,
  JANUARY_WEEK_COLUMNS,
  showJanuaryTeaser,
} from "./january-campaign.ts";

const RECIPE_REF = /^[a-z0-9-]+\/[a-z0-9-]+$/;

describe("january campaign window", () => {
  it("læser måned og dag i Europe/Copenhagen", () => {
    assert.deepEqual(copenhagenMonthDay(new Date("2026-12-19T12:00:00.000Z")), {
      month: 12,
      day: 19,
    });
  });

  it("viser teaser i december og til og med 7. januar", () => {
    const december = new Date("2026-12-19T12:00:00.000Z");
    const lastTeaserHour = new Date("2027-01-07T22:30:00.000Z");
    assert.equal(showJanuaryTeaser(december), true);
    assert.equal(isJanuaryCampaignLive(december), false);
    assert.equal(showJanuaryTeaser(lastTeaserHour), true);
    assert.equal(isJanuaryCampaignLive(lastTeaserHour), false);
  });

  it("skifter til fuld kampagne ved midnat 8. januar i København", () => {
    const justAfter = new Date("2027-01-07T23:30:00.000Z");
    assert.deepEqual(copenhagenMonthDay(justAfter), { month: 1, day: 8 });
    assert.equal(isJanuaryCampaignLive(justAfter), true);
    assert.equal(showJanuaryTeaser(justAfter), false);
  });

  it("slutter ved midnat 1. februar i København", () => {
    const stillJanuary = new Date("2027-01-31T22:30:00.000Z");
    const february = new Date("2027-01-31T23:30:00.000Z");
    assert.equal(isJanuaryCampaignLive(stillJanuary), true);
    assert.deepEqual(copenhagenMonthDay(february), { month: 2, day: 1 });
    assert.equal(isJanuaryCampaignLive(february), false);
    assert.equal(showJanuaryTeaser(february), false);
  });

  it("er stille om sommeren", () => {
    const june = new Date("2026-06-15T12:00:00.000Z");
    assert.equal(isJanuaryCampaignLive(june), false);
    assert.equal(showJanuaryTeaser(june), false);
  });
});

describe("january campaign tracks", () => {
  it("har fire spor med hver sin guide", () => {
    assert.deepEqual(
      JANUARY_TRACKS.map((track) => track.id),
      ["keto", "protein", "middelhav", "faste"]
    );
    for (const track of JANUARY_TRACKS) {
      assert.ok(track.href.startsWith("/guides/"));
      assert.ok(track.recipes.length >= 6);
      for (const ref of track.recipes) {
        assert.match(ref, RECIPE_REF);
      }
    }
  });

  it("har syv dage og tre aftenkolonner", () => {
    assert.equal(JANUARY_WEEK.length, 7);
    assert.deepEqual(
      JANUARY_WEEK_COLUMNS.map((column) => column.key),
      ["keto", "protein", "middelhav"]
    );
    for (const day of JANUARY_WEEK) {
      assert.match(day.keto, RECIPE_REF);
      assert.match(day.protein, RECIPE_REF);
      assert.match(day.middelhav, RECIPE_REF);
    }
  });
});
