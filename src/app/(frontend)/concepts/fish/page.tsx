import type { Metadata } from "next";
import { ArchitectureLanding } from "@/components/core/ArchitectureLanding";
import { HseBlock } from "@/components/core/HseBlock";
import { getArchitecturePages } from "@/data/architecture-pages";
import { getRequestLocale } from "@/i18n/request";
import { getPageGlobal, mergeArchitecturePage } from "@/lib/page-content";

async function loadPage() {
    const locale = await getRequestLocale();
    return { locale, page: mergeArchitecturePage(getArchitecturePages(locale).fish, await getPageGlobal("fish-page", locale)) };
}

export async function generateMetadata(): Promise<Metadata> {
    const { page } = await loadPage();
    return { title: `${page.title} | Aqua Pharma` };
}

export default async function FishPage() {
    const { locale, page } = await loadPage();
    return <ArchitectureLanding page={page} hseBlock={<HseBlock sector="fish" locale={locale} />} locale={locale} showContact={false} />;
}
