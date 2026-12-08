import assert from "node:assert/strict";
import test from "node:test";
import { groupNews } from "../src/data/events.ts";

const event = (id, startsAt) => ({ id, startsAt, type: "event" });
const today = "2026-10-06";

test("selects the next three events by date", () => {
    const items = [
        event("later", "2026-12-01"),
        event("past", "2026-10-05"),
        event("first", "2026-10-06"),
        event("third", "2026-11-01"),
        event("fourth", "2027-01-01"),
    ];

    assert.deepEqual(groupNews(items, today).upcoming.slice(0, 3).map((item) => item.id), ["first", "third", "later"]);
    assert.deepEqual(items.map((item) => item.id)[0], "later");
});

test("returns an empty state when every event has passed", () => {
    assert.deepEqual(groupNews([event("past", "2026-01-01")], today).upcoming, []);
});

test("keeps an ongoing date-range event and ignores malformed dates", () => {
    const items = [
        { ...event("ongoing", "2026-10-04"), endsAt: "2026-10-08" },
        event("invalid", "not-a-date"),
        event("future", "2026-10-10"),
    ];
    assert.deepEqual(groupNews(items, today).upcoming.map((item) => item.id), ["ongoing", "future"]);
});

test("published stories and past events form one newest-first archive", () => {
    const ongoing = { ...event("ongoing", "2026-10-03T12:00:00Z"), endsAt: today + "T23:00:00Z" };
    const news = { ...event("news", today), type: "rd" };
    const past = event("past", "2026-10-02");
    const { upcoming, archive } = groupNews([past, news, ongoing], today);
    assert.deepEqual(upcoming, [ongoing]);
    assert.deepEqual(archive, [news, past]);
});
