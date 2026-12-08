"use client";

import { useLivePreview } from "@payloadcms/live-preview-react";
import { useEffect, useState, type ReactNode } from "react";
import { PencilLine } from "lucide-react";
import { Navbar } from "@/components/core/Navbar";
import { NewsStory } from "./NewsStory";
import { Footer } from "@/components/core/Footer";
import { Hero } from "@/components/home/Hero";
import { News } from "@/components/home/News";
import { MapSection, type MarketOverrides } from "@/components/home/MapSection";
import { QuickNavBlocks, type QuickNavOverrides } from "@/components/home/QuickNavBlocks";
import { ProductSectionV2 } from "@/components/home/ProductSectionV2";
import { conceptsHub } from "@/data/concepts-hub";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";
import { ArchitectureLanding } from "@/components/core/ArchitectureLanding";
import { getArchitecturePages, type ArchitecturePage } from "@/data/architecture-pages";
import type { NewsContent, NewsItem } from "@/lib/events-content";

const initialData: Record<string, unknown> = {};
const fieldLabels: Record<string, string> = { heroImage: "Hero image", fishImage: "Fish image", shrimpImage: "Shrimp image", quickNavFishImage: "Fish image", quickNavShrimpImage: "Shrimp image", quickNavSystemsImage: "Systems image", image: "Image", heroMission: "Mission line", heroIntroduction: "Introduction", marketTitle: "Markets heading", marketEmployeeCount: "Employee count", marketEmployees: "Employees label", marketCountries: "Countries label", marketJointShare: "Joint venture share", marketJointVenture: "Joint venture label", marketPartners: "Partners", marketFish: "Fish legend", marketShrimp: "Shrimp legend", marketSummary: "Markets summary", quickNavTitle: "Section heading", quickNavIntro: "Section introduction", quickNavFishTitle: "Fish heading", quickNavFishCta: "Fish button", quickNavShrimpTitle: "Shrimp heading", quickNavShrimpCta: "Shrimp button", quickNavSystemsTitle: "Systems heading", quickNavSystemsCta: "Systems button", title: "Title", lead: "Lead", fishTitle: "Fish title", fishDescription: "Fish description", fishCta: "Fish button", shrimpTitle: "Shrimp title", shrimpDescription: "Shrimp description", shrimpCta: "Shrimp button", excerpt: "Short text", intro: "Introduction", empty: "Empty message" };
const previewData = async ({ data }: { data: { data?: Record<string, unknown> } }) => {
    const value = { ...data.data };
    await Promise.all(["treatmentVideo", "image", "heroImage", "fishImage", "shrimpImage", "quickNavFishImage", "quickNavShrimpImage", "quickNavSystemsImage"].map(async field => {
        if (typeof value[field] !== "number" && typeof value[field] !== "string") return;
        const response = await fetch(`/api/${field === "treatmentVideo" ? "videos" : "media"}/${encodeURIComponent(String(value[field]))}`, { credentials: "same-origin" });
        if (response.ok) value[field] = await response.json();
    }));
    return Response.json(value);
};

export function EditorPreview({ kind, news, hseBlock }: { kind: "events-news" | "homepage" | "concepts" | "fish" | "shrimp" | "rd"; news?: NewsContent; hseBlock?: ReactNode }) {
    const { data } = useLivePreview({ initialData, serverURL: typeof window === "undefined" ? "" : window.location.origin, depth: 1, requestHandler: previewData });
    const { locale } = useSiteLocale();
    const [selectedField, setSelectedField] = useState<string | null>(null);
    useEffect(() => {
        if (window.parent === window) return;
        const selectors = kind === "homepage"
            ? { ".hero-panel": "heroImage", ".hero-reference-mission": "heroMission", ".hero-reference-copy": "heroIntroduction", "#quick-nav h2": "quickNavTitle", "#quick-nav h2 + p": "quickNavIntro", "#quick-nav article:nth-child(1) .aspect-square": "quickNavFishImage", "#quick-nav article:nth-child(1) h3": "quickNavFishTitle", "#quick-nav article:nth-child(1) .brand-button": "quickNavFishCta", "#quick-nav article:nth-child(2) .aspect-square": "quickNavShrimpImage", "#quick-nav article:nth-child(2) h3": "quickNavShrimpTitle", "#quick-nav article:nth-child(2) .brand-button": "quickNavShrimpCta", "#quick-nav article:nth-child(3) .aspect-square": "quickNavSystemsImage", "#quick-nav article:nth-child(3) h3": "quickNavSystemsTitle", "#quick-nav article:nth-child(3) .brand-button": "quickNavSystemsCta" }
            : kind === "fish" || kind === "shrimp" || kind === "rd"
                ? { "main > header > div.absolute": "heroImage", "main > header h1": "title", "main > header .eyebrow": "eyebrow", "main > header h1 + p": "intro" }
            : kind === "concepts"
                ? { "#products h1": "title", "#products h1 + p": "lead", "#products article:nth-child(1) a > div:first-child": "fishImage", "#products article:nth-child(1) h3": "fishTitle", "#products article:nth-child(1) h3 + p": "fishDescription", "#products article:nth-child(1) .brand-button": "fishCta", "#products article:nth-child(2) a > div:first-child": "shrimpImage", "#products article:nth-child(2) h3": "shrimpTitle", "#products article:nth-child(2) h3 + p": "shrimpDescription", "#products article:nth-child(2) .brand-button": "shrimpCta" }
            : { "main > article img": "image", "main > article h1": "title", "main > article > p.mt-8": "excerpt" };
        const elements: HTMLElement[] = [];
        if (kind === "fish" || kind === "shrimp" || kind === "rd") {
            document.querySelectorAll<HTMLElement>("[data-preview-field]").forEach(element => {
                const field = element.dataset.previewField;
                if (!field) return;
                element.dataset.visualField = field;
                element.setAttribute("role", "button");
                element.tabIndex = 0;
                element.setAttribute("aria-label", "Edit section text");
                element.title = "Click to edit";
                elements.push(element);
            });
        }
        if (kind === "homepage") {
            document.querySelectorAll<HTMLElement>("#markets-snapshot [data-market-field]").forEach(element => {
                const field = element.dataset.marketField;
                if (!field) return;
                element.dataset.visualField = field;
                element.setAttribute("role", "button");
                element.tabIndex = 0;
                element.setAttribute("aria-label", `Edit ${field.replace(/^market/, "")}`);
                element.title = "Click to edit";
                elements.push(element);
            });
        }
        for (const [selector, field] of Object.entries(selectors)) {
            document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
                element.dataset.visualField = field;
                element.setAttribute("role", "button");
                element.tabIndex = 0;
                element.setAttribute("aria-label", `Edit ${fieldLabels[field] || field}`);
                element.title = "Click to edit";
                elements.push(element);
            });
        }
        const preventNavigation = (event: MouseEvent) => {
            const element = (event.target as HTMLElement).closest<HTMLElement>("[data-visual-field]");
            if (element) {
                event.preventDefault();
                event.stopPropagation();
                setSelectedField(element.dataset.visualField ?? null);
                window.parent.postMessage({ type: "aqua-visual-select", field: element.dataset.visualField }, window.location.origin);
            } else if (kind === "homepage" && (event.target as HTMLElement).closest("#quick-nav")) {
                event.preventDefault();
                event.stopPropagation();
                window.parent.postMessage({ type: "aqua-visual-section", section: "quickNav" }, window.location.origin);
            } else if (kind === "homepage" && (event.target as HTMLElement).closest("#markets-snapshot")) {
                window.parent.postMessage({ type: "aqua-visual-section", section: "markets" }, window.location.origin);
            } else if (kind === "homepage" && (event.target as HTMLElement).closest("#news")) {
                event.preventDefault();
                event.stopPropagation();
                const article = (event.target as HTMLElement).closest<HTMLElement>("[data-news-id]");
                window.parent.postMessage({ type: "aqua-visual-section", section: "news", id: article?.dataset.newsId }, window.location.origin);
            } else if (kind === "homepage" && (event.target as HTMLElement).closest(".hero-reference-layout")) {
                window.parent.postMessage({ type: "aqua-visual-section", section: "hero" }, window.location.origin);
            }
        };
        const keyboardSelect = (event: KeyboardEvent) => {
            if ((event.key === "Enter" || event.key === " ") && (event.target as HTMLElement).hasAttribute("data-visual-field")) {
                event.preventDefault();
                (event.target as HTMLElement).click();
            }
        };
        document.addEventListener("click", preventNavigation, true);
        document.addEventListener("keydown", keyboardSelect);
        return () => {
            document.removeEventListener("click", preventNavigation, true);
            document.removeEventListener("keydown", keyboardSelect);
            elements.forEach((element) => { element.removeAttribute("role"); element.removeAttribute("tabindex"); element.removeAttribute("aria-label"); element.removeAttribute("title"); delete element.dataset.visualField; });
        };
    }, [kind, data]);
    const editStyle = <><style>{`[aria-labelledby="cookie-banner-title"] { display: none; } [data-visual-field] { cursor: text; outline: 2px solid transparent; outline-offset: 5px; border-radius: 2px; transition: outline-color 120ms, background-color 120ms; } [data-visual-field$=Image], [data-visual-field=image] { cursor: pointer; } [data-visual-field]:hover { outline-color: #178ea5; background-color: rgba(109,198,224,.12); } [data-visual-field]:focus { outline-color: #007c93; background-color: rgba(109,198,224,.15); } .ap-preview-selection { position: fixed; z-index: 100; left: 16px; bottom: 16px; display: flex; align-items: center; gap: 8px; max-width: calc(100% - 32px); padding: 9px 12px; border: 1px solid #455064; border-radius: 6px; background: #1d224a; color: white; font: 500 13px/1.3 Avenir, Calibri, sans-serif; box-shadow: 0 3px 14px #0003; pointer-events: none; } @media (prefers-reduced-motion: reduce) { [data-visual-field] { transition: none; } }`}</style>{selectedField && <div className="ap-preview-selection" role="status"><PencilLine size={15} aria-hidden="true" />{fieldLabels[selectedField] ?? "Section text"}</div>}</>;
    if (kind === "homepage") return <main>{editStyle}<Navbar /><Hero mission={typeof data.heroMission === "string" ? data.heroMission : undefined} introduction={typeof data.heroIntroduction === "string" ? data.heroIntroduction : undefined} image={typeof data.heroImage === "object" ? data.heroImage as { url?: string | null; alt?: string | null } : undefined} /><MapSection id="markets-snapshot" overrides={data as MarketOverrides} /><QuickNavBlocks overrides={data as QuickNavOverrides} /><News today={new Date().toISOString().slice(0, 10)} data={news ?? { items: [] }} /><Footer /></main>;


    if (kind === "concepts") {
        const source = conceptsHub[locale];
        const value = (name: string, fallback: string) => typeof data[name] === "string" && data[name].trim() ? data[name] as string : fallback;
        const content = { ...source, title: value("title", source.title), subtitle: value("lead", source.subtitle), cards: source.cards.map((card, index) => { const image = data[index ? "shrimpImage" : "fishImage"]; const media = typeof image === "object" && image ? image as Record<string, unknown> : {}; return { ...card, image: typeof media.url === "string" && media.url ? media.url : card.image, alt: typeof media.alt === "string" && media.alt ? media.alt : card.alt, title: value(index ? "shrimpTitle" : "fishTitle", card.title), description: value(index ? "shrimpDescription" : "fishDescription", card.description), cta: value(index ? "shrimpCta" : "fishCta", card.cta) }; }) };
        return <main>{editStyle}<Navbar /><ProductSectionV2 asPage content={content} /><Footer /></main>;
    }

    if (kind === "fish" || kind === "shrimp" || kind === "rd") {
        const source: ArchitecturePage = getArchitecturePages(locale)[kind];
        const value = (input: unknown, fallback: string) => typeof input === "string" && input.trim() ? input : fallback;
        const rows = Array.isArray(data.sections) ? data.sections as Record<string, unknown>[] : [];
        const media = typeof data.heroImage === "object" && data.heroImage ? data.heroImage as Record<string, unknown> : {};
        const page = { ...source, image: value(media.url, source.image), imageAlt: value(media.alt, source.imageAlt), eyebrow: value(data.eyebrow, source.eyebrow), title: value(data.title, source.title), intro: value(data.intro, source.intro), sections: source.sections.map(section => {
            const row = rows.find(item => item.sectionId === section.id);
            const video = data.treatmentVideo as { url?: string } | null;
            if (section.id === "bath-treatments" && section.video && video?.url) section = { ...section, video: { ...section.video, src: video.url } };
            if (!row) return section;
            const points = Array.isArray(row.points) ? row.points.map(item => typeof item?.text === "string" ? item.text : "").filter(text => text.trim()) : [];
            const offers = Array.isArray(row.offers) && row.offers.length ? row.offers.map(offer => ({ title: String(offer.title ?? ""), lead: typeof offer.lead === "string" ? offer.lead : undefined, fields: Array.isArray(offer.fields) ? offer.fields.map((field: { label?: string; value?: string }) => ({ label: String(field.label ?? ""), value: String(field.value ?? "") })).filter((field: { label: string; value: string }) => field.label && field.value) : [] })) : section.offers;
            return { ...section, title: value(row.title, section.title), lead: value(row.lead, section.lead ?? "") || undefined, body: value(row.body, section.body ?? "") || undefined, points: points.length ? points : section.points, offers, link: section.link ? { ...section.link, label: value(row.linkLabel, section.link.label) } : undefined };
        }) };
        const previewRows = Object.fromEntries(rows.flatMap((row, index) => typeof row.sectionId === "string" ? [[row.sectionId, index]] : []));
        const previewCounts = Object.fromEntries(rows.flatMap(row => typeof row.sectionId === "string" ? [[row.sectionId, {
            pointIndexes: Array.isArray(row.points) ? row.points.flatMap((point, index) => typeof point?.text === "string" && point.text.trim() ? [index] : []) : [],
            offerFields: Array.isArray(row.offers) ? row.offers.map(offer => Array.isArray(offer.fields) ? offer.fields.flatMap((field: { label?: string; value?: string }, index: number) => field.label && field.value ? [index] : []) : []) : [],
        }]] : []));
        return <>{editStyle}<ArchitectureLanding page={page} hseBlock={hseBlock} locale={locale} showContact={false} previewRows={previewRows} previewCounts={previewCounts} /></>;
    }

    const media = typeof data.image === "object" && data.image ? data.image as Record<string, unknown> : undefined;
    const date = typeof data.startsAt === "string" && !Number.isNaN(Date.parse(data.startsAt)) ? data.startsAt : new Date().toISOString();
    const item: NewsItem = { id: String(data.id ?? "preview"), title: typeof data.title === "string" ? data.title : "", excerpt: typeof data.excerpt === "string" ? data.excerpt : "", type: typeof data.type === "string" ? data.type : "event", startsAt: date, endsAt: typeof data.endsAt === "string" ? data.endsAt : undefined, location: typeof data.location === "string" ? data.location : undefined, organizerUrl: typeof data.organizerUrl === "string" ? data.organizerUrl : undefined, image: typeof media?.url === "string" ? media.url : undefined, imageAlt: typeof media?.alt === "string" ? media.alt : undefined };
    return <>{editStyle}<NewsStory item={item} share={"https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent((typeof window !== "undefined" ? location.origin : "") + "/events-news/" + item.id)} /></>;
}
