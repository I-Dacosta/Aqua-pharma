import Team from "../../about/team/page";
import Media from "../../about/media/page";
import Pioneering from "../../about/pioneering/page";
import Sustainability from "../../sustainability/page";
import Press from "../../press/page";
import Cookies from "../../cookies/page";
import Release from "../../press/[slug]/page";
import Product from "../../products/[slug]/page";
import { secondaryPages } from "@/payload/site-pages";
import { ActionLabelsProvider } from "@/components/core/ActionLabels";
import { getPageGlobal } from "@/lib/page-content";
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
    const secondary = secondaryPages.find(p => p.slug === kind);
    if (!secondary && !["events-news", "homepage", "news-copy", "concepts", "fish", "shrimp", "rd", "about", "systems", "contact"].includes(kind)) notFound();
    const requested = (await searchParams).locale;
    const locale = requested && isLocale(requested) ? requested : await getRequestLocale();
    const actions = await getPageGlobal("interface-copy", locale);
    if (secondary) {
        const path = secondary.path;
        const props = { searchParams: Promise.resolve({locale}), params: Promise.resolve({slug: path.split("/").pop()!}) };
        const Page = path.startsWith("/products/") ? Product : path.startsWith("/press/") ? Release : ({"/about/team":Team, "/about/media":Media, "/about/pioneering":Pioneering, "/sustainability":Sustainability, "/press":Press, "/cookies":Cookies})[path];
        if (!Page) notFound();
        return <ActionLabelsProvider value={actions}><SiteLocaleProvider locale={locale} content={getSiteContent(locale)}><PageVisualPreview kind="secondary"><Page {...props} /></PageVisualPreview></SiteLocaleProvider></ActionLabelsProvider>;
    }
    if (kind === "about" || kind === "news-copy" || kind === "systems" || kind === "contact") {
        const page = kind === "news-copy" ? <AboutPageContent locale={locale} /> : kind === "about" ? <AboutPageContent locale={locale} sourceOnly /> : kind === "systems" ? <SystemsPageContent locale={locale} sourceOnly /> : <ContactPageContent locale={locale} sourceOnly />;
        return <ActionLabelsProvider value={actions}><SiteLocaleProvider locale={locale} content={getSiteContent(locale)}><PageVisualPreview kind={kind}>{page}</PageVisualPreview></SiteLocaleProvider></ActionLabelsProvider>;
    }
    const news = kind === "homepage" ? await getNewsContent(locale) : undefined;
    const hseBlock = kind === "fish" || kind === "shrimp" ? <HseBlock sector={kind} locale={locale} /> : undefined;
    return <ActionLabelsProvider value={actions}><SiteLocaleProvider locale={locale} content={getSiteContent(locale)}><EditorPreview kind={kind as "events-news" | "homepage" | "concepts" | "fish" | "shrimp" | "rd"} news={news} hseBlock={hseBlock} /></SiteLocaleProvider></ActionLabelsProvider>;
}
