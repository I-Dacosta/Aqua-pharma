import { getPageGlobal, pickText } from "./page-content";
import { secondaryPages } from "@/payload/site-pages";
import { getRequestLocale } from "@/i18n/request";
import { isLocale, type Locale } from "@/i18n/config";
export type PageLanguage = { searchParams?: Promise<{ locale?: string }> };
export async function pageLocale(props: PageLanguage) {
    const language = (await props.searchParams)?.locale;
    return language && isLocale(language) ? language : getRequestLocale();
}
export async function pageHeading(path: string, locale: Locale, fallback: string) {
    const page = secondaryPages.find((item) => item.path === path);
    return page
        ? pickText((await getPageGlobal(page.slug as import("payload").GlobalSlug, locale)).heading, fallback)
        : fallback;
}
