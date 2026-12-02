"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";
import type { Locale } from "@/i18n/config";
import { consentChangeEvent, consentCookieName, createConsent, readConsent, writeConsent, type ConsentCategory, type ConsentState } from "@/lib/consent";

type ConsentCopy = {
    bannerTitle: string;
    bannerBody: string;
    acceptAll: string;
    necessaryOnly: string;
    customise: string;
    settingsTitle: string;
    settingsIntro: string;
    save: string;
    close: string;
    alwaysOn: string;
    privacyLink: string;
    categories: Record<"necessary" | ConsentCategory, { title: string; body: string }>;
};

const copy: Record<Locale, ConsentCopy> = {
    en: {
        bannerTitle: "Cookies on this site",
        bannerBody: "We use necessary cookies to remember your language and keep the site working. With your permission we may also use analytics and marketing cookies. You can change your choice at any time under Cookie Settings.",
        acceptAll: "Accept all",
        necessaryOnly: "Necessary only",
        customise: "Customise",
        settingsTitle: "Cookie Settings",
        settingsIntro: "Choose which cookies we may use. Necessary cookies are always on because the site cannot work without them.",
        save: "Save choices",
        close: "Close cookie settings",
        alwaysOn: "Always on",
        privacyLink: "Privacy Policy",
        categories: {
            necessary: { title: "Necessary", body: "Language preference, this cookie choice and core site functions." },
            analytics: { title: "Analytics", body: "Anonymous statistics that help us understand how the site is used. Not in use today." },
            marketing: { title: "Marketing", body: "Cookies from third parties such as social media, used to measure campaigns. Not in use today." },
        },
    },
    es: {
        bannerTitle: "Cookies en este sitio",
        bannerBody: "Usamos cookies necesarias para recordar su idioma y mantener el sitio en funcionamiento. Con su permiso también podemos usar cookies analíticas y de marketing. Puede cambiar su elección en cualquier momento en Configuración de cookies.",
        acceptAll: "Aceptar todas",
        necessaryOnly: "Solo necesarias",
        customise: "Personalizar",
        settingsTitle: "Configuración de cookies",
        settingsIntro: "Elija qué cookies podemos usar. Las cookies necesarias están siempre activas porque el sitio no funciona sin ellas.",
        save: "Guardar selección",
        close: "Cerrar configuración de cookies",
        alwaysOn: "Siempre activas",
        privacyLink: "Política de privacidad",
        categories: {
            necessary: { title: "Necesarias", body: "Preferencia de idioma, esta elección de cookies y funciones básicas del sitio." },
            analytics: { title: "Analíticas", body: "Estadísticas anónimas que nos ayudan a entender cómo se usa el sitio. No se usan actualmente." },
            marketing: { title: "Marketing", body: "Cookies de terceros, como redes sociales, para medir campañas. No se usan actualmente." },
        },
    },
    no: {
        bannerTitle: "Informasjonskapsler på dette nettstedet",
        bannerBody: "Vi bruker nødvendige informasjonskapsler for å huske språket ditt og holde nettstedet i gang. Med ditt samtykke kan vi også bruke analyse- og markedsføringskapsler. Du kan endre valget når som helst under Cookie-innstillinger.",
        acceptAll: "Godta alle",
        necessaryOnly: "Kun nødvendige",
        customise: "Tilpass",
        settingsTitle: "Cookie-innstillinger",
        settingsIntro: "Velg hvilke informasjonskapsler vi kan bruke. Nødvendige kapsler er alltid på fordi nettstedet ikke fungerer uten dem.",
        save: "Lagre valg",
        close: "Lukk cookie-innstillinger",
        alwaysOn: "Alltid på",
        privacyLink: "Personvernerklæring",
        categories: {
            necessary: { title: "Nødvendige", body: "Språkvalg, dette samtykkevalget og grunnleggende funksjoner." },
            analytics: { title: "Analyse", body: "Anonym statistikk som hjelper oss å forstå hvordan nettstedet brukes. Ikke i bruk i dag." },
            marketing: { title: "Markedsføring", body: "Kapsler fra tredjeparter, for eksempel sosiale medier, for å måle kampanjer. Ikke i bruk i dag." },
        },
    },
};

const serverSnapshot = "__server__";

function subscribe(onChange: () => void) {
    window.addEventListener(consentChangeEvent, onChange);
    return () => window.removeEventListener(consentChangeEvent, onChange);
}

function cookieSnapshot() {
    return document.cookie.split("; ").find((part) => part.startsWith(`${consentCookieName}=`)) ?? "";
}

/** Stored consent, or "unknown" while rendering on the server / before hydration. */
function useStoredConsent(): ConsentState | null | "unknown" {
    const raw = useSyncExternalStore(subscribe, cookieSnapshot, () => serverSnapshot);
    if (raw === serverSnapshot) return "unknown";
    return raw ? readConsent() : null;
}

type ConsentContextValue = {
    consent: ConsentState | null;
    openSettings: () => void;
};

const ConsentContext = createContext<ConsentContextValue>({ consent: null, openSettings: () => undefined });

export function useConsent() {
    return useContext(ConsentContext);
}

const buttonOutline = "inline-flex items-center justify-center border border-white/50 px-5 py-2.5 text-[0.9rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Toggle({ checked, disabled, label, onChange }: { checked: boolean; disabled?: boolean; label: string; onChange?: (value: boolean) => void }) {
    return (
        <button
            aria-checked={checked}
            aria-label={label}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${checked ? "bg-(--brand-cyan)" : "bg-white/25"} ${disabled ? "cursor-not-allowed opacity-70" : ""}`}
            disabled={disabled}
            onClick={() => onChange?.(!checked)}
            role="switch"
            type="button"
        >
            <span className={`inline-block size-5 rounded-full bg-white transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} />
        </button>
    );
}

export function CookieSettingsPanel({ onSaved, onClose }: { onSaved?: () => void; onClose?: () => void }) {
    const { locale } = useSiteLocale();
    const text = copy[locale];
    const stored = useStoredConsent();
    const [draft, setDraft] = useState<Record<ConsentCategory, boolean> | null>(null);
    const saved = stored && stored !== "unknown" ? stored : null;
    const choices = draft ?? { analytics: saved?.analytics ?? false, marketing: saved?.marketing ?? false };

    const save = (next: Record<ConsentCategory, boolean>) => {
        writeConsent(createConsent(next));
        setDraft(null);
        onSaved?.();
    };

    return (
        <div className="text-white">
            <p className="max-w-[34rem] text-[1rem] font-light leading-7 text-white/80">{text.settingsIntro}</p>
            <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
                <li className="flex items-start justify-between gap-6 py-4">
                    <div><p className="font-medium">{text.categories.necessary.title}</p><p className="mt-1 text-sm leading-6 text-white/70">{text.categories.necessary.body}</p></div>
                    <div className="flex flex-col items-end gap-1"><Toggle checked disabled label={text.categories.necessary.title} /><span className="text-xs text-white/60">{text.alwaysOn}</span></div>
                </li>
                {(["analytics", "marketing"] as const).map((category) => (
                    <li key={category} className="flex items-start justify-between gap-6 py-4">
                        <div><p className="font-medium">{text.categories[category].title}</p><p className="mt-1 text-sm leading-6 text-white/70">{text.categories[category].body}</p></div>
                        <Toggle checked={choices[category]} label={text.categories[category].title} onChange={(value) => setDraft({ ...choices, [category]: value })} />
                    </li>
                ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
                <button className="brand-button" onClick={() => save(choices)} type="button">{text.save}</button>
                <button className={buttonOutline} onClick={() => save({ analytics: true, marketing: true })} type="button">{text.acceptAll}</button>
                <button className={buttonOutline} onClick={() => save({ analytics: false, marketing: false })} type="button">{text.necessaryOnly}</button>
                {onClose ? <button className={buttonOutline} onClick={onClose} type="button">{text.close}</button> : null}
            </div>
            <Link className="mt-5 inline-block text-sm text-white/70 underline underline-offset-4 hover:text-white" href="/privacy">{text.privacyLink}</Link>
        </div>
    );
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
    const { locale } = useSiteLocale();
    const text = copy[locale];
    const stored = useStoredConsent();
    const ready = stored !== "unknown";
    const consent = ready ? stored : null;
    const [settingsOpen, setSettingsOpen] = useState(false);

    const openSettings = useCallback(() => setSettingsOpen(true), []);
    const choose = (choices: Record<ConsentCategory, boolean>) => writeConsent(createConsent(choices));

    useEffect(() => {
        if (!settingsOpen) return;
        const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setSettingsOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [settingsOpen]);

    return (
        <ConsentContext.Provider value={{ consent, openSettings }}>
            {children}

            {ready && !consent && !settingsOpen ? (
                <section aria-labelledby="cookie-banner-title" aria-live="polite" className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-[56rem] border border-white/20 bg-(--brand-blue-dark) p-6 text-white shadow-2xl md:p-7" role="region">
                    <h2 id="cookie-banner-title" className="font-heading text-[1.5rem] font-light leading-tight">{text.bannerTitle}</h2>
                    <p className="mt-3 max-w-[44rem] text-[0.95rem] font-light leading-7 text-white/80">{text.bannerBody}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <button className={buttonOutline} onClick={() => choose({ analytics: false, marketing: false })} type="button">{text.necessaryOnly}</button>
                        <button className={buttonOutline} onClick={() => choose({ analytics: true, marketing: true })} type="button">{text.acceptAll}</button>
                        <button className={buttonOutline} onClick={openSettings} type="button">{text.customise}</button>
                    </div>
                </section>
            ) : null}

            {settingsOpen ? (
                <div className="fixed inset-0 z-[80] flex items-center justify-center bg-(--brand-blue-dark)/72 p-6" onClick={() => setSettingsOpen(false)}>
                    <section aria-labelledby="cookie-settings-title" aria-modal="true" className="relative max-h-[90vh] w-full max-w-[36rem] overflow-y-auto border border-white/20 bg-(--brand-blue-dark) p-7 shadow-2xl md:p-9" role="dialog" onClick={(event) => event.stopPropagation()}>
                        <button aria-label={text.close} className="absolute right-4 top-4 inline-flex size-10 items-center justify-center text-white/80 transition-colors hover:text-(--brand-cyan-light) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" onClick={() => setSettingsOpen(false)} type="button">
                            <X aria-hidden="true" size={20} strokeWidth={1.8} />
                        </button>
                        <h2 id="cookie-settings-title" className="mb-5 pr-12 font-heading text-[2rem] font-light leading-none text-white">{text.settingsTitle}</h2>
                        <CookieSettingsPanel onSaved={() => setSettingsOpen(false)} />
                    </section>
                </div>
            ) : null}
        </ConsentContext.Provider>
    );
}
