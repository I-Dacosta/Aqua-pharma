import { NewsStory } from "@/components/core/NewsStory";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getPublishedStory } from "@/lib/events-content";
import { getRequestLocale } from "@/i18n/request";

export default async function EventNewsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const item = await getPublishedStory(id, await getRequestLocale());
    if (!item) notFound();
    const requestHeaders = await headers();
    const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3002";
    const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
    const share = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${protocol}://${host}/events-news/${encodeURIComponent(item.id)}`)}`;
    return <NewsStory item={item} share={share} />;
}
