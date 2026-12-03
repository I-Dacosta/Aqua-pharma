import type { Locale } from "payload";

export const previewURL = (kind: string) => ({ locale }: { locale: Locale }) =>
    `/editor-preview/${kind}?locale=${encodeURIComponent(locale?.code || "en")}`;
