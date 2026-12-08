import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";

const baseUrl = process.env.AQUA_SITE_URL ?? "http://localhost:3000";

test("Home shows the latest three archive items; About shows the complete published archive", async () => {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ baseURL: baseUrl, reducedMotion: "reduce" });
        const published = [];
        for (let number = 1; ; number++) {
            const response = await page.request.get("/api/events-news", {
                params: { locale: "en", depth: 1, sort: "-startsAt", page: number, limit: 100 },
            });
            assert.ok(response.ok(), "Published news API should be available");
            const result = await response.json();
            published.push(...result.docs);
            if (!result.hasNextPage) break;
        }
        const today = new Date().toISOString().slice(0, 10);
        const isUpcoming = item => item.type === "event" && (item.endsAt || item.startsAt).slice(0, 10) >= today;
        const archive = published.filter(item => !isUpcoming(item));
        assert.ok(archive.length > 0, "Seed the local news archive before running the integration test");

        for (const [path, sectionId, expected] of [["/", "news", archive.slice(0, 3)], ["/about", "events-news", archive]]) {
            await page.goto(path);
            const section = page.locator("#" + sectionId);
            const cards = section.locator("[data-news-archive] article");
            assert.deepEqual(await cards.evaluateAll(els => els.map(el => el.dataset.newsId)), expected.map(item => String(item.id)));
            for (const [i, item] of expected.entries()) {
                const card = cards.nth(i);
                assert.equal(await card.locator("h4 a").innerText(), item.title);
                assert.equal(await card.locator("h4 a").getAttribute("href"), "/events-news/" + item.id);
                const precision = item.type === "event" ? 10 : 7;
                assert.equal(await card.locator("time").first().getAttribute("datetime"), item.startsAt.slice(0, precision));
                const expectedDate = new Intl.DateTimeFormat("en-GB", {
                    day: item.type === "event" ? "numeric" : undefined, month: "long", year: "numeric", timeZone: "UTC",
                }).format(new Date(item.startsAt));
                assert.equal(await card.locator("time").first().textContent(), expectedDate);
                assert.equal(await card.locator("img").count(), item.image ? 1 : 0);
            }
            if (!published.some(isUpcoming)) assert.match(await section.innerText(), /More events to be announced/i);
        }
        await page.locator("#events-news [data-news-archive] h4 a").last().click();
        assert.equal(await page.locator("article h1").innerText(), archive.at(-1).title);
        assert.ok(await page.locator("article time").count());
    } finally {
        await browser.close();
    }
});
