import type { Metadata } from "next";
import { ContactPageContent } from "@/components/core/ContactPageContent";
import { getRequestLocale } from "@/i18n/request";
import { getSiteContent } from "@/i18n/site-content";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${getSiteContent(locale).contact.title} | Aqua Pharma` };
}

export default async function ContactPage() {
    return <ContactPageContent locale={await getRequestLocale()} />;
}
