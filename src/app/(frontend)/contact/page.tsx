import type { Metadata } from "next";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { ContactSection } from "@/components/core/ContactSection";
import { MapSection } from "@/components/home/MapSection";
import { contactPageCopy } from "@/data/contact-page";
import { getRequestLocale } from "@/i18n/request";
import { getSiteContent } from "@/i18n/site-content";
import { getPageGlobal, pickText } from "@/lib/page-content";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${getSiteContent(locale).contact.title} | Aqua Pharma` };
}

export default async function ContactPage() {
    const locale = await getRequestLocale();
    const site = getSiteContent(locale);
    const source = contactPageCopy[locale];
    const doc = await getPageGlobal("contact-page", locale);
    const copy = {
        title: pickText(doc.title, site.contact.title),
        description: pickText(doc.description, site.contact.description),
        localExpertsTitle: pickText(doc.localExpertsTitle, source.localExpertsTitle),
        localExpertsIntro: pickText(doc.localExpertsIntro, source.localExpertsIntro),
        hseTitle: pickText(doc.hseTitle, source.hseTitle),
        hseCta: pickText(doc.hseCta, source.hseCta),
    };
    return (
        <main className="min-h-screen bg-(--brand-paper) pt-28">
            <Navbar />
            <h1 className="sr-only">{copy.title}</h1>
            <ContactSection title={copy.title} description={copy.description} />
            <section id="local-experts" className="scroll-mt-32 px-6 py-20 md:px-12 lg:px-20">
                <div className="mx-auto max-w-[100rem]">
                    <h2 className="font-heading text-4xl text-(--brand-blue)">{copy.localExpertsTitle}</h2>
                    <p className="mt-5">{copy.localExpertsIntro}</p>
                    <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                        {source.markets.map((market) => <a key={market} className="border-t border-(--brand-blue)/20 py-5 text-(--brand-blue) hover:underline" href={`mailto:contact@aqua-pharma.com?subject=${encodeURIComponent(`${source.salesSubject}: ${market}`)}`}>{market} →</a>)}
                    </div>
                    <h3 className="mt-12 text-2xl text-(--brand-blue)">{copy.hseTitle}</h3>
                    <a className="brand-button mt-5" href="mailto:fernando.suardi@aqua-pharma.com?subject=HSE%20enquiry">{copy.hseCta} →</a>
                </div>
            </section>
            <MapSection id="contact-map" titleMode="global-presence" />
            <Footer />
        </main>
    );
}
