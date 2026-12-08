import { ActionLabel } from "@/components/core/ActionLabels";
import { NewsDate } from "./NewsDate";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/core/Navbar";
import { Footer } from "@/components/core/Footer";
import type { NewsItem } from "@/lib/events-content";

export function NewsStory({ item, share }: { item: NewsItem; share: string }) {
    return (
        <main>
            <Navbar />
            <article className="mx-auto min-h-[70vh] max-w-[70rem] px-6 pb-24 pt-40 md:px-12">
                <Link href="/about#events-news" className="text-(--brand-blue) hover:underline">
                    ← <ActionLabel name="newsBack">Events & News</ActionLabel>
                </Link>
                <p className="mt-10 text-sm text-(--brand-glaucous)">
                    {item.type.toUpperCase()} · <NewsDate item={item} />
                    {item.location && ` · ${item.location}`}
                </p>
                <h1 className="mt-4 font-heading text-5xl font-light text-(--brand-blue)">{item.title}</h1>
                {item.image && (
                    <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg">
                        <Image
                            src={item.image}
                            alt={item.imageAlt || ""}
                            fill
                            unoptimized
                            sizes="100vw"
                            className="object-cover"
                        />
                    </div>
                )}
                <p className="mt-8 max-w-3xl text-lg leading-8">{item.excerpt}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    {item.organizerUrl && (
                        <a href={item.organizerUrl} target="_blank" rel="noopener noreferrer" className="brand-button">
                            <ActionLabel name="organiser">Visit organiser</ActionLabel> ↗
                        </a>
                    )}
                    <a href={share} target="_blank" rel="noopener noreferrer" className="brand-button-outline">
                        <ActionLabel name="share">Share on LinkedIn</ActionLabel> ↗
                    </a>
                </div>
            </article>
            <Footer />
        </main>
    );
}
