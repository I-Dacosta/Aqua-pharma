"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getNavFeatureCards } from "@/components/core/navFeatureCards";
import { ConceptIcon } from "./ConceptIcon";
import { EDGE_WIDE } from "@/lib/edge-wide";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";
import { navDropdownId } from "@/components/core/nav-ids";
import type { NavigationLink, NavigationSection } from "@/i18n/site-content";

const linkClass =
    "block text-[0.95rem] font-light leading-snug text-(--brand-blue)/80 transition-colors duration-200 hover:text-(--brand-blue) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-blue)";

function LinkList({ items, onNavigate, prominent = false }: { items: NavigationLink[]; onNavigate: () => void; prominent?: boolean }) {
    const style = prominent
        ? "flex min-h-11 items-center text-xl 2xl:text-2xl font-medium text-(--brand-blue) underline-offset-8 decoration-(--brand-cyan-light) hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        : linkClass;
    return (
        <ul className={prominent ? "flex flex-wrap items-center justify-center gap-x-14 gap-y-4 py-10 2xl:gap-x-20 2xl:py-12" : "space-y-5"}>
            {items.map((item) => (
                <li key={item.name}>
                    <Link href={item.href} className={`${style} ${item.indent ? "ml-4 text-(--brand-blue)/75" : ""}`} onClick={onNavigate}>
                        {item.name}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

export function NavDropdownPanel({
    section,
    open,
    onNavigate,
}: {
    section: NavigationSection | undefined;
    open: boolean;
    onNavigate: () => void;
}) {
    const { content } = useSiteLocale();

    if (!section) {
        return null;
    }

    const cards = getNavFeatureCards(section);

    return (
        <div
            id={navDropdownId}
            aria-hidden={!open}
            inert={!open}
            className={`absolute inset-x-0 top-full hidden bg-white px-6 text-(--brand-blue) shadow-[0_40px_60px_-30px_rgba(20,26,66,0.18)] transition-[opacity,visibility] duration-200 ease-out md:px-12 lg:px-20 xl:block ${open ? "visible opacity-100" : "invisible opacity-0"}`}
        >
            {cards.length === 0 ? (
                <LinkList items={section.items ?? []} onNavigate={onNavigate} prominent />
            ) : (
                <ul className={`${EDGE_WIDE} grid max-h-[calc(100svh-var(--navbar-height))] grid-cols-2 gap-12 overflow-y-auto py-10`}>
                    {cards.map((card) => {
                        const hasLinks = card.items.length > 0;
                        const [name, subtitle] = card.name.split("\n");
                        return (
                            <li key={card.href} className="grid grid-cols-2 items-start gap-7">
                                <Link href={card.href} onClick={onNavigate} className={`group focus-visible:outline-offset-4 ${hasLinks ? "block" : "col-span-2 grid grid-cols-2 items-center gap-7"}`}>
                                    <span className="relative block aspect-[2/1] overflow-hidden rounded-md">
                                        <Image src={card.image} alt="" fill sizes="21vw" className="object-cover motion-safe:transition-transform group-hover:scale-105" />
                                    </span>
                                    <span className={hasLinks ? "mt-4 block" : undefined}>
                                        <span className="flex items-center gap-3 text-balance text-2xl font-semibold">
                                            {subtitle && <ConceptIcon href={card.href} />}
                                            {name}
                                        </span>
                                        {subtitle && <span className="mt-1 block text-xl font-light group-hover:underline">{subtitle}</span>}
                                        {!hasLinks && (
                                            <span aria-hidden="true" className="mt-3 flex items-center gap-2 text-base group-hover:underline">
                                                {content.nav.exploreLabel} <ArrowRight size={16} />
                                            </span>
                                        )}
                                    </span>
                                </Link>
                                {hasLinks && <LinkList items={card.items} onNavigate={onNavigate} />}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
