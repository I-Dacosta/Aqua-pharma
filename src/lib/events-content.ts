import { getPayload } from "payload";
import config from "@/payload.config";
import type { Locale } from "@/i18n/config";
import type { QuickNavOverrides } from "@/components/home/QuickNavBlocks";
import type { MarketOverrides } from "@/components/home/MapSection";
import { cache } from "react";

export type NewsItem = { id: string; title: string; excerpt: string; type: string; startsAt: string; endsAt?: string; location?: string; organizer?: string; organizerUrl?: string; image?: string; imageAlt?: string };
export type NewsContent = { items: NewsItem[]; title?: string; intro?: string; empty?: string };

export const getHomepageCopy = cache(async (locale: Locale): Promise<{ heroMission?: string; heroIntroduction?: string } & QuickNavOverrides & MarketOverrides> => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return {};
    try {
        const payload = await getPayload({ config });
        const copy = await payload.findGlobal({ slug: "homepage-copy", locale, fallbackLocale: false, depth: 0, overrideAccess: false });
        return { ...copy, heroMission: copy.heroMission ?? undefined, heroIntroduction: copy.heroIntroduction ?? undefined, quickNavTitle: copy.quickNavTitle ?? undefined, quickNavIntro: copy.quickNavIntro ?? undefined, quickNavFishTitle: copy.quickNavFishTitle ?? undefined, quickNavFishCta: copy.quickNavFishCta ?? undefined, quickNavShrimpTitle: copy.quickNavShrimpTitle ?? undefined, quickNavShrimpCta: copy.quickNavShrimpCta ?? undefined, quickNavSystemsTitle: copy.quickNavSystemsTitle ?? undefined, quickNavSystemsCta: copy.quickNavSystemsCta ?? undefined };
    } catch (error) {
        console.error("Unable to load homepage copy from Payload", error);
        return {};
    }
});

export const getNewsContent = cache(async (locale: Locale): Promise<NewsContent> => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return { items: [] };
    try {
        const payload = await getPayload({ config });
        const [entries, copy] = await Promise.all([
            payload.find({ collection: "events-news", locale, where: { _status: { equals: "published" } }, sort: "-startsAt", limit: 100, depth: 1, overrideAccess: false }),
            payload.findGlobal({ slug: "events-news-copy", locale, fallbackLocale: false, depth: 0, overrideAccess: false }),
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
});
