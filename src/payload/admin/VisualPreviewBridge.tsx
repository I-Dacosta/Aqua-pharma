"use client";

import { useEffect, useState } from "react";
import { useDocumentInfo, useForm, useLivePreviewContext } from "@payloadcms/ui";
import { WorkspaceTools } from "./WorkspaceTools";

const heroFields = ["heroImage", "heroMission", "heroIntroduction"];
const quickNavFields = ["quickNavTitle", "quickNavIntro", "quickNavFishImage", "quickNavFishTitle", "quickNavFishCta", "quickNavShrimpImage", "quickNavShrimpTitle", "quickNavShrimpCta", "quickNavSystemsImage", "quickNavSystemsTitle", "quickNavSystemsCta"];
const marketFields = ["marketTitle", "marketEmployeeCount", "marketEmployees", "marketCountries", "marketJointShare", "marketJointVenture", "marketPartners", "marketFish", "marketShrimp", "marketSummary"];
const allowedFields = new Set([...heroFields, "heroImage2", "heroImage3", "treatmentVideo2", "treatmentVideo3", ...quickNavFields, ...marketFields, "image", "title", "eyebrow", "excerpt", "intro", "empty", "lead", "fishImage", "fishTitle", "fishDescription", "fishCta", "shrimpImage", "shrimpTitle", "shrimpDescription", "shrimpCta", "heroKicker", "heroTitle", "heroDescription", "heading", "treatmentVideo", "teamImage", "whoWeAre", "valuesIntro", "valuesBody", "valuesAmbition", "valuesHumanRights", "certificationsTitle", "certificationsBody", "teamKicker", "teamTitle", "protocolsBody", "onSiteBody", "hseBody", "safetyGuidesIntro", "hseCta", "description", "localExpertsTitle", "localExpertsIntro", "hseTitle"]);

export function VisualPreviewBridge() {
    const { dispatchFields, setModified } = useForm();
    const { iframeRef, url: previewUrl, isLivePreviewing, isLivePreviewEnabled, setIsLivePreviewing } = useLivePreviewContext();
    const { globalSlug } = useDocumentInfo();
    const isHomepage = globalSlug === "homepage-copy";
    const [newsId, setNewsId] = useState<string | null>(null);

    useEffect(() => {
        const url = new URL(window.location.href);
        const mode = url.searchParams.get("visualEdit");
        if (!isLivePreviewEnabled || !previewUrl || (mode !== "1" && mode !== "0")) return;
        setIsLivePreviewing(mode === "1");
    }, [isLivePreviewEnabled, previewUrl, setIsLivePreviewing]);

    useEffect(() => {
        const receive = (event: MessageEvent) => {
            if (event.origin !== window.location.origin || event.source !== iframeRef.current?.contentWindow) return;
            const message = event.data;
            if (message?.type === "aqua-visual-section" && ["hero", "quickNav", "markets", "news"].includes(message.section)) {

                if (message.section === "news") setNewsId(typeof message.id === "string" && /^\d+$/.test(message.id) ? message.id : null);
                return;
            }
            const isSectionField = typeof message?.field === "string" && /^sections\.\d+\.(title|lead|body|linkLabel|points\.\d+\.text|offers\.\d+\.(title|lead|fields\.\d+\.(label|value)))$/.test(message.field);
            const isUnitField = typeof message?.field === "string" && /^units\.\d+\.(kind|capacity|notes)$/.test(message.field);
            const isListField = typeof message?.field === "string" && /^(highlights|safetyGuides)\.\d+\.text$/.test(message.field);
            if (message?.type === "aqua-visual-select" && (allowedFields.has(message.field) || isSectionField || isUnitField || isListField)) {
                const isArchitecture = globalSlug === "fish-page" || globalSlug === "shrimp-page" || globalSlug === "rd-page";
                let tabLabel = isArchitecture ? (isSectionField || message.field.startsWith("treatmentVideo") ? "Sections" : "Page header") : message.field.startsWith("fish") ? "Fish card" : message.field.startsWith("shrimp") ? "Shrimp card" : message.field === "lead" || message.field === "title" ? "Heading" : null;
                if (globalSlug === "about-page") tabLabel = message.field.startsWith("hero") ? "Hero" : message.field === "whoWeAre" ? "Who We Are" : message.field.startsWith("team") ? "Team" : "Mission and Values";
                if (globalSlug === "systems-page") tabLabel = isUnitField || message.field.startsWith("highlights.") ? "Dosing systems" : ["heroImage", "heroImage2", "heroImage3", "title", "intro"].includes(message.field) ? "Page header" : ["protocolsBody", "onSiteBody"].includes(message.field) ? "Protocols & support" : "HSE";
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
                        const focusTarget = field?.matches("input, textarea, select, button") ? field : field?.querySelector<HTMLElement>("button, input, [tabindex='0']");
                        focusTarget?.focus({ preventScroll: true });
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

    return <><WorkspaceTools />{isLivePreviewing && isHomepage && newsId && <a className="ap-button" href={`/admin/collections/events-news/${newsId}?visualEdit=1`}>Edit selected story</a>}</>;
}
