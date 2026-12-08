import { getPayload } from "payload";
import config from "@/payload.config";
import type { Locale } from "@/i18n/config";
import type { QuickNavOverrides } from "@/components/home/QuickNavBlocks";
import type { MarketOverrides } from "@/components/home/MapSection";
import type { EventsNew } from "@/payload-types";
import { cache } from "react";

export type NewsItem = { id: string; title: string; excerpt: string; type: string; startsAt: string; endsAt?: string; location?: string; organizer?: string; organizerUrl?: string; image?: string; imageAlt?: string };
export type NewsContent = { items: NewsItem[]; title?: string; intro?: string; empty?: string };

export const getHomepageCopy = cache(async (locale: Locale): Promise<{ heroMission?: string; heroIntroduction?: string; heroImage?: { url?: string | null; alt?: string | null } | null } & QuickNavOverrides & MarketOverrides> => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return {};
    try {
        const payload = await getPayload({ config });
        const copy = await payload.findGlobal({ slug: "homepage-copy", locale, fallbackLocale: false, depth: 1, overrideAccess: false });
        const image = (value: unknown) => typeof value === "object" && value !== null && "url" in value ? value as { url?: string | null; alt?: string | null } : undefined;
        return { ...copy, heroImage: image(copy.heroImage), quickNavFishImage: image(copy.quickNavFishImage), quickNavShrimpImage: image(copy.quickNavShrimpImage), quickNavSystemsImage: image(copy.quickNavSystemsImage), heroMission: copy.heroMission ?? undefined, heroIntroduction: copy.heroIntroduction ?? undefined, quickNavTitle: copy.quickNavTitle ?? undefined, quickNavIntro: copy.quickNavIntro ?? undefined, quickNavFishTitle: copy.quickNavFishTitle ?? undefined, quickNavFishCta: copy.quickNavFishCta ?? undefined, quickNavShrimpTitle: copy.quickNavShrimpTitle ?? undefined, quickNavShrimpCta: copy.quickNavShrimpCta ?? undefined, quickNavSystemsTitle: copy.quickNavSystemsTitle ?? undefined, quickNavSystemsCta: copy.quickNavSystemsCta ?? undefined };
    } catch (error) {
        console.error("Unable to load homepage copy from Payload", error);
        return {};
    }
});

function toNewsItem(doc: EventsNew): NewsItem {
    const image = typeof doc.image === "object" ? doc.image : null;
    return {
        id: String(doc.id), title: doc.title, excerpt: doc.excerpt, type: doc.type,
        startsAt: doc.startsAt, endsAt: doc.endsAt ?? undefined, location: doc.location ?? undefined,
        organizer: doc.organizer ?? undefined, organizerUrl: doc.organizerUrl ?? undefined,
        image: image?.url ?? undefined, imageAlt: image?.alt ?? undefined,
    };
}

export async function getPublishedStory(id: string, locale: Locale) {
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || !process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return null;
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
        collection: "events-news", locale, depth: 1, limit: 1, overrideAccess: false,
        where: { and: [{ id: { equals: Number(id) } }, { _status: { equals: "published" } }] },
    });
    return docs[0] ? toNewsItem(docs[0]) : null;
}

export const getNewsContent = cache(async (locale: Locale): Promise<NewsContent> => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return { items: [] };
    try {
        const payload = await getPayload({ config });
        const [entries, copy] = await Promise.all([
            payload.find({ collection: "events-news", locale, where: { _status: { equals: "published" } }, sort: "-startsAt", pagination: false, depth: 1, overrideAccess: false }),
            payload.findGlobal({ slug: "events-news-copy", locale, fallbackLocale: false, depth: 0, overrideAccess: false }),
        ]);
        const items = entries.docs.map(toNewsItem);
        return { items, title: typeof copy.title === "string" ? copy.title : undefined, intro: typeof copy.intro === "string" ? copy.intro : undefined, empty: typeof copy.empty === "string" ? copy.empty : undefined };
    } catch (error) {
        console.error("Unable to load Events & News from Payload", error);
        return { items: [] };
    }
});
