import type { Locale } from "@/i18n/config";

export type EventRecord = {
    id: string;
    startsAt: string;
    endsAt?: string;
    location: string;
    organizer: string;
    organizerUrl: string;
    image: string;
    imageAlt: string;
    title: Record<Locale, string>;
    excerpt: Record<Locale, string>;
    type: "Event" | "R&D" | "Press";
};

type DatedItem = { startsAt: string; endsAt?: string };

function day(value: string) {
    const match = /^(\d{4}-\d{2}-\d{2})(?:T|$)/.exec(value);
    return match && Number.isFinite(Date.parse(value)) ? match[1] : "";
}

export function groupNews<T extends DatedItem & { type: string }>(items: readonly T[], today: string) {
    const upcoming: T[] = [];
    const archive: T[] = [];
    for (const item of items) {
        const start = day(item.startsAt);
        if (!start) continue;
        if (item.type === "event" && (day(item.endsAt ?? "") || start) >= today) upcoming.push(item);
        else archive.push(item);
    }
    upcoming.sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    archive.sort((a, b) => b.startsAt.localeCompare(a.startsAt));
    return { upcoming, archive };
}
