import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { ContactSection } from "@/components/core/ContactSection";
import { MapSection } from "@/components/home/MapSection";
import { Fragment } from "react";
import type { ArchitecturePage } from "@/data/architecture-pages";
import { DosingSummary, OfferCard, SustainabilityNote } from "@/components/core/ConceptBlocks";
import type { ReactNode } from "react";
import { conceptUi } from "@/data/concept-ui";
import { defaultLocale, type Locale } from "@/i18n/config";

export function ArchitectureLanding({ page, hseBlock, locale = defaultLocale, showContact = true, previewRows, previewCounts }: { page: ArchitecturePage; hseBlock?: ReactNode; locale?: Locale; showContact?: boolean; previewRows?: Record<string, number>; previewCounts?: Record<string, { offerFields: number[][]; pointIndexes: number[] }> }) {
    return (
        <main className="bg-(--brand-paper) text-(--brand-dark)">
            <Navbar />
            <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-(--brand-blue) px-6 pb-16 pt-36 text-white md:px-12 lg:px-20">
                <Image src={page.image} alt={page.imageAlt} fill priority unoptimized={page.image.startsWith("http") || page.image.startsWith("/api/media/")} sizes="100vw" className="object-cover opacity-65" />
                <div className="absolute inset-0 bg-black/35" />
                <div className="relative mx-auto w-full max-w-[100rem]">
                    {page.eyebrow ? <p className="eyebrow text-white/80">{page.eyebrow}</p> : null}
                    <h1 className="mt-5 max-w-[15ch] font-heading text-[clamp(3rem,7vw,7rem)] font-light leading-[0.98]">{page.title}</h1>
                    <p className="mt-7 max-w-[44rem] text-[clamp(1rem,1.4vw,1.3rem)] font-light leading-relaxed text-white/90">{page.intro}</p>
                </div>
            </header>

            <nav aria-label={conceptUi[locale].onThisPage} className="sticky top-(--navbar-height) z-30 overflow-x-auto border-b border-(--brand-blue)/15 bg-(--brand-paper)/95 px-6 backdrop-blur-sm [mask-image:linear-gradient(90deg,#000_85%,transparent)] md:px-12 md:[mask-image:none] lg:px-20">
                <div className="mx-auto flex w-max max-w-[100rem] gap-6 text-[0.85rem] text-(--brand-blue) lg:mx-0">
                    {page.sections.map((section) => <a key={section.id} href={`#${section.id}`} className="inline-flex min-h-11 items-center whitespace-nowrap py-2 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-(--brand-blue) md:py-3">{section.title}</a>)}
                </div>
            </nav>

            {page.sections.map((section, index) => (
                <Fragment key={section.id}>
                <section id={section.id} className={`scroll-mt-44 border-b border-(--brand-blue)/10 px-6 py-20 md:scroll-mt-52 md:px-12 lg:px-20 ${index % 2 ? "bg-(--brand-paper-mist)" : "bg-(--brand-paper)"}`}>
                    <div className="mx-auto grid max-w-[100rem] gap-8 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
                        <h2 data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.title` : undefined} className="max-w-[16ch] font-heading text-[clamp(2rem,3.2vw,3.5rem)] font-light leading-[1.08] text-(--brand-blue) lg:sticky lg:top-[calc(var(--navbar-height)+5.5rem)] lg:self-start">{section.title}</h2>
                        <div className="max-w-[48rem]">
                            {section.lead ? <p data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.lead` : undefined} className="text-[1.08rem] font-medium leading-[1.8] text-(--brand-blue)">{section.lead}</p> : null}
                            {section.body ? <p data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.body` : undefined} className="text-[1.08rem] font-light leading-[1.8] text-(--brand-dark)/75">{section.body}</p> : null}

                            {section.offers?.length ? <div className="mt-8 grid gap-8">{section.offers.map((offer, offerIndex) => <OfferCard key={offer.title} offer={offer} previewFieldIndexes={previewCounts?.[section.id]?.offerFields[offerIndex]} previewPrefix={previewRows?.[section.id] !== undefined && previewCounts?.[section.id]?.offerFields[offerIndex] ? `sections.${previewRows[section.id]}.offers.${offerIndex}` : undefined} />)}</div> : null}

                            {section.points?.length ? <ul className="mt-7 space-y-3 border-t border-(--brand-blue)/15 pt-6 text-[0.98rem] leading-relaxed text-(--brand-dark)/75">{section.points.map((point, pointIndex) => <li key={point} className="flex gap-3"><span aria-hidden="true" className="text-(--brand-glaucous)">→</span><span data-preview-field={previewRows?.[section.id] !== undefined && previewCounts?.[section.id]?.pointIndexes[pointIndex] !== undefined ? `sections.${previewRows[section.id]}.points.${previewCounts[section.id].pointIndexes[pointIndex]}.text` : undefined}>{point}</span></li>)}</ul> : null}

                            {section.video ? (
                                <figure className="mt-8">
                                    <video key={section.video.src} data-preview-field={section.id === "bath-treatments" ? "treatmentVideo" : undefined} src={section.video.src} className="w-full rounded-lg" controls preload="metadata" poster={section.video.poster} aria-label={section.video.label} />
                                </figure>
                            ) : null}

                            {section.sustainability ? <SustainabilityNote locale={locale} /> : null}
                            {section.dosingSummary ? <DosingSummary locale={locale} /> : null}
                            {section.hse ? hseBlock : null}

                            {section.image ? <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg"><Image src={section.image.src} alt={section.image.alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" /></div> : null}

                            {section.gallery?.length ? <div className="mt-8 grid grid-cols-2 gap-3">{section.gallery.map(photo => <div key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-lg"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1023px) 50vw, 25vw" className="object-cover" /></div>)}</div> : null}

                            {section.link && !section.dosingSummary ? <Link data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.linkLabel` : undefined} href={section.link.href} className="brand-button mt-8">{section.link.label}<ArrowRight aria-hidden="true" size={16} /></Link> : null}
                        </div>
                    </div>
                </section>
                {section.map ? <MapSection id={`${section.id}-map`} titleMode="global-presence" /> : null}
                </Fragment>
            ))}

            {showContact ? <ContactSection /> : null}
            <Footer />
        </main>
    );
}
