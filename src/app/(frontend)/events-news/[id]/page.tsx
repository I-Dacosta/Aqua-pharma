import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { getNewsContent } from "@/lib/events-content";
import { getRequestLocale } from "@/i18n/request";

export default async function EventNewsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const { items } = await getNewsContent(await getRequestLocale());
    const item = items.find(entry => entry.id === id);
    if (!item) notFound();
    const requestHeaders = await headers();
    const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3002";
    const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
    const share = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${protocol}://${host}/events-news/${encodeURIComponent(item.id)}`)}`;
    return <main><Navbar /><article className="mx-auto min-h-[70vh] max-w-[70rem] px-6 pb-24 pt-40 md:px-12"><Link href="/about#events-news" className="text-(--brand-blue) hover:underline">← Events & News</Link><p className="mt-10 text-sm text-(--brand-glaucous)">{item.type.toUpperCase()} · {item.startsAt.slice(0, 10)}{item.location && ` · ${item.location}`}</p><h1 className="mt-4 font-heading text-5xl font-light text-(--brand-blue)">{item.title}</h1>{item.image && <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg"><Image src={item.image} alt={item.imageAlt || ""} fill unoptimized sizes="100vw" className="object-cover" /></div>}<p className="mt-8 max-w-3xl text-lg leading-8">{item.excerpt}</p><div className="mt-8 flex flex-wrap gap-3">{item.organizerUrl && <a href={item.organizerUrl} target="_blank" rel="noopener noreferrer" className="brand-button">Visit organiser ↗</a>}<a href={share} target="_blank" rel="noopener noreferrer" className="brand-button-outline">Share on LinkedIn ↗</a></div></article><Footer /></main>;
}
