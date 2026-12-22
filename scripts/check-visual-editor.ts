// Against an existing local server: AQUA_SITE_URL=http://localhost:3002 pnpm exec payload run scripts/check-visual-editor.ts
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { chromium, type Browser, type Page } from "playwright";
import { getPayload } from "payload";
import config from "../src/payload.config";

const loopback = new Set(["127.0.0.1", "localhost", "[::1]"]);
if (!loopback.has(new URL(process.env.DATABASE_URL || "").hostname))
    throw Error("Local database required");
const site = new URL(process.env.AQUA_SITE_URL ?? "http://localhost:3002");
if (!["http:", "https:"].includes(site.protocol) || !loopback.has(site.hostname) || site.username || site.password)
    throw Error("AQUA_SITE_URL must be a loopback HTTP(S) URL");
const baseURL = site.origin;
const mapCanvas = ".map-section__map-shell canvas";
const note = "Map feedback " + randomUUID();
const editedNote = note + " (edited)";
const otherLocaleNote = note + " (locale control)";
const otherPageNote = note + " (page control)";
const legacyNote = note + " (legacy)";
const db = await getPayload({ config });

async function checkNotes(page: Page, browser: Browser) {
    const frame = page.frameLocator("#live-preview-iframe");
    const dialog = frame.getByRole("dialog", { name: /note/i });
    const field = dialog.getByRole("textbox", { name: "Note", exact: true });
    const save = dialog.getByRole("button", { name: "Save note", exact: true });
    const pin = (id: number) => frame.getByRole("button", { name: `Open note ${id}`, exact: true });
    const toolbar = page.locator(".ap-workspace");
    await toolbar.getByRole("button", { name: "Add note", exact: true }).click();
    await toolbar.getByRole("button", { name: "Add note", exact: true, pressed: true }).waitFor();
    await frame.locator(mapCanvas).click();
    await field.fill(note);
    await save.click();
    await dialog.waitFor({ state: "hidden" });
    const { docs } = await db.find({ collection: "design-notes", where: { note: { equals: note } }, depth: 0 });
    assert.equal(docs.length, 1, "Saving should persist exactly one note");
    const [{ id, target, anchor, page: notePage, locale, status }] = docs;
    assert.ok(Number.isInteger(id));
    assert.equal(notePage, "homepage-copy");
    assert.equal(locale, "en");
    assert.equal(status, "open");
    assert.equal(anchor?.element, "map");
    assert.ok(typeof anchor.x === "number" && typeof anchor.y === "number");
    await pin(id).waitFor();

    const anon = await browser.newContext({ baseURL, reducedMotion: "reduce" });
    try {
        assert.equal((await anon.request.get("/api/design-notes")).status(), 403);
        assert.equal((await anon.request.get("/api/design-notes/" + id)).status(), 403);
        const publicPage = await anon.newPage();
        assert.ok((await publicPage.goto("/"))?.ok());
        await publicPage.locator(mapCanvas).waitFor();
        assert.equal(await publicPage.getByRole("button", { name: /^Open note \d+$/, includeHidden: true }).count(), 0);
        assert.ok(!(await publicPage.content()).includes(note), "Public page exposed private note text");
    } finally {
        await anon.close();
    }

    // Reuse the same anchor: either control would render here if its scope filter were lost.
    const otherPins = [];
    for (const data of [
        { page: notePage, locale: "es", note: otherLocaleNote },
        { page: "about-page", locale, note: otherPageNote },
    ]) {
        const control = await db.create({ collection: "design-notes", data: { ...data, target, anchor, status } });
        otherPins.push(control.id);
    }
    const legacy = await db.create({collection: "design-notes", data: {
        page: notePage, locale, target: "Former section", note: legacyNote, status: "open",
    }});
    await page.reload();
    await pin(id).waitFor();
    for (const control of otherPins) assert.equal(await pin(control).count(), 0, `Out-of-scope pin ${control} appeared`);
    await toolbar.getByLabel("Open a page note").selectOption(String(legacy.id));
    assert.equal(await field.inputValue(), legacyNote);
    await dialog.getByRole("button", { name: "Close note" }).click();
    await page.setViewportSize({ width: 1370, height: 850 });
    await pin(id).scrollIntoViewIfNeeded();
    await pin(id).evaluate((button, location) => {
        const canvas = button.ownerDocument.querySelector(".map-section__map-shell")!.getBoundingClientRect();
        const pin = button.getBoundingClientRect();
        if (Math.abs(pin.bottom - (canvas.top + canvas.height * location.y)) > 3 ||
            Math.abs(pin.left + pin.width/2 - (canvas.left + canvas.width * location.x)) > 3) {
            throw Error("Resized pin is no longer at the saved point on the map");
        }
    }, { x: anchor.x, y: anchor.y });
    await page.setViewportSize({ width: 1748, height: 945 });
    await pin(id).click();
    assert.equal(await field.inputValue(), note);
    await field.fill(editedNote);
    await save.click();
    await dialog.waitFor({ state: "hidden" });
    await page.reload();
    await pin(id).click();
    assert.equal(await field.inputValue(), editedNote);
    await dialog.getByRole("button", { name: "Resolve", exact: true }).click();
    await dialog.waitFor({ state: "hidden" });
    await pin(id).waitFor({ state: "hidden" });
    assert.equal((await db.findByID({ collection: "design-notes", id })).status, "resolved");
    await toolbar.getByLabel("Open a page note").selectOption(String(id));
    await dialog.getByRole("button", { name: "Reopen", exact: true }).click();
    await pin(id).waitFor();
    console.log("Note placement, persistence, editing, resolution, page/locale scope and privacy OK");
}

const cleanup: (() => Promise<unknown>)[] = [async () => db.db.destroy?.()];
try {
    const email = "editor-test-" + randomUUID() + "@example.invalid", password = randomUUID();
    const user = await db.create({ collection: "users", data: { email, password } });
    cleanup.push(() => db.delete({ collection: "users", id: user.id }));
    cleanup.push(async () => {
        const locks = await db.find({ collection: "payload-locked-documents", depth: 0, pagination: false });
        for (const lock of locks.docs) if (lock.user?.value === user.id)
            await db.delete({ collection: "payload-locked-documents", id: lock.id });
    });
    cleanup.push(async () => {
        const result = await db.delete({
            collection: "design-notes",
            where: { note: { in: [note, editedNote, otherLocaleNote, otherPageNote, legacyNote] } },
        });
        assert.deepEqual(result.errors, []);
    });
    const labelTest = "Browse events " + randomUUID();
    const oldLabel = (await db.findGlobal({ slug: "interface-copy", locale: "en", fallbackLocale: false })).allNews ?? null;
    cleanup.push(async () => {
        if ((await db.findGlobal({ slug: "interface-copy", locale: "en", fallbackLocale: false })).allNews === labelTest)
            await db.updateGlobal({ slug: "interface-copy", locale: "en", data: { allNews: oldLabel } });
    });
    const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
    cleanup.push(() => browser.close());
    const page = await browser.newPage({ baseURL, viewport: { width: 1748, height: 945 }, reducedMotion: "reduce" });
    const mediaUploads: Promise<number | undefined>[] = [];
    cleanup.push(async () => {
        const ids = (await Promise.all(mediaUploads)).filter((id): id is number => typeof id === "number");
        if (ids.length) {
            const result = await db.delete({ collection: "media", where: { id: { in: ids } } });
            assert.deepEqual(result.errors, []);
        }
    });
    page.on("response", (r) => {
        if (r.request().method() === "POST" && new URL(r.url()).pathname === "/api/media" && r.ok()) {
            mediaUploads.push(r.json().then((body) => body?.doc?.id).catch(() => undefined));
        }
    });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const login = await page.request.post("/api/users/login", { data: { email, password } });
    assert.ok(login.ok());
    for (const path of ["/about/media", "/editor-preview/media-page?locale=en", "/api/globals/media-page"]) {
        assert.equal((await page.request.get(path)).status(), 200, path);
    }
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
    await checkNotes(page, browser);
    await frame.locator("[data-action-label=exploreConcepts]").click();
    await editor.locator(".ap-selection textarea").waitFor();
    assert.equal(await editor.locator(".ap-selection textarea").inputValue(), "Explore our concepts");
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
    for (const suffix of ["", "2", "3"]) {
        assert.equal(await frame.locator(`video[data-visual-field=treatmentVideo${suffix}]`).count(), 1);
        assert.equal(await frame.locator(`[data-visual-field=heroImage${suffix}]`).count(), 1);
    }
    await frame.getByRole("button", { name: "Show photo 2" }).click();
    await frame.locator("[data-visual-field=heroImage2]:not([inert])").waitFor();
    for (const suffix of ["", "2", "3"]) {
        await frame.locator(`video[data-visual-field=treatmentVideo${suffix}]`).click();
        await page.locator(".list-drawer:visible").last().waitFor({ timeout: 7000 });
        await page.keyboard.press("Escape");
        await page.locator(".list-drawer:visible").last().waitFor({ state: "hidden" });
    }
    await frame.locator("video").first().evaluate((el) => {
        const t = new DataTransfer();
        t.items.add(new File(["preview test"], "test.mp4", { type: "video/mp4" }));
        el.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: t }));
    });
    await page.getByText("test.mp4", { exact: false }).first().waitFor();
    await page.goto("/admin/globals/pioneering-page?visualEdit=0");
    await page.locator("#field-heading").waitFor({ timeout: 10000 }).catch(async error => {
        console.error("Normal editor:", page.url(), (await page.locator("body").innerText()).slice(0,1600), errors);
        throw error;
    });
    assert.equal(await page.locator("#live-preview-iframe").count(), 0);
    await page.getByRole("button", { name: "Dashboard", exact: true }).click();
    await page.locator(".ap-card").first().waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    const openMenu = page.locator(".template-default--nav-open");
    if (!(await openMenu.count())) await page.locator(".app-header__mobile-nav-toggler").click();
    await openMenu.locator(".nav__mobile-close").waitFor();
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, undefined, { timeout: 3000 });
    await openMenu.locator(".nav__mobile-close").click();
    await page.locator(".ap-card").first().waitFor();
    assert.equal(
        await page
            .locator(".ap-dashboard__pages")
            .evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(" ").length),
        1,
    );
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, undefined, { timeout: 3000 });
    assert.deepEqual(errors, []);
    console.log("HD fit, full width, CTA selection, page switch and video picker OK");
} finally {
    for (const release of cleanup.reverse()) {
        try {
            await release();
        } catch (error) {
            console.error("Smoke cleanup failed:", error);
            process.exitCode = 1;
        }
    }
}
