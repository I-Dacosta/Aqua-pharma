import { ActionLabel } from "@/components/core/ActionLabels";
import { pageLocale, pageHeading, type PageLanguage } from "@/lib/secondary-page";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import { releases } from "@/lib/press";

export default async function PressRelease({ params, searchParams }: { params: Promise<{ slug: string }> } & PageLanguage) {
    const { slug } = await params;
    const item = releases.find(release => release.slug === slug);
    if (!item) notFound();
    const heading = await pageHeading("/press/" + slug, await pageLocale({searchParams}), item.title);
    const requestHeaders = await headers();
    const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3002";
    const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
    const share = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${protocol}://${host}/press/${item.slug}`)}`;
    return <main><Navbar /><article className="mx-auto min-h-[70vh] max-w-[70rem] px-6 pb-24 pt-40 md:px-12"><Link href="/press" className="text-(--brand-blue) hover:underline">← <ActionLabel name="pressBack">Press releases</ActionLabel></Link><p className="mt-10 text-sm text-(--brand-ink-muted)">{item.date}</p><h1 className="mt-4 font-heading text-5xl font-light text-(--brand-blue)">{heading}</h1><p className="mt-8 max-w-3xl text-lg leading-8">{item.description}</p><div className="mt-8 flex flex-wrap gap-3">{item.href && <a href={item.href} className="brand-button" target="_blank" rel="noopener noreferrer"><ActionLabel name="original">Read original release</ActionLabel> →</a>}<a href={share} className="brand-button-outline" target="_blank" rel="noopener noreferrer"><ActionLabel name="share">Share on LinkedIn</ActionLabel> ↗</a></div></article><Footer /></main>;
}
