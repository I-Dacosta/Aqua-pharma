"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { actionLabels, type ActionKey } from "@/payload/action-labels";

export const ActionLabelsContext = createContext<Record<string, unknown>>({});
export function ActionLabelsProvider({ value, children }: { value: Record<string, unknown>; children: ReactNode }) {
    const [updates, setUpdates] = useState<Record<string, string>>({});
    useEffect(() => {
        if (window.parent === window || !location.pathname.startsWith("/editor-preview/")) return;
        const receive = (e: MessageEvent) => {
            if (
                e.source !== window.parent ||
                e.origin !== location.origin ||
                e.data?.type !== "aqua-shared-label" ||
                !Object.hasOwn(actionLabels, e.data.key) ||
                typeof e.data.value !== "string"
            )
                return;
            setUpdates((prev) => ({ ...prev, [e.data.key]: e.data.value }));
        };
        window.addEventListener("message", receive);
        return () => window.removeEventListener("message", receive);
    }, []);
    return <ActionLabelsContext.Provider value={{ ...value, ...updates }}>{children}</ActionLabelsContext.Provider>;
}
export function ActionLabel({ name, children }: { name: ActionKey; children: ReactNode }) {
    const value = useContext(ActionLabelsContext)[name];
    return <span data-action-label={name}>{typeof value === "string" && value.trim() ? value : children}</span>;
}
