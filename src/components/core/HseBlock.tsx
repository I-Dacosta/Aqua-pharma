import { SafetyGuides } from "./SafetyGuides";
import { ActionLabel } from "@/components/core/ActionLabels";
import Link from "next/link";
import { conceptUi } from "@/data/concept-ui";
import { HseDocumentList } from "@/components/core/HseDocumentList";
import { getHseDocuments } from "@/lib/hse-documents";
import { defaultLocale, type Locale } from "@/i18n/config";

export async function HseBlock({ sector, locale = defaultLocale }: { sector: "fish" | "shrimp" | "systems"; locale?: Locale }) {
    const href = sector === "systems" ? "/contact" : "/systems-services#hse-product-stewardship";
    const documents = await getHseDocuments(sector);
    return <div className="mt-6"><SafetyGuides sector={sector} locale={locale} /><HseDocumentList groups={documents} labels={conceptUi[locale].hseDocuments} initialLanguage={locale === "es" ? "es" : "en"} /><Link className="brand-button mt-6" href={href}><ActionLabel name="hse">{conceptUi[locale].hseButton}</ActionLabel> →</Link></div>;
}
