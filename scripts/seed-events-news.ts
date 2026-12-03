// Seeds Payload "events-news" with the press releases that already exist in
// src/i18n/editorial-pages.ts (EN/ES/NO). Safe to re-run: existing titles are skipped.
// Run: set -a; source .env.local; set +a; PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload run scripts/seed-events-news.ts
import path from "node:path";
import { getPayload } from "payload";
import config from "../src/payload.config";
import { getEditorialPagesContent } from "../src/i18n/editorial-pages";

const months: Record<string, string> = { January: "01", February: "02", March: "03", April: "04", May: "05", June: "06", July: "07", August: "08", September: "09", October: "10", November: "11", December: "12" };
const typeByCategory: Record<string, "event" | "rd" | "press"> = { Research: "rd", "Product Launch": "rd", Expansion: "press", Recognition: "press", Partnership: "press" };

// The source only gives month and year, so entries are dated the 1st of the month.
function toIsoDate(label: string): string {
    const [month, year] = label.split(" ");
    return `${year}-${months[month]}-01T12:00:00.000Z`;
}

const payload = await getPayload({ config });
const en = getEditorialPagesContent("en").media.releases;
const es = getEditorialPagesContent("es").media.releases;
const no = getEditorialPagesContent("no").media.releases;

for (const [index, release] of en.entries()) {
    const existing = await payload.find({ collection: "events-news", where: { title: { equals: release.title } }, locale: "en", limit: 1 });
    if (existing.docs.length) {
        console.log(`skip  ${release.title}`);
        continue;
    }

    let imageId: number | undefined;
    if (release.image) {
        const media = await payload.create({ collection: "media", locale: "en", data: { alt: release.title }, filePath: path.resolve(process.cwd(), "public", release.image.replace(/^\//, "")) });
        imageId = media.id;
        await payload.update({ collection: "media", id: media.id, locale: "es", data: { alt: es[index]?.title ?? release.title } });
        await payload.update({ collection: "media", id: media.id, locale: "no", data: { alt: no[index]?.title ?? release.title } });
    }

    const doc = await payload.create({
        collection: "events-news",
        locale: "en",
        data: { title: release.title, excerpt: release.description, type: typeByCategory[release.category] ?? "press", _status: "published", startsAt: toIsoDate(release.date), image: imageId },
    });
    if (es[index]) await payload.update({ collection: "events-news", id: doc.id, locale: "es", data: { title: es[index].title, excerpt: es[index].description } });
    if (no[index]) await payload.update({ collection: "events-news", id: doc.id, locale: "no", data: { title: no[index].title, excerpt: no[index].description } });
    console.log(`added ${release.title}`);
}

process.exit(0);
