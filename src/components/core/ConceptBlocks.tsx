import { ActionLabel } from "@/components/core/ActionLabels";
import Link from "next/link";
import { conceptUi } from "@/data/concept-ui";
import { defaultLocale, type Locale } from "@/i18n/config";

export type Offer = { title: string; lead?: string; fields: { label: string; value: string }[] };

export function OfferCard({ offer, previewPrefix, previewFieldIndexes }: { offer: Offer; previewPrefix?: string; previewFieldIndexes?: number[] }) {
    return (
        <article className="border-t-2 border-(--brand-cyan) pt-5">
            <h3 data-preview-field={previewPrefix ? `${previewPrefix}.title` : undefined} className="text-2xl text-(--brand-blue)">{offer.title}</h3>
            {offer.lead ? <p data-preview-field={previewPrefix ? `${previewPrefix}.lead` : undefined} className="mt-4 leading-7 text-(--brand-dark)/85">{offer.lead}</p> : null}
            <dl className="mt-5 grid gap-x-8 gap-y-1 sm:grid-cols-[11rem_1fr] sm:gap-y-3">{offer.fields.map((field, index) => <div key={field.label} className="contents"><dt data-preview-field={previewPrefix && previewFieldIndexes?.[index] !== undefined ? `${previewPrefix}.fields.${previewFieldIndexes[index]}.label` : undefined} className="pt-3 text-sm font-semibold text-(--brand-blue) sm:pt-0.5">{field.label}</dt><dd data-preview-field={previewPrefix && previewFieldIndexes?.[index] !== undefined ? `${previewPrefix}.fields.${previewFieldIndexes[index]}.value` : undefined} className="leading-7 text-(--brand-dark)/80">{field.value}</dd></div>)}</dl>
        </article>
    );
}

export function SustainabilityNote({ locale = defaultLocale }: { locale?: Locale }) {
    const ui = conceptUi[locale];
    return <aside className="mt-8 border-l-2 border-(--brand-cyan) pl-5"><h3 className="font-semibold text-(--brand-blue)">{ui.sustainabilityTitle}</h3><p className="mt-2 leading-7 text-(--brand-dark)/80">{ui.sustainabilityBody}</p></aside>;
}

export function DosingSummary({ locale = defaultLocale }: { locale?: Locale }) {
    const ui = conceptUi[locale];
    return <div className="mt-7"><ul className="grid gap-3 sm:grid-cols-3">{ui.dosingUnits.map(unit => <li key={unit} className="border-t border-(--brand-blue)/20 pt-3 text-(--brand-blue)">{unit}</li>)}</ul><Link href="/systems-services#dosing-systems" className="brand-button mt-6"><ActionLabel name="dosing">{ui.dosingReadMore}</ActionLabel> →</Link></div>;
}
