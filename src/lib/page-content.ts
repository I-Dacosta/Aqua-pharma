import { getPayload } from "payload";
import config from "@/payload.config";
import type { Locale } from "@/i18n/config";
import type { ArchitecturePage } from "@/data/architecture-pages";
import type { Offer } from "@/components/core/ConceptBlocks";
import { cache } from "react";

export type PageGlobalSlug = "about-page" | "concepts-page" | "fish-page" | "shrimp-page" | "rd-page" | "systems-page" | "contact-page";
type Doc = Record<string, unknown>;

// Reads one page global in one language, without Payload's locale fallback, so
// an empty Spanish or Norwegian field falls back to the source copy in that
// language rather than to English. Returns {} when Payload is unavailable.
export const getPageGlobal = cache(async (slug: import('payload').GlobalSlug, locale: Locale): Promise<Doc> => {
    if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return {};
    try {
        const payload = await getPayload({ config });
        return (await payload.findGlobal({ slug, locale, fallbackLocale: false, depth: 1, overrideAccess: false })) as unknown as Doc;
    } catch (error) {
        console.error(`Unable to load ${slug} from Payload`, error);
        return {};
    }
});

/** The Payload value when it has text, otherwise the source copy. */
export function pickText(value: unknown, fallback: string): string {
    return typeof value === "string" && value.trim() ? value : fallback;
}

/** Payload rows of { text } when there are any, otherwise the source list. */
export function pickList(value: unknown, fallback: string[]): string[] {
    if (!Array.isArray(value)) return fallback;
    const items = value.map((row) => (row as Doc)?.text).filter((item): item is string => typeof item === "string" && item.trim() !== "");
    return items.length ? items : fallback;
}

function pickOffers(value: unknown, fallback: Offer[] | undefined): Offer[] | undefined {
    if (!Array.isArray(value) || !value.length) return fallback;
    return value.map((raw) => {
        const row = raw as Doc;
        const fields = Array.isArray(row.fields) ? row.fields.map((field) => ({ label: String((field as Doc).label ?? ""), value: String((field as Doc).value ?? "") })).filter((field) => field.label && field.value) : [];
        return { title: String(row.title ?? ""), lead: typeof row.lead === "string" && row.lead.trim() ? row.lead : undefined, fields };
    });
}

/** Overlays a concept/R&D page global on the source page, section by section. */
export function mergeArchitecturePage(page: ArchitecturePage, doc: Doc): ArchitecturePage {
    const rows = new Map<string, Doc>();
    if (Array.isArray(doc.sections)) for (const raw of doc.sections) { const row = raw as Doc; if (typeof row.sectionId === "string") rows.set(row.sectionId, row); }
    const image = typeof doc.heroImage === "object" && doc.heroImage ? doc.heroImage as Doc : {};
    return {
        ...page,
        image: pickText(image.url, page.image),
        imageAlt: pickText(image.alt, page.imageAlt),
        eyebrow: pickText(doc.eyebrow, page.eyebrow),
        title: pickText(doc.title, page.title),
        intro: pickText(doc.intro, page.intro),
        sections: page.sections.map((section) => {
            const row = rows.get(section.id);
            const video = doc.treatmentVideo as {url?: string} | null;
            if (section.id === "bath-treatments" && section.video && video?.url) section = { ...section, video: { ...section.video, src: video.url } };
            if (!row) return section;
            return {
                ...section,
                title: pickText(row.title, section.title),
                lead: section.lead === undefined && !row.lead ? undefined : pickText(row.lead, section.lead ?? ""),
                body: section.body === undefined && !row.body ? undefined : pickText(row.body, section.body ?? ""),
                points: section.points ? pickList(row.points, section.points) : pickList(row.points, []).length ? pickList(row.points, []) : undefined,
                offers: pickOffers(row.offers, section.offers),
                link: section.link ? { ...section.link, label: pickText(row.linkLabel, section.link.label) } : section.link,
            };
        }),
    };
}

/** Source page → Payload sections array (used by the seed script). */
export function architectureToGlobal(page: ArchitecturePage) {
    return {
        eyebrow: page.eyebrow,
        title: page.title,
        intro: page.intro,
        sections: page.sections.map((section) => ({
            sectionId: section.id,
            title: section.title,
            lead: section.lead ?? "",
            body: section.body ?? "",
            points: (section.points ?? []).map((text) => ({ text })),
            offers: (section.offers ?? []).map((offer) => ({ title: offer.title, lead: offer.lead ?? "", fields: offer.fields.map((field) => ({ label: field.label, value: field.value })) })),
            linkLabel: section.link?.label ?? "",
        })),
    };
}
