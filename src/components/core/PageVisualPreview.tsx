"use client";

import { useLivePreview } from "@payloadcms/live-preview-react";
import { useEffect, useRef, type ReactNode } from "react";

const initialData: Record<string, unknown> = {};
const previewData = async ({ data }: { data: { data?: Record<string, unknown> } }) => Response.json(data.data ?? {});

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

export function PageVisualPreview({ kind, children }: { kind: "about" | "systems" | "contact"; children: ReactNode }) {
    const { data } = useLivePreview({ initialData, serverURL: typeof window === "undefined" ? "" : window.location.origin, depth: 0, requestHandler: previewData });
    const root = useRef<HTMLDivElement>(null);
    const originals = useRef(new WeakMap<HTMLElement, string>());

    useEffect(() => {
        if (!root.current) return;
        const mappings = { ...fields[kind] };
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
