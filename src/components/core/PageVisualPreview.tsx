"use client";

import { useLivePreview } from "@payloadcms/live-preview-react";
import { useEffect, useRef, type ReactNode } from "react";

const initialData: Record<string, unknown> = {};
const previewData = async ({ data }: { data: { data?: Record<string, unknown> } }) => {
    const value = { ...data.data };
    await Promise.all(["heroImage", "teamImage"].map(async name => {
        if (typeof value[name] !== "number" && typeof value[name] !== "string") return;
        const response = await fetch(`/api/media/${encodeURIComponent(String(value[name]))}`, { credentials: "same-origin" });
        if (response.ok) value[name] = await response.json();
    }));
    return Response.json(value);
};

const fields: Record<"about" | "systems" | "contact", Record<string, string>> = {
    about: {
        "#about-hero p:first-child": "heroKicker", "#about-hero h1": "heroTitle", "#about-hero .type-body": "heroDescription",
        "#who-we-are .space-y-7 > p:first-child": "whoWeAre", "#our-mission .space-y-6 > p:nth-child(1)": "valuesIntro",
        "#our-mission .space-y-6 > p:nth-child(2)": "valuesBody", "#our-mission .space-y-6 > p:nth-child(3)": "valuesAmbition",
        "#our-mission .space-y-6 > p:nth-child(4)": "valuesHumanRights", "#our-mission aside h3": "certificationsTitle",
        "#our-mission aside p": "certificationsBody", "#team h2": "teamTitle", "#team p:has(+ h2)": "teamKicker",
    },
    systems: {
        "main > header h1": "title", "main > header h1 + p": "intro", "#protocols .max-w-\\[48rem\\] > p": "protocolsBody",
        "#on-site-support .max-w-\\[48rem\\] > p": "onSiteBody", "#hse-product-stewardship .max-w-\\[48rem\\] > p:first-child": "hseBody",
        "#safety-guides + p": "safetyGuidesIntro", "#hse-product-stewardship .max-w-\\[48rem\\] > p.mt-8": "hseCta",
    },
    contact: {
        "#contact h2": "title", "#contact .type-body": "description", "#local-experts h2": "localExpertsTitle",
        "#local-experts h2 + p": "localExpertsIntro", "#local-experts h3": "hseTitle", "#local-experts h3 + a": "hseCta",
    },
};

function valueAt(data: Record<string, unknown>, path: string): unknown {
    return path.split(".").reduce<unknown>((current, key) => current && typeof current === "object" ? (current as Record<string, unknown>)[key] : undefined, data);
}

export function PageVisualPreview({ kind, children }: { kind: "about" | "systems" | "contact" | "secondary" | "news-copy"; children: ReactNode }) {
    const { data } = useLivePreview({ initialData, serverURL: typeof window === "undefined" ? "" : window.location.origin, depth: 0, requestHandler: previewData });
    const root = useRef<HTMLDivElement>(null);
    const originals = useRef(new WeakMap<HTMLElement, string>());
    const originalImages = useRef(new WeakMap<HTMLImageElement, { src: string; srcset: string | null; alt: string }>());

    useEffect(() => {
        if (!root.current) return;
        const mappings: Record<string,string> = kind === "secondary" ? { h1: "heading" } : kind === "news-copy" ? { "#events-news h2":"title","#events-news h2 + p":"intro","#events-news > div > p":"empty" } : { ...fields[kind] };
        if (kind === "systems") {
            const units = Array.isArray(data.units) ? data.units as Record<string, unknown>[] : [];
            for (let index = 0; index < 3; index++) {
                const rowIndex = units.findIndex(unit => unit.unit === ["S", "N", "W"][index]);
                if (rowIndex < 0) continue;
                for (const [offset, name] of [[1, "kind"], [2, "capacity"], [3, "notes"]] as const) {
                    mappings[`#dosing-systems article:nth-child(${index + 1}) p:nth-of-type(${offset})`] = `units.${rowIndex}.${name}`;
                    mappings[`#dosing-systems tbody tr:nth-child(${index + 1}) td:nth-of-type(${offset})`] = `units.${rowIndex}.${name}`;
                }
            }
            for (const name of ["highlights", "safetyGuides"] as const) {
                const rows = Array.isArray(data[name]) ? data[name] : [];
                rows.forEach((_, index) => { mappings[`[data-preview-list=${name}] li:nth-child(${index + 1})${name === "safetyGuides" ? " span:last-child" : ""}`] = `${name}.${index}.text`; });
            }
        }
        const marked: HTMLElement[] = [];
        const imageMappings = kind === "about" ? { "#about-hero > div.absolute": "heroImage", "#team div.relative:has(img)": "teamImage" } : kind === "systems" ? { "main > header > div.absolute": "heroImage" } : {};
        for (const [selector, path] of Object.entries(imageMappings)) {
            root.current.querySelectorAll<HTMLElement>(selector).forEach(element => {
                const image = element.querySelector("img") ?? element.closest("header")?.querySelector("img");
                if (!image) return;
                if (!originalImages.current.has(image)) originalImages.current.set(image, { src: image.getAttribute("src") ?? "", srcset: image.getAttribute("srcset"), alt: image.alt });
                const original = originalImages.current.get(image)!;
                const value = valueAt(data, path);
                const media = typeof value === "object" && value ? value as { url?: unknown; alt?: unknown } : null;
                if (typeof media?.url === "string" && media.url) {
                    image.src = media.url;
                    image.removeAttribute("srcset");
                    image.alt = typeof media.alt === "string" && media.alt ? media.alt : original.alt;
                } else if (value == null) {
                    image.setAttribute("src", original.src);
                    if (original.srcset) image.setAttribute("srcset", original.srcset);
                    else image.removeAttribute("srcset");
                    image.alt = original.alt;
                }
                element.dataset.visualField = path;
                element.setAttribute("role", "button");
                element.setAttribute("aria-label", path === "teamImage" ? "Edit team image" : "Edit header image");
                element.tabIndex = 0;
                marked.push(element);
            });
        }
        for (const [selector, path] of Object.entries(mappings)) {
            root.current.querySelectorAll<HTMLElement>(selector).forEach(element => {
                if (!originals.current.has(element)) originals.current.set(element, element.textContent ?? "");
                const value = valueAt(data, path);
                if (typeof value === "string" && value.trim()) element.textContent = value;
                else if (value === "") element.textContent = originals.current.get(element) ?? "";
                element.dataset.visualField = path;
                element.setAttribute("role", "button");
                element.setAttribute("aria-label", `Edit ${path}`);
                element.tabIndex = 0;
                marked.push(element);
            });
        }
        const select = (event: MouseEvent) => {
            const element = (event.target as HTMLElement).closest<HTMLElement>("[data-visual-field]");
            if (!element) return;
            event.preventDefault();
            event.stopPropagation();
            window.parent.postMessage({ type: "aqua-visual-select", field: element.dataset.visualField }, window.location.origin);
        };
        const keyboard = (event: KeyboardEvent) => {
            if ((event.key === "Enter" || event.key === " ") && (event.target as HTMLElement).hasAttribute("data-visual-field")) {
                event.preventDefault();
                (event.target as HTMLElement).click();
            }
        };
        document.addEventListener("click", select, true);
        document.addEventListener("keydown", keyboard);
        return () => {
            document.removeEventListener("click", select, true);
            document.removeEventListener("keydown", keyboard);
            marked.forEach(element => { delete element.dataset.visualField; element.removeAttribute("role"); element.removeAttribute("tabindex"); element.removeAttribute("aria-label"); });
        };
    }, [data, kind]);

    return <div ref={root}><style>{`[aria-labelledby="cookie-banner-title"] { display: none; } [data-visual-field] { cursor: pointer; outline: 2px solid transparent; outline-offset: 4px; } [data-visual-field]:hover, [data-visual-field]:focus-visible { outline-color: #00859b; background-color: rgba(109,198,224,.12); }`}</style>{children}</div>;
}
