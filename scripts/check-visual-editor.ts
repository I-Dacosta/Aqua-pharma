// Run against the local development server: pnpm exec payload run scripts/check-visual-editor.ts
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { chromium } from "playwright";
import { getPayload } from "payload";
import config from "../src/payload.config";

if (!["127.0.0.1", "localhost"].includes(new URL(process.env.DATABASE_URL || "").hostname))
    throw Error("Local database required");
const baseURL = "http://localhost:3002";
const db = await getPayload({ config });
const email = "editor-test-" + randomUUID() + "@example.invalid",
    password = randomUUID();
const user = await db.create({ collection: "users", data: { email, password } });
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
let noteID: number | undefined;
const mediaIDs: number[] = [];
const labelTest = "Browse events " + randomUUID();
const oldLabel = (await db.findGlobal({ slug: "interface-copy", locale: "en", fallbackLocale: false })).allNews ?? null;
try {
    const page = await browser.newPage({ baseURL, viewport: { width: 1748, height: 945 }, reducedMotion: "reduce" });
    page.on("response", async (r) => {
        if (r.request().method() === "POST" && new URL(r.url()).pathname === "/api/media" && r.ok()) {
            const body = await r.json().catch(() => null);
            if (typeof body?.doc?.id === "number") mediaIDs.push(body.doc.id);
        }
    });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const login = await page.request.post("/api/users/login", { data: { email, password } });
    assert.ok(login.ok());
    await page.goto("/admin");
    await page.locator(".ap-card").first().waitFor();
    assert.equal(await page.locator(".ap-card").first().getByText("Edit visually").count(), 1);
    assert.equal(
        await page
            .locator(".ap-dashboard__pages")
            .evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(" ").length),
        5,
    );
    await page.locator(".ap-card").first().getByText("Edit visually").click();
    const frame = page.frameLocator("#live-preview-iframe");
    const editor = page.locator(".ap-workspace");
    await editor.waitFor({timeout: 12000}).catch(async error => {console.error(page.url(), (await page.locator("body").innerText()).slice(0,1800), errors);throw error;});
    await frame.locator("[data-visual-field=quickNavFishImage]").waitFor();
    await frame.locator("[data-visual-field=quickNavFishImage]").click();
    await page.locator(".list-drawer:visible").last().waitFor();
    await page.keyboard.press("Escape");
    console.log("Image picker and dashboard OK");
    await editor.getByRole("button", { name: "HD fit" }).click();
    await page.waitForFunction(
        () =>
            Math.abs(
                (document.querySelector<HTMLIFrameElement>("#live-preview-iframe")?.contentWindow?.innerWidth || 0) -
                    1920,
            ) < 6,
    );
    await editor.getByRole("button", { name: "Full width", exact: true }).click();
    await page.getByRole("button", { name: "Show editor" }).click();
    await editor.getByRole("button", { name: "Add note" }).click();
    await frame.locator(".map-section__map-shell canvas").click();
    const note = "Map feedback " + randomUUID();
    await editor.locator("textarea").fill(note);
    const saved = page.waitForResponse((r) => r.url().includes("/api/design-notes") && r.request().method() === "POST");
    await editor.getByText("Save private note").click();
    const response = await saved;
    assert.ok(response.ok());
    noteID = (await response.json()).doc.id;
    const anon = await browser.newContext({ baseURL });
    assert.equal((await anon.request.get("/api/design-notes/" + noteID)).status(), 403);
    await anon.close();
    await frame.locator("[data-action-label=allNews]").click();
    await editor.locator("textarea").waitFor();
    assert.ok(await editor.locator("textarea").inputValue());
    await editor.locator("textarea").fill(labelTest);
    await editor.getByRole("button", { name: "Save shared label" }).click();
    await frame.getByText(labelTest, { exact: true }).waitFor();
    assert.equal((await db.findGlobal({ slug: "interface-copy", locale: "en" })).allNews, labelTest);
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
        const fish = frame.locator("[data-visual-field=quickNavFishImage] img"),
            shrimp = frame.locator("[data-visual-field=quickNavShrimpImage] img");
        const oldAlt = await fish.getAttribute("alt");
        await fish.dragTo(shrimp);
        await editor.getByText("Images swapped. Save the page to keep the change.").waitFor();
        await page.waitForFunction(
            (alt) =>
                document
                    .querySelector<HTMLIFrameElement>("#live-preview-iframe")
                    ?.contentDocument?.querySelector("[data-visual-field=quickNavShrimpImage] img")
                    ?.getAttribute("alt") === alt,
            oldAlt,
        );
    }
    page.on("dialog", (d) => d.accept());
    await editor.getByLabel("Page to edit").selectOption("fish-page");
    await frame.locator("video[data-visual-field=treatmentVideo]").waitFor();
    await frame.locator("video[data-visual-field=treatmentVideo]").click();
    await page.locator(".list-drawer:visible").last().waitFor();
    await page.keyboard.press("Escape");
    await frame.locator("video").evaluate((el) => {
        const t = new DataTransfer();
        t.items.add(new File(["preview test"], "test.mp4", { type: "video/mp4" }));
        el.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: t }));
    });
    await page.getByText("test.mp4", { exact: false }).first().waitFor();
    await page.goto("/admin/globals/team-page?visualEdit=0");
    await page.locator("#field-heading").waitFor({ timeout: 10000 }).catch(async error => {
        console.error("Normal editor:", page.url(), (await page.locator("body").innerText()).slice(0,1600), errors);
        throw error;
    });
    assert.equal(await page.locator("#live-preview-iframe").count(), 0);
    await page.getByRole("button", { name: "Dashboard", exact: true }).click();
    await page.locator(".ap-card").first().waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(
        await page
            .locator(".ap-dashboard__pages")
            .evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(" ").length),
        1,
    );
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log("HD fit, full width, developer note/privacy, CTA selection, page switch and video picker OK");
} finally {
    await browser.close();
    if ((await db.findGlobal({ slug: "interface-copy", locale: "en", fallbackLocale: false })).allNews === labelTest)
        await db.updateGlobal({ slug: "interface-copy", locale: "en", data: { allNews: oldLabel } });
    for (const id of mediaIDs) await db.delete({ collection: "media", id });
    if (noteID) await db.delete({ collection: "design-notes", id: noteID });
    const locks = await db.find({ collection: "payload-locked-documents", depth: 0, pagination: false });
    for (const lock of locks.docs) if (lock.user?.value === user.id) await db.delete({collection:"payload-locked-documents",id:lock.id});
    await db.delete({ collection: "users", id: user.id });
    await db.db.destroy?.();
}
