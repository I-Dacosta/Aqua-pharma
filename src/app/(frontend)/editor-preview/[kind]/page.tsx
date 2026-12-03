import { notFound } from "next/navigation";
import { EditorPreview } from "@/components/core/EditorPreview";
import { getNewsContent } from "@/lib/events-content";
import { getRequestLocale } from "@/i18n/request";
import { isLocale } from "@/i18n/config";
import { getSiteContent } from "@/i18n/site-content";
import { SiteLocaleProvider } from "@/components/core/SiteLocaleProvider";
import { HseBlock } from "@/components/core/HseBlock";
import { AboutPageContent } from "@/components/core/AboutPageContent";
import { SystemsPageContent } from "@/components/core/SystemsPageContent";
import { ContactPageContent } from "@/components/core/ContactPageContent";
import { PageVisualPreview } from "@/components/core/PageVisualPreview";

export default async function PreviewPage({ params, searchParams }: { params: Promise<{ kind: string }>; searchParams: Promise<{ locale?: string }> }) {
    const { kind } = await params;
    if (!["events-news", "homepage", "news-copy", "concepts", "fish", "shrimp", "rd", "about", "systems", "contact"].includes(kind)) notFound();
    const requested = (await searchParams).locale;
    const locale = requested && isLocale(requested) ? requested : await getRequestLocale();
    if (kind === "about" || kind === "systems" || kind === "contact") {
        const page = kind === "about" ? <AboutPageContent locale={locale} sourceOnly /> : kind === "systems" ? <SystemsPageContent locale={locale} sourceOnly /> : <ContactPageContent locale={locale} sourceOnly />;
        return <SiteLocaleProvider locale={locale} content={getSiteContent(locale)}><PageVisualPreview kind={kind}>{page}</PageVisualPreview></SiteLocaleProvider>;
    }
    const news = kind === "homepage" ? await getNewsContent(locale) : undefined;
    const hseBlock = kind === "fish" || kind === "shrimp" ? <HseBlock sector={kind} locale={locale} /> : undefined;
    return <SiteLocaleProvider locale={locale} content={getSiteContent(locale)}><EditorPreview kind={kind as "events-news" | "homepage" | "news-copy" | "concepts" | "fish" | "shrimp" | "rd"} news={news} hseBlock={hseBlock} /></SiteLocaleProvider>;
}
