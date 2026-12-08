import type { Metadata } from "next";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { ProductSectionV2 } from "@/components/home/ProductSectionV2";
import { conceptsHub } from "@/data/concepts-hub";
import { getRequestLocale } from "@/i18n/request";
import { getPageGlobal, pickText } from "@/lib/page-content";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${conceptsHub[locale].title} | Aqua Pharma` };
}

export default async function ConceptsPage() {
    const locale = await getRequestLocale();
    const source = conceptsHub[locale];
    const doc = await getPageGlobal("concepts-page", locale);
    const [fish, shrimp] = source.cards;
    const image = (name: string) => typeof doc[name] === "object" && doc[name] ? doc[name] as { url?: string; alt?: string } : {};
    const fishImage = image("fishImage");
    const shrimpImage = image("shrimpImage");
    const content = {
        title: pickText(doc.title, source.title),
        subtitle: pickText(doc.lead, source.subtitle),
        cards: [
            { ...fish, image: pickText(fishImage.url, fish.image), alt: pickText(fishImage.alt, fish.alt), title: pickText(doc.fishTitle, fish.title), description: pickText(doc.fishDescription, fish.description), cta: pickText(doc.fishCta, fish.cta) },
            { ...shrimp, image: pickText(shrimpImage.url, shrimp.image), alt: pickText(shrimpImage.alt, shrimp.alt), title: pickText(doc.shrimpTitle, shrimp.title), description: pickText(doc.shrimpDescription, shrimp.description), cta: pickText(doc.shrimpCta, shrimp.cta) },
        ],
    };
    return <main className="min-h-screen bg-(--brand-paper)"><Navbar /><ProductSectionV2 asPage content={content} /><Footer /></main>;
}
