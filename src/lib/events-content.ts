import { getPayload } from "payload";
import config from "@/payload.config";
import type { Locale } from "@/i18n/config";

export type NewsItem = { id: string; title: string; excerpt: string; type: string; startsAt: string; endsAt?: string; location?: string; organizer?: string; organizerUrl?: string; image?: string; imageAlt?: string };
export type NewsContent = { items: NewsItem[]; title?: string; intro?: string; empty?: string };

export async function getHomepageCopy(locale: Locale): Promise<{ heroMission?: string; heroIntroduction?: string }> {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return {};
    try {
        const payload = await getPayload({ config });
        const copy = await payload.findGlobal({ slug: "homepage-copy", locale, overrideAccess: false });
        return { heroMission: typeof copy.heroMission === "string" ? copy.heroMission : undefined, heroIntroduction: typeof copy.heroIntroduction === "string" ? copy.heroIntroduction : undefined };
    } catch (error) {
        console.error("Unable to load homepage copy from Payload", error);
        return {};
    }
}

export async function getNewsContent(locale: Locale): Promise<NewsContent> {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return { items: [] };
    try {
        const payload = await getPayload({ config });
        const [entries, copy] = await Promise.all([
            payload.find({ collection: "events-news", locale, where: { _status: { equals: "published" } }, sort: "-startsAt", limit: 100, depth: 1, overrideAccess: false }),
            payload.findGlobal({ slug: "events-news-copy", locale, overrideAccess: false }),
        ]);
        const items = entries.docs.map((raw) => {
            const doc = raw as unknown as Record<string, unknown>;
            const media = typeof doc.image === "object" && doc.image ? doc.image as Record<string, unknown> : undefined;
            return { id: String(doc.id), title: String(doc.title ?? ""), excerpt: String(doc.excerpt ?? ""), type: String(doc.type ?? ""), startsAt: String(doc.startsAt ?? ""), endsAt: doc.endsAt ? String(doc.endsAt) : undefined, location: doc.location ? String(doc.location) : undefined, organizer: doc.organizer ? String(doc.organizer) : undefined, organizerUrl: doc.organizerUrl ? String(doc.organizerUrl) : undefined, image: media?.url ? String(media.url) : undefined, imageAlt: media?.alt ? String(media.alt) : undefined };
        });
        return { items, title: typeof copy.title === "string" ? copy.title : undefined, intro: typeof copy.intro === "string" ? copy.intro : undefined, empty: typeof copy.empty === "string" ? copy.empty : undefined };
    } catch (error) {
        console.error("Unable to load Events & News from Payload", error);
        return { items: [] };
    }
}
