"use client";

import { ActionLabel } from "@/components/core/ActionLabels";
import Link from "next/link";
import { useConsent } from "@/components/core/CookieConsent";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";

const linkedInUrl = "https://www.linkedin.com/company/aqua-pharma/";
const utilityLinkClass = "inline-flex min-h-11 items-center text-[0.82rem] font-medium leading-5 text-white/78 transition-colors hover:text-(--brand-cyan-light) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Footer() {
    const { content } = useSiteLocale();
    const { openSettings } = useConsent();
    const footer = content.footer;

    return (
        <footer className="border-t border-white/14 bg-(--brand-blue-dark) px-6 py-5 text-white md:px-12 lg:px-20">
            <div className="mx-auto flex max-w-[100rem] flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <span className="shrink-0 text-[0.78rem] font-medium uppercase tracking-[0.08em] text-white/62">{footer.copyright.replace("{year}", String(new Date().getFullYear()))}</span>
                <nav aria-label={footer.navigationLabel} className="flex flex-wrap items-center gap-x-5 gap-y-3 md:justify-end">
                    <Link className={utilityLinkClass} href="/contact">{footer.contact}</Link>
                    <Link className={utilityLinkClass} href="/contact#local-experts">{footer.findLocalExpert}</Link>
                    <a className={utilityLinkClass} href={linkedInUrl} rel="noopener noreferrer" target="_blank">{footer.linkedin}</a>
                    <Link className={utilityLinkClass} href="/privacy">{footer.privacyPolicy}</Link>
                    <Link className={utilityLinkClass} href="/legal-notice">{footer.legalNotice}</Link>
                    <button className={utilityLinkClass} onClick={openSettings} type="button"><ActionLabel name="cookieSettings">{footer.cookieSettings}</ActionLabel></button>
                </nav>
            </div>
        </footer>
    );
}
