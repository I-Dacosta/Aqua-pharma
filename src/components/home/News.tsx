"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";
import type { NewsContent, NewsItem } from "@/lib/events-content";

export function News({ today, data, onAbout = false }: { today: string; data: NewsContent; onAbout?: boolean }) {
    const { locale } = useSiteLocale();
    const eventDate = (item: NewsItem) => item.startsAt.slice(0, 10);
    const upcoming = data.items.filter(item => item.type === "event" && (item.endsAt ?? item.startsAt).slice(0, 10) >= today).sort((a, b) => eventDate(a).localeCompare(eventDate(b)));
    const [featured, ...following] = upcoming.slice(0, 3);
    const archive = data.items.filter(item => item.type !== "event" || (item.endsAt ?? item.startsAt).slice(0, 10) < today).sort((a, b) => eventDate(b).localeCompare(eventDate(a)));
    const formatDate = (value: string) => new Intl.DateTimeFormat(locale === "no" ? "nb-NO" : locale === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value));
    const defaults = locale === "es" ? { title: "Eventos y noticias", intro: "Conoce a Aqua Pharma en eventos y reuniones en todo el mundo.", empty: "Pronto anunciaremos más eventos.", latest: "Últimas noticias", past: "Eventos y noticias anteriores", types: { event: "Evento", rd: "I+D", press: "Prensa" } as Record<string, string> } : locale === "no" ? { title: "Arrangementer og nyheter", intro: "Møt Aqua Pharma på arrangementer og møter over hele verden.", empty: "Flere arrangementer kunngjøres snart.", latest: "Siste nytt", past: "Tidligere arrangementer og nyheter", types: { event: "Arrangement", rd: "FoU", press: "Presse" } as Record<string, string> } : { title: "Events & News", intro: "Meet Aqua Pharma at events and meetings around the world.", empty: "More events to be announced.", latest: "Latest news", past: "Past events & news", types: { event: "Event", rd: "R&D", press: "Press" } as Record<string, string> };
    return <section id={onAbout ? "events-news" : "news"} className="bg-(--brand-paper) px-6 pb-24 pt-32 md:px-12 lg:px-20"><div className="mx-auto max-w-[100rem]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><h2 className="font-heading text-[clamp(2.5rem,4vw,4rem)] font-light leading-none text-(--brand-blue)">{data.title || defaults.title}</h2><p className="type-body mt-4 font-light text-(--brand-dark)/80">{data.intro || defaults.intro}</p></div>{!onAbout && <Link href="/about#events-news" className="brand-button-outline">All events & news <ArrowRight aria-hidden="true" size={16}/></Link>}</div>
        {featured ? <article className="grid gap-10 border-t border-(--brand-blue)/20 pt-10 lg:grid-cols-2">{featured.image && <div className="relative aspect-[16/10] overflow-hidden rounded-lg"><Image src={featured.image} alt={featured.imageAlt || ""} fill unoptimized sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" /></div>}<div><p className="text-sm uppercase text-(--brand-glaucous)">Upcoming · {formatDate(featured.startsAt)}{featured.location && ` · ${featured.location}`}</p><h3 className="mt-5 text-3xl text-(--brand-blue)">{featured.title}</h3><p className="mt-5 leading-7">{featured.excerpt}</p><div className="mt-7 flex flex-wrap gap-4">{featured.organizerUrl && <a className="brand-button-outline" href={featured.organizerUrl} target="_blank" rel="noopener noreferrer">Visit organiser <ArrowUpRight aria-hidden="true" size={16}/></a>}<Link href="/contact" className="brand-button">Meet us there <ArrowRight aria-hidden="true" size={16}/></Link></div></div></article> : <p className="border-y border-(--brand-blue)/20 py-10 text-(--brand-blue)">{data.empty || defaults.empty}</p>}
        {following.length > 0 && <div className="mt-10 grid gap-6 md:grid-cols-2">{following.map(item => <article key={item.id} className="border-t border-(--brand-blue)/20 pt-5"><p className="text-sm text-(--brand-glaucous)">Next up · {formatDate(item.startsAt)}{item.location && ` · ${item.location}`}</p><h3 className="mt-3 text-xl text-(--brand-blue)">{item.title}</h3></article>)}</div>}
        {(() => {
            const cards = onAbout ? archive : archive.slice(0, 3);
            if (!cards.length) return null;
            return <div className="mt-16"><h3 className="text-2xl text-(--brand-blue)">{onAbout ? defaults.past : defaults.latest}</h3><div className="mt-6 grid gap-8 md:grid-cols-3">{cards.map(item => <article key={item.id} className="border-t border-(--brand-blue)/20 pt-5">{item.image && <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-lg"><Image src={item.image} alt={item.imageAlt || ""} fill unoptimized sizes="(max-width: 767px) 100vw, 33vw" className="object-cover" /></div>}<p className="text-sm uppercase text-(--brand-glaucous)">{defaults.types[item.type] ?? item.type} · {formatDate(item.startsAt)}</p><h4 className="mt-3 text-xl text-(--brand-blue)"><Link className="hover:underline" href={`/events-news/${item.id}`}>{item.title}</Link></h4><p className="mt-3 leading-7">{item.excerpt}</p><Link href={`/events-news/${item.id}`} className="mt-4 inline-block text-sm text-(--brand-blue) underline">Read and share →</Link></article>)}</div></div>;
        })()}
    </div></section>;
}
