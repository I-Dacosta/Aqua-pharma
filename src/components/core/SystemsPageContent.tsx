import { ActionLabel } from "@/components/core/ActionLabels";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { HseBlock } from "@/components/core/HseBlock";
import { DosingSelector } from "@/components/core/DosingSelector";
import { getArchitecturePages } from "@/data/architecture-pages";
import { conceptUi, systemsCopy } from "@/data/concept-ui";
import type { Locale } from "@/i18n/config";
import { getPageGlobal, pickList, pickText } from "@/lib/page-content";

// Source copy overlaid with the Payload "systems-page" global (empty fields keep the source text).
export async function loadSystemsContent(locale: Locale, sourceOnly = false) {
    const doc = sourceOnly ? {} : await getPageGlobal("systems-page", locale);
    const source = getArchitecturePages(locale).systems;
    const sourceCopy = systemsCopy[locale];
    const unitRows = new Map<string, Record<string, unknown>>();
    if (Array.isArray(doc.units)) for (const raw of doc.units) { const row = raw as Record<string, unknown>; if (typeof row.unit === "string") unitRows.set(row.unit, row); }
    const image = typeof doc.heroImage === "object" && doc.heroImage ? doc.heroImage as Record<string, unknown> : {};
    const page = { ...source, image: pickText(image.url, source.image), imageAlt: pickText(image.alt, source.imageAlt), title: pickText(doc.title, source.title), intro: pickText(doc.intro, source.intro) };
    const copy = {
        ...sourceCopy,
        units: sourceCopy.units.map((unit) => { const row = unitRows.get(unit.unit) ?? {}; return { ...unit, kind: pickText(row.kind, unit.kind), capacity: pickText(row.capacity, unit.capacity), notes: pickText(row.notes, unit.notes) }; }),
        highlights: pickList(doc.highlights, sourceCopy.highlights),
        protocolsBody: pickText(doc.protocolsBody, sourceCopy.protocolsBody),
        onSiteBody: pickText(doc.onSiteBody, sourceCopy.onSiteBody),
        hseBody: pickText(doc.hseBody, sourceCopy.hseBody),
        safetyGuidesIntro: pickText(doc.safetyGuidesIntro, sourceCopy.safetyGuidesIntro),
        safetyGuides: pickList(doc.safetyGuides, sourceCopy.safetyGuides),
        hseCta: pickText(doc.hseCta, sourceCopy.hseCta),
    };
    return { page, copy };
}

const wrap = "mx-auto w-full max-w-[100rem] px-6 md:px-12 lg:px-20";
const title = "font-heading text-[clamp(2rem,3.2vw,3.5rem)] font-light leading-[1.08] text-(--brand-blue)";
const text = "max-w-3xl text-[1.08rem] font-light leading-[1.8] text-(--brand-dark)/80";

export async function SystemsPageContent({ locale, sourceOnly = false }: { locale: Locale; sourceOnly?: boolean }) {
    const { page, copy } = await loadSystemsContent(locale, sourceOnly);
    const sections: Array<[string, string]> = [
        ["dosing-systems", copy.sections.dosing],
        ["protocols", copy.sections.protocols],
        ["on-site-support", copy.sections.onSite],
        ["hse-product-stewardship", copy.sections.hse],
    ];

    return <main className="bg-(--brand-paper) text-(--brand-dark)">
        <Navbar />
        <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-(--brand-blue) pb-16 pt-36 text-white">
            <Image src={page.image} alt={page.imageAlt} fill priority unoptimized={page.image.startsWith("http") || page.image.startsWith("/api/media/")} sizes="100vw" className="object-cover opacity-65" />
            <div className="absolute inset-0 bg-black/35" />
            <div className={`relative ${wrap}`}>{page.eyebrow ? <p className="eyebrow text-white/80">{page.eyebrow}</p> : null}<h1 className="mt-5 max-w-[15ch] font-heading text-6xl font-light">{page.title}</h1><p className="mt-7 max-w-3xl text-lg font-light leading-relaxed">{page.intro}</p></div>
        </header>
        <nav aria-label={conceptUi[locale].onThisPage} className="sticky top-(--navbar-height) z-30 overflow-x-auto border-b border-(--brand-blue)/15 bg-(--brand-paper)/95 px-6 backdrop-blur-sm md:px-12 lg:px-20"><div className="mx-auto flex w-max max-w-[100rem] gap-6 text-[0.85rem] text-(--brand-blue) lg:mx-0">{sections.map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center whitespace-nowrap py-2 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-(--brand-blue) md:py-3">{label}</a>)}</div></nav>
        <section id="dosing-systems" className="scroll-mt-52 py-20"><div className={wrap}>
            <h2 className={title}>{copy.sections.dosing}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">{copy.units.map(item => <article key={item.unit} className="border-t-2 border-(--brand-cyan) pt-5"><h3 className="font-heading text-4xl text-(--brand-blue)">{copy.unitLabel} {item.unit}</h3><p className="mt-3 text-sm font-semibold uppercase text-(--brand-ink-muted)">{item.kind}</p><p className="mt-3 text-2xl text-(--brand-blue)">{item.capacity}</p><p className="mt-4 leading-7">{item.notes}</p></article>)}</div>
            <h3 id="comparison-heading" className="mt-14 text-2xl text-(--brand-blue)">{copy.comparisonTitle}</h3><div role="region" aria-labelledby="comparison-heading" tabIndex={0} className="mt-5 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-blue)"><table className="w-full min-w-[42rem] border-collapse text-left"><caption className="sr-only">{copy.comparisonCaption}</caption><thead><tr className="border-b border-(--brand-blue)/25 text-sm text-(--brand-blue)">{copy.tableHeaders.map(header => <th key={header} className="p-3">{header}</th>)}</tr></thead><tbody>{copy.units.map(item => <tr key={item.unit} className="border-b border-(--brand-blue)/15 align-top"><th scope="row" className="p-3">{item.unit}</th><td className="p-3">{item.kind}</td><td className="whitespace-nowrap p-3">{item.capacity}</td><td className="p-3">{item.notes}</td></tr>)}</tbody></table></div>
            <DosingSelector copy={copy.selector} units={copy.units} unitLabel={copy.unitLabel} />
            <a className="brand-button mt-8" href="/downloads/wp/dosing/dosing-flyer.pdf" download><ActionLabel name="factsheet">{copy.factsheet}</ActionLabel> <Download aria-hidden="true" size={16} /></a>
            <h3 className="mt-14 text-2xl text-(--brand-blue)">{copy.highlightsTitle}</h3><ul data-preview-list="highlights" className="mt-6 grid gap-4 md:grid-cols-2">{copy.highlights.map(item => <li key={item} className="border-t border-(--brand-blue)/15 pt-3">{item}</li>)}</ul>
        </div></section>
        <section id="protocols" className="scroll-mt-52 bg-(--brand-paper-mist) py-20"><div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}><h2 className={title}>{copy.sections.protocols}</h2><div className="max-w-[48rem]"><p className={`${text} `}>{copy.protocolsBody}</p></div></div></section>
        <section id="on-site-support" className="scroll-mt-52 py-20"><div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}><h2 className={title}>{copy.sections.onSite}</h2><div className="max-w-[48rem]"><p className={`${text} `}>{copy.onSiteBody}</p><div className="mt-8 flex flex-wrap gap-3"><Link className="brand-button" href="/concepts/fish#field-support"><ActionLabel name="fish">{copy.fishButton}</ActionLabel> <ArrowRight aria-hidden="true" size={16}/></Link><Link className="brand-button" href="/concepts/shrimp#field-support"><ActionLabel name="shrimp">{copy.shrimpButton}</ActionLabel> <ArrowRight aria-hidden="true" size={16}/></Link></div></div></div></section>
        <section id="hse-product-stewardship" className="scroll-mt-52 bg-(--brand-paper-mist) py-20"><div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}><h2 className={title}>{copy.sections.hse}</h2><div className="max-w-[48rem]"><p className={`${text} `}>{copy.hseBody}</p><h3 id="safety-guides" className="mt-10 scroll-mt-52 text-2xl text-(--brand-blue)">{copy.safetyGuidesTitle}</h3><p className="mt-4 max-w-3xl leading-7">{copy.safetyGuidesIntro}</p><ul data-preview-list="safetyGuides" className="mt-4 max-w-3xl space-y-3 border-t border-(--brand-blue)/15 pt-5 leading-relaxed text-(--brand-dark)/80">{copy.safetyGuides.map(guide => <li key={guide} className="flex gap-3"><span aria-hidden="true" className="text-(--brand-glaucous)">→</span><span>{guide}</span></li>)}</ul><p className="mt-8 max-w-3xl leading-7">{copy.hseCta}</p><HseBlock sector="systems" locale={locale} /></div></div></section>
        <Footer />
    </main>;
}
