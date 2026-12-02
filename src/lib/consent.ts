// Cookie consent state shared by the banner, the settings dialog and any future
// optional scripts (analytics, marketing). Stored in a first-party cookie.

export const consentCookieName = "aqua-pharma-consent";
export const consentVersion = 1;
export const consentChangeEvent = "aqua-pharma:consent-change";
const maxAgeSeconds = 60 * 60 * 24 * 180; // ask again after six months

export type ConsentCategory = "analytics" | "marketing";

export type ConsentState = {
    version: number;
    necessary: true;
    analytics: boolean;
    marketing: boolean;
    updatedAt: string;
};

export function createConsent(choices: Record<ConsentCategory, boolean>): ConsentState {
    return { version: consentVersion, necessary: true, ...choices, updatedAt: new Date().toISOString() };
}

export function readConsent(): ConsentState | null {
    if (typeof document === "undefined") return null;
    const raw = document.cookie.split("; ").find((part) => part.startsWith(`${consentCookieName}=`));
    if (!raw) return null;
    try {
        const parsed = JSON.parse(decodeURIComponent(raw.slice(consentCookieName.length + 1))) as Partial<ConsentState>;
        if (parsed.version !== consentVersion) return null;
        return { version: consentVersion, necessary: true, analytics: Boolean(parsed.analytics), marketing: Boolean(parsed.marketing), updatedAt: String(parsed.updatedAt ?? "") };
    } catch {
        return null;
    }
}

export function writeConsent(consent: ConsentState): void {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${consentCookieName}=${encodeURIComponent(JSON.stringify(consent))}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
    window.dispatchEvent(new CustomEvent<ConsentState>(consentChangeEvent, { detail: consent }));
}

/** For scripts outside React: true only when the visitor allowed the category. */
export function hasConsent(category: ConsentCategory): boolean {
    return readConsent()?.[category] ?? false;
}
