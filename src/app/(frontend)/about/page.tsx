import type { Metadata } from "next";
import { AboutPageContent } from "@/components/core/AboutPageContent";
import { getEditorialPagesContent } from "@/i18n/editorial-pages";
import { getRequestLocale } from "@/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return getEditorialPagesContent(locale).about.metadata;
}

export default async function AboutPage() {
    return <AboutPageContent locale={await getRequestLocale()} />;
}
