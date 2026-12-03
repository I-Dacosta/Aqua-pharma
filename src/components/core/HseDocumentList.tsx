"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import type { HseDocumentGroup } from "@/lib/hse-documents";

type Labels = { title: string; language: string; types: Record<string, string>; languages: Record<"en" | "es", string> };

function formatSize(bytes?: number) {
    if (!bytes) return "";
    return bytes > 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

export function HseDocumentList({ groups, labels, initialLanguage }: { groups: HseDocumentGroup[]; labels: Labels; initialLanguage: "en" | "es" }) {
    const available = (["en", "es"] as const).filter((language) => groups.some((group) => group.files.some((file) => file.language === language)));
    const [language, setLanguage] = useState<"en" | "es">(available.includes(initialLanguage) ? initialLanguage : available[0] ?? "en");

    if (!groups.length) return null;

    return (
        <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-semibold text-(--brand-blue)">{labels.title}</h3>
                {available.length > 1 ? (
                    <div role="radiogroup" aria-label={labels.language} className="inline-flex border border-(--brand-blue)/25">
                        {available.map((option) => (
                            <button key={option} role="radio" aria-checked={language === option} onClick={() => setLanguage(option)} type="button" className={`px-3 py-1.5 text-sm font-medium transition-colors ${language === option ? "bg-(--brand-blue) text-white" : "text-(--brand-blue) hover:bg-(--brand-blue)/8"}`}>
                                {labels.languages[option]}
                            </button>
                        ))}
                    </div>
                ) : null}
            </div>
            <ul className="mt-4 divide-y divide-(--brand-blue)/12 border-y border-(--brand-blue)/12">
                {groups.map((group) => {
                    const file = group.files.find((entry) => entry.language === language) ?? group.files[0];
                    return (
                        <li key={group.key}>
                            <a href={file.url} download className="flex items-center justify-between gap-4 py-3 text-(--brand-dark) transition-colors hover:text-(--brand-blue)">
                                <span>
                                    <span className="block font-medium">{group.title}</span>
                                    <span className="mt-0.5 block text-sm text-(--brand-ink-muted)">{[labels.types[group.documentType] ?? group.documentType, group.market, labels.languages[file.language], formatSize(file.filesize)].filter(Boolean).join(" · ")}</span>
                                </span>
                                <Download aria-hidden="true" size={18} className="shrink-0" />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
