import type { Metadata } from "next";
import { ArchitectureLanding } from "@/components/core/ArchitectureLanding";
import { getArchitecturePages } from "@/data/architecture-pages";
import { getRequestLocale } from "@/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${getArchitecturePages(locale).shrimp.title} | Aqua Pharma` };
}

export default async function ShrimpPage() {
    const locale = await getRequestLocale();
    return <ArchitectureLanding page={getArchitecturePages(locale).shrimp} sector="shrimp" locale={locale} showContact={false} />;
}
