import Link from "next/link";
import { conceptUi } from "@/data/concept-ui";
import { defaultLocale, type Locale } from "@/i18n/config";

export type Offer = { title: string; lead?: string; fields: { label: string; value: string }[] };

export function OfferCard({ offer }: { offer: Offer }) {
    return (
        <article className="border-t-2 border-(--brand-cyan) pt-5">
            <h3 className="text-2xl text-(--brand-blue)">{offer.title}</h3>
            {offer.lead ? <p className="mt-4 leading-7 text-(--brand-dark)/85">{offer.lead}</p> : null}
            <dl className="mt-5 space-y-4">{offer.fields.map(field => <div key={field.label}><dt className="text-sm font-semibold text-(--brand-blue)">{field.label}</dt><dd className="mt-1 leading-7 text-(--brand-dark)/80">{field.value}</dd></div>)}</dl>
        </article>
    );
}

export function SustainabilityNote({ locale = defaultLocale }: { locale?: Locale }) {
    const ui = conceptUi[locale];
    return <aside className="mt-8 border-l-2 border-(--brand-cyan) pl-5"><h3 className="font-semibold text-(--brand-blue)">{ui.sustainabilityTitle}</h3><p className="mt-2 leading-7 text-(--brand-dark)/80">{ui.sustainabilityBody}</p></aside>;
}

export function HseBlock({ sector, locale = defaultLocale }: { sector: "fish" | "shrimp" | "systems"; locale?: Locale }) {
    const href = sector === "systems" ? "/contact" : "/systems-services#hse-product-stewardship";
    return <div className="mt-6"><Link className="brand-button" href={href}>{conceptUi[locale].hseButton} →</Link></div>;
}

export function DosingSummary({ locale = defaultLocale }: { locale?: Locale }) {
    const ui = conceptUi[locale];
    return <div className="mt-7"><ul className="grid gap-3 sm:grid-cols-3">{ui.dosingUnits.map(unit => <li key={unit} className="border-t border-(--brand-blue)/20 pt-3 text-(--brand-blue)">{unit}</li>)}</ul><Link href="/systems-services#dosing-systems" className="brand-button mt-6">{ui.dosingReadMore} →</Link></div>;
}
