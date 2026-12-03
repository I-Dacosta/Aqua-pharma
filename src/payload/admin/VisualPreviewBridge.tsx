"use client";

import { useEffect, useState } from "react";
import { useDocumentInfo, useForm, useLivePreviewContext } from "@payloadcms/ui";
import { Eye } from "lucide-react";

const heroFields = ["heroMission", "heroIntroduction"];
const quickNavFields = ["quickNavTitle", "quickNavIntro", "quickNavFishTitle", "quickNavFishCta", "quickNavShrimpTitle", "quickNavShrimpCta", "quickNavSystemsTitle", "quickNavSystemsCta"];
const marketFields = ["marketTitle", "marketEmployeeCount", "marketEmployees", "marketCountries", "marketJointShare", "marketJointVenture", "marketPartners", "marketFish", "marketShrimp", "marketSummary"];
const allowedFields = new Set([...heroFields, ...quickNavFields, ...marketFields, "title", "eyebrow", "excerpt", "intro", "empty", "lead", "fishTitle", "fishDescription", "fishCta", "shrimpTitle", "shrimpDescription", "shrimpCta", "heroKicker", "heroTitle", "heroDescription", "whoWeAre", "valuesIntro", "valuesBody", "valuesAmbition", "valuesHumanRights", "certificationsTitle", "certificationsBody", "teamKicker", "teamTitle", "protocolsBody", "onSiteBody", "hseBody", "safetyGuidesIntro", "hseCta", "description", "localExpertsTitle", "localExpertsIntro", "hseTitle"]);

export function VisualPreviewBridge() {
    const { dispatchFields, setModified } = useForm();
    const { iframeRef, isLivePreviewing, isLivePreviewEnabled, setIsLivePreviewing } = useLivePreviewContext();
    const [section, setSection] = useState<"hero" | "quickNav" | "markets" | "news">("hero");
    const { globalSlug } = useDocumentInfo();
    const isHomepage = globalSlug === "homepage-copy";
    const [newsId, setNewsId] = useState<string | null>(null);

    useEffect(() => {
        const url = new URL(window.location.href);
        if (!isLivePreviewEnabled || url.searchParams.get("visualEdit") !== "1") return;
        setIsLivePreviewing(true);
        url.searchParams.delete("visualEdit");
        window.history.replaceState(window.history.state, "", url);
    }, [isLivePreviewEnabled, setIsLivePreviewing]);

    useEffect(() => {
        if (!isHomepage) return;
        const fields = [...heroFields, ...quickNavFields, ...marketFields].map(name => ({ name, wrapper: document.getElementById(`field-${name}`)?.closest<HTMLElement>(".field-type") })).filter(item => item.wrapper);
        const visible = section === "hero" ? heroFields : section === "quickNav" ? quickNavFields : section === "markets" ? marketFields : [];
        for (const item of fields) item.wrapper!.hidden = isLivePreviewing && !visible.includes(item.name);
        return () => { for (const item of fields) item.wrapper!.hidden = false; };
    }, [isHomepage, isLivePreviewing, section]);

    useEffect(() => {
        const receive = (event: MessageEvent) => {
            if (event.origin !== window.location.origin || event.source !== iframeRef.current?.contentWindow) return;
            const message = event.data;
            if (message?.type === "aqua-visual-section" && ["hero", "quickNav", "markets", "news"].includes(message.section)) {
                setSection(message.section);
                if (message.section === "news") setNewsId(typeof message.id === "string" && /^\d+$/.test(message.id) ? message.id : null);
                return;
            }
            const isSectionField = typeof message?.field === "string" && /^sections\.\d+\.(title|lead|body|linkLabel|points\.\d+\.text|offers\.\d+\.(title|lead|fields\.\d+\.(label|value)))$/.test(message.field);
            const isUnitField = typeof message?.field === "string" && /^units\.\d+\.(kind|capacity|notes)$/.test(message.field);
            const isListField = typeof message?.field === "string" && /^(highlights|safetyGuides)\.\d+\.text$/.test(message.field);
            if (message?.type === "aqua-visual-select" && (allowedFields.has(message.field) || isSectionField || isUnitField || isListField)) {
                if (heroFields.includes(message.field)) setSection("hero");
                if (quickNavFields.includes(message.field)) setSection("quickNav");
                if (marketFields.includes(message.field)) setSection("markets");
                const isArchitecture = globalSlug === "fish-page" || globalSlug === "shrimp-page" || globalSlug === "rd-page";
                let tabLabel = isArchitecture ? (isSectionField ? "Sections" : "Page header") : message.field.startsWith("fish") ? "Fish card" : message.field.startsWith("shrimp") ? "Shrimp card" : message.field === "lead" || message.field === "title" ? "Heading" : null;
                if (globalSlug === "about-page") tabLabel = message.field.startsWith("hero") ? "Hero" : message.field === "whoWeAre" ? "Who We Are" : message.field.startsWith("team") ? "Team" : "Mission and Values";
                if (globalSlug === "systems-page") tabLabel = isUnitField || message.field.startsWith("highlights.") ? "Dosing systems" : ["title", "intro"].includes(message.field) ? "Page header" : ["protocolsBody", "onSiteBody"].includes(message.field) ? "Protocols & support" : "HSE";
                if (globalSlug === "contact-page") tabLabel = ["title", "description"].includes(message.field) ? "Heading" : message.field.startsWith("localExperts") ? "Local experts" : "HSE";
                if (tabLabel && (isArchitecture || ["concepts-page", "about-page", "systems-page", "contact-page"].includes(globalSlug ?? ""))) {
                    const tab = Array.from(document.querySelectorAll<HTMLElement>("button, [role=tab]")).find(element => element.textContent?.trim() === tabLabel);
                    tab?.click();
                }
                requestAnimationFrame(() => {
                    const field = document.getElementById(`field-${message.field.replaceAll(".", "__")}`);
                    const collapsedRows: HTMLElement[] = [];
                    for (let parent = field?.parentElement; parent; parent = parent.parentElement) {
                        if (parent.matches(".array-field__row.collapsible--collapsed")) collapsedRows.unshift(parent);
                    }
                    for (const row of collapsedRows) row.querySelector<HTMLButtonElement>(".collapsible__toggle")?.click();
                    const focusField = () => {
                        field?.scrollIntoView({ block: "nearest", behavior: "smooth" });
                        field?.focus({ preventScroll: true });
                        field?.animate([{ outline: "2px solid #0084a0" }, { outline: "2px solid transparent" }], { duration: 1600 });
                    };
                    if (collapsedRows.length) window.setTimeout(focusField, 250);
                    else focusField();
                });
                return;
            }
            if (message?.type !== "aqua-visual-edit" || !allowedFields.has(message.field) || typeof message.value !== "string") return;
            dispatchFields({ type: "UPDATE", path: message.field, value: message.value });
            setModified(true);
        };
        window.addEventListener("message", receive);
        return () => window.removeEventListener("message", receive);
    }, [dispatchFields, globalSlug, iframeRef, setModified]);

    return isLivePreviewing ? <><div className="ap-visual-editor-label"><Eye size={16} aria-hidden="true" /><span>Visual editor</span><span className="ap-visual-editor-label__status">{isHomepage ? ({ hero: "Hero", quickNav: "Aquaculture Health Concepts", markets: "Markets Snapshot", news: "Events & News" })[section] : "Live preview"}</span></div>{isHomepage && section === "news" && <div><p>Events and news are shared with the About page.</p><a className="ap-button ap-button--primary" href="/admin/globals/events-news-copy" target="_blank" rel="noopener noreferrer">Edit headings</a>{" "}<a className="ap-button" href={newsId ? `/admin/collections/events-news/${newsId}` : "/admin/collections/events-news"} target="_blank" rel="noopener noreferrer">{newsId ? "Edit selected item" : "Edit events and news"}</a></div>}</> : null;
}
