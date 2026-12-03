import type { Metadata } from "next";
import { ArchitectureLanding } from "@/components/core/ArchitectureLanding";
import { getArchitecturePages } from "@/data/architecture-pages";
import { getRequestLocale } from "@/i18n/request";
import { getPageGlobal, mergeArchitecturePage } from "@/lib/page-content";

async function loadPage() {
    const locale = await getRequestLocale();
    return { locale, page: mergeArchitecturePage(getArchitecturePages(locale).rd, await getPageGlobal("rd-page", locale)) };
}

export async function generateMetadata(): Promise<Metadata> {
    const { page } = await loadPage();
    return { title: `${page.title} | Aqua Pharma` };
}

export default async function ResearchPage() {
    const { locale, page } = await loadPage();
    return <ArchitectureLanding page={page} sector="systems" locale={locale} showContact={false} />;
}
