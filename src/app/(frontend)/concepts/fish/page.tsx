import type { Metadata } from "next";
import { ArchitectureLanding } from "@/components/core/ArchitectureLanding";
import { getArchitecturePages } from "@/data/architecture-pages";
import { getRequestLocale } from "@/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${getArchitecturePages(locale).fish.title} | Aqua Pharma` };
}

export default async function FishPage() {
    const locale = await getRequestLocale();
    return <ArchitectureLanding page={getArchitecturePages(locale).fish} sector="fish" locale={locale} showContact={false} />;
}
