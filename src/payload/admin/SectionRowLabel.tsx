"use client";

import { useRowLabel } from "@payloadcms/ui";

// Shows each section's own title in the collapsed list instead of "Section 01".
export function SectionRowLabel() {
    const { data, rowNumber } = useRowLabel<{ title?: string; sectionId?: string }>();
    const index = String((rowNumber ?? 0) + 1).padStart(2, "0");
    return <span>{index} · {data?.title || data?.sectionId || "Section"}</span>;
}

export function TextRowLabel() {
    const { data, rowNumber } = useRowLabel<{ text?: string; title?: string; label?: string; unit?: string }>();
    const value = data?.title || data?.label || data?.text || (data?.unit ? `Unit ${data.unit}` : "");
    const short = value.length > 70 ? `${value.slice(0, 70)}…` : value;
    return <span>{String((rowNumber ?? 0) + 1).padStart(2, "0")} · {short || "—"}</span>;
}
