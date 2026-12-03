import type { Metadata } from "next";
import { SystemsPageContent, loadSystemsContent } from "@/components/core/SystemsPageContent";
import { getRequestLocale } from "@/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    const { page } = await loadSystemsContent(locale);
    return { title: `${page.title} | Aqua Pharma` };
}

export default async function SystemsServicesPage() {
    return <SystemsPageContent locale={await getRequestLocale()} />;
}
