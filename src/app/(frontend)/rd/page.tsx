import type { Metadata } from "next";
import { ArchitectureLanding } from "@/components/core/ArchitectureLanding";
import { getArchitecturePages } from "@/data/architecture-pages";
import { getRequestLocale } from "@/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${getArchitecturePages(locale).rd.title} | Aqua Pharma` };
}

export default async function ResearchPage() {
    const locale = await getRequestLocale();
    return <ArchitectureLanding page={getArchitecturePages(locale).rd} sector="systems" locale={locale} showContact={false} />;
}
