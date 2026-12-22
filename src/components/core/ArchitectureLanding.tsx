import { HeaderSlides } from "./HeaderSlides";
import { BathSteps } from "./BathSteps";
import { FacilityPhotos, TrialPhotos } from "./ResearchPhotos";
import { PhotoGallery } from "./PhotoGallery";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { ContactSection } from "@/components/core/ContactSection";
import { MapSection } from "@/components/home/MapSection";
import { Fragment } from "react";
import type { ArchitecturePage, ArchitectureSection } from "@/data/architecture-pages";
import { DosingSummary, OfferCard, SustainabilityNote } from "@/components/core/ConceptBlocks";
import type { ReactNode } from "react";
import { conceptUi } from "@/data/concept-ui";
import { defaultLocale, type Locale } from "@/i18n/config";

export function ArchitectureLanding({ page, hseBlock, locale = defaultLocale, showContact = true, previewRows, previewCounts }: { page: ArchitecturePage; hseBlock?: ReactNode; locale?: Locale; showContact?: boolean; previewRows?: Record<string, number>; previewCounts?: Record<string, { offerFields: number[][]; pointIndexes: number[] }> }) {
    // Keep the separate Payload row and field paths, but nest its content under Bath Treatments.
    const schematic = page.sections.find(section => section.id === "dosing-schematic");
    const sections = page.sections.filter(section => section !== schematic);
    const research = sections.find(section => section.id === "rd-markets-contacts");
    const kind = research ? "shrimp" : schematic ? "fish" : "rd";
    const title = kind === "fish" ? page.title.replace(/^([^–—-]+?)\s+[–—-]\s+/, (_, label: string) => label.toUpperCase() + "\n") : page.title;
    const pointField = (id: string) => (index: number) => {
        const row = previewRows?.[id];
        const point = previewCounts?.[id]?.pointIndexes[index];
        return row !== undefined && point !== undefined ? `sections.${row}.points.${point}.text` : undefined;
    };
    const renderDetails = (section: ArchitectureSection) => (
        <>
            {section.lead ? <p data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.lead` : undefined} className="text-[1.08rem] font-medium leading-[1.8] text-(--brand-blue)">{section.lead}</p> : null}
            {section.body ? <p data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.body` : undefined} className="text-[1.08rem] font-light leading-[1.8] text-(--brand-dark)/75">{section.body}</p> : null}

            {section.offers?.length ? <div className="mt-8 grid gap-8">{section.offers.map((offer, offerIndex) => <OfferCard key={offer.title} offer={offer} previewFieldIndexes={previewCounts?.[section.id]?.offerFields[offerIndex]} previewPrefix={previewRows?.[section.id] !== undefined && previewCounts?.[section.id]?.offerFields[offerIndex] ? `sections.${previewRows[section.id]}.offers.${offerIndex}` : undefined} />)}</div> : null}

            {section.id === "bath-treatments" ? (
                <BathSteps preview={Boolean(previewRows)} locale={locale} points={section.points ?? []} videos={page.stepVideos} field={pointField(section.id)} />
            ) : section.id === "seatru-research-facilities" ? (
                <FacilityPhotos points={section.points ?? []} field={pointField(section.id)} />
            ) : section.points?.length ? (
                <ul className="mt-7 space-y-3 border-t border-(--brand-blue)/15 pt-6 text-[0.98rem] leading-relaxed text-(--brand-dark)/75">
                    {section.points.map((point, i) => <li key={i} className="flex gap-3">
                        <span aria-hidden="true" className="text-(--brand-glaucous)">→</span>
                        <span data-preview-field={pointField(section.id)(i)}>{point}</span>
                    </li>)}
                </ul>
            ) : null}
        </>
    );

    return (
        <main className="bg-(--brand-paper) text-(--brand-dark)">
            <Navbar />
            <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-(--brand-blue) px-6 pb-16 pt-36 text-white md:px-12 lg:px-20">
                <HeaderSlides kind={kind} image={page.image} extra={page.extra} locale={locale} preview={Boolean(previewRows)} />
                <div className="relative mx-auto w-full max-w-[100rem]">
                    {page.eyebrow ? <p className="eyebrow text-white/80">{page.eyebrow}</p> : null}
                    <h1 className="mt-5 max-w-[18ch] whitespace-pre-line font-heading text-[clamp(3rem,7vw,7rem)] font-light leading-[0.98]">{title}</h1>
                    <p className="mt-7 max-w-[44rem] text-[clamp(1rem,1.4vw,1.3rem)] font-light leading-relaxed text-white/90">{page.intro}</p>
                {research?.link && (
                    <Link href="/rd" className="brand-button brand-button--on-dark mt-6"
                        data-preview-field={previewRows?.[research.id] !== undefined ? `sections.${previewRows[research.id]}.linkLabel` : undefined}>
                        {research.link.label} <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                )}
                </div>
            </header>

            <nav aria-label={conceptUi[locale].onThisPage} className="sticky top-(--navbar-height) z-30 overflow-x-auto border-b border-(--brand-blue)/15 bg-(--brand-paper)/95 px-6 backdrop-blur-sm [mask-image:linear-gradient(90deg,#000_85%,transparent)] md:px-12 md:[mask-image:none] lg:px-20">
                <div className="mx-auto flex w-max max-w-[100rem] gap-6 text-[0.85rem] text-(--brand-blue) lg:mx-0">
                    {sections.map((section) => <a key={section.id} href={`#${section.id}`} className="inline-flex min-h-11 items-center whitespace-nowrap py-2 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-(--brand-blue) md:py-3">{section.title}</a>)}
                </div>
            </nav>

            {sections.map((section, index) => {
                const wide = ["bath-treatments", "seatru-research-facilities", "trial-research-pictures"].includes(section.id);
                return (
                <Fragment key={section.id}>
                <section id={section.id} className={`scroll-mt-44 border-b border-(--brand-blue)/10 px-6 py-20 md:scroll-mt-52 md:px-12 lg:px-20 ${section.id === "what-we-deliver" ? "bg-(--brand-blue-soft)" : index % 2 && section.id !== "bath-treatments" ? "bg-(--brand-paper-mist)" : "bg-(--brand-paper)"}`}>
                    <div className={`mx-auto grid max-w-[100rem] gap-8 ${wide ? "grid-cols-1" : "lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20"}`}>
                        <h2 data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.title` : undefined} className={`font-heading text-[clamp(2rem,3.2vw,3.5rem)] font-light leading-[1.08] text-(--brand-blue) ${wide ? "" : "max-w-[16ch] lg:sticky lg:top-[calc(var(--navbar-height)+5.5rem)] lg:self-start"}`}>{section.title}</h2>
                        <div className={wide ? "min-w-0" : "min-w-0 max-w-[48rem]"}>
                            {renderDetails(section)}

                            {section.id === "field-support" && <PhotoGallery label={section.title} photos={research ? [92, 107, 72, 48] : [105, 104, 103, 101]} />}
                            {section.id === "rd-delivers" && <PhotoGallery label={section.title} photos={[99, 53]} />}
                            {section.id === "trial-research-pictures" && <TrialPhotos locale={locale} />}

                            {section.sustainability ? <SustainabilityNote locale={locale} /> : null}
                            {section.id === "bath-treatments" && schematic && (
                                <div className="mt-10 border-t border-(--brand-blue)/15 pt-8">
                                    <h3 className="mb-4 font-heading text-2xl text-(--brand-blue)"
                                        data-preview-field={previewRows?.[schematic.id] !== undefined ? `sections.${previewRows[schematic.id]}.title` : undefined}>
                                        {schematic.title}
                                    </h3>
                                    {renderDetails(schematic)}
                                </div>
                            )}
                            {section.dosingSummary ? <DosingSummary locale={locale} /> : null}
                            {section.hse ? hseBlock : null}

                            {section.image ? <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg"><Image src={section.image.src} alt={section.image.alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" /></div> : null}

                            {section.id === "rd-markets-contacts" && (
                                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                                    {([["Ecuador", 37], ["Indonesia", 98], ["Australia", 84]] as const).map(([country, id]) => (
                                        <figure key={id}>
                                            <Image src={`/images/editorial/${id}.webp`} alt="" width={450} height={375} className="aspect-[6/5] w-full rounded-lg object-cover" />
                                            <figcaption className="mt-2 font-medium text-(--brand-blue)">{country}</figcaption>
                                        </figure>
                                    ))}
                                </div>
                            )}

                            {section.link && !section.dosingSummary ? <Link data-preview-field={previewRows?.[section.id] !== undefined ? `sections.${previewRows[section.id]}.linkLabel` : undefined} href={section.link.href} className="brand-button mt-8">{section.link.label}<ArrowRight aria-hidden="true" size={16} /></Link> : null}
                        </div>
                    </div>
                </section>
                {section.map ? <MapSection id={`${section.id}-map`} titleMode="global-presence" showEnquiry /> : null}
                </Fragment>
            );})}

            {showContact ? <ContactSection /> : null}
            <Footer />
        </main>
    );
}
