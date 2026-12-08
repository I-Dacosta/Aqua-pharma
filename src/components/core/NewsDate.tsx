"use client";

import { useSiteLocale } from "./SiteLocaleProvider";
import type { NewsItem } from "@/lib/events-content";

export function NewsDate({ item }: { item: Pick<NewsItem, "type" | "startsAt" | "endsAt"> }) {
    const { locale } = useSiteLocale();
    // The source press and research archive only specifies a month, not an exact day.
    const event = item.type === "event";
    const formatter = new Intl.DateTimeFormat(({ en: "en-GB", es: "es-ES", no: "nb-NO" })[locale], {
        day: event ? "numeric" : undefined, month: "long", year: "numeric", timeZone: "UTC",
    });
    const part = (date: string) => <time dateTime={date.slice(0, event ? 10 : 7)}>{formatter.format(new Date(date))}</time>;
    return <>{part(item.startsAt)}{event && item.endsAt && item.endsAt.slice(0, 10) > item.startsAt.slice(0, 10) && <> – {part(item.endsAt)}</>}</>;
}
