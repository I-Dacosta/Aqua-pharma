import { pageLocale, pageHeading, type PageLanguage } from "@/lib/secondary-page";
import type { Metadata } from "next";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { CookieSettingsPanel } from "@/components/core/CookieConsent";
import { getRequestLocale } from "@/i18n/request";
import { getSiteContent } from "@/i18n/site-content";

export async function generateMetadata(): Promise<Metadata> {
    const locale = await getRequestLocale();
    return { title: `${getSiteContent(locale).footer.cookieSettings} | Aqua Pharma` };
}

export default async function CookiesPage(props: PageLanguage) {
    const locale = await pageLocale(props);
    const footer = getSiteContent(locale).footer;
    const heading = await pageHeading("/cookies", locale, footer.cookieSettings);
    return (
        <main className="bg-(--brand-paper)">
            <Navbar />
            <section className="bg-(--brand-blue-dark) px-6 pb-24 pt-40 md:px-12 lg:px-20">
                <div className="mx-auto max-w-[100rem]">
                    <h1 className="font-heading text-5xl font-light text-white">{heading}</h1>
                    <div className="mt-8 max-w-[40rem]"><CookieSettingsPanel /></div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
