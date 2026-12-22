"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";
import type { Locale } from "@/i18n/config";

type Solution = {
    title: string;
    href: string;
    image: string;
    imageAlt: string;
    cta: string;
};

type QuickNavCopy = {
    title: string;
    intro: string;
    navigationLabel: string;
    solutions: Solution[];
};

const copy: Record<Locale, QuickNavCopy> = {
    en: {
        title: "Aquaculture Health Concepts",
        intro: "Two proven platforms. One mission: healthier fish and shrimp farming.",
        navigationLabel: "Aquaculture health concepts",
        solutions: [
            { title: "Fish – Parasite Control", href: "/concepts/fish", image: "/images/wp/products/bath-hero.jpg", imageAlt: "Salmon treatment at a sea farm", cta: "Explore fish" },
            { title: "Shrimp – Pond Health", href: "/concepts/shrimp", image: "/images/wp/products/water-chapter-seatru.jpg", imageAlt: "Shrimp farming ponds", cta: "Explore shrimp" },
            { title: "Systems & Services", href: "/systems-services", image: "/images/wp/products/dosing-hero.jpg", imageAlt: "Automated dosing equipment", cta: "Explore systems" },
        ],
    },
    es: {
        title: "Conceptos de salud acuícola",
        intro: "Dos plataformas probadas. Una misión: una acuicultura de peces y camarones más saludable.",
        navigationLabel: "Conceptos de salud acuícola",
        solutions: [
            { title: "Peces - Control de parásitos", href: "/concepts/fish", image: "/images/wp/products/bath-hero.jpg", imageAlt: "Tratamiento de salmón en una granja marina", cta: "Explorar peces" },
            { title: "Camarón - Salud del estanque", href: "/concepts/shrimp", image: "/images/wp/products/water-chapter-seatru.jpg", imageAlt: "Estanques de cultivo de camarón", cta: "Explorar camarón" },
            { title: "Sistemas y servicios", href: "/systems-services", image: "/images/wp/products/dosing-hero.jpg", imageAlt: "Equipo de dosificación automatizado", cta: "Explorar sistemas" },
        ],
    },
    no: {
        title: "Helsekonsepter for akvakultur",
        intro: "To dokumenterte plattformer. Ett mål: sunnere oppdrett av fisk og reker.",
        navigationLabel: "Helsekonsepter for akvakultur",
        solutions: [
            { title: "Fisk - Parasittkontroll", href: "/concepts/fish", image: "/images/wp/products/bath-hero.jpg", imageAlt: "Laksebehandling ved et sjøanlegg", cta: "Utforsk fisk" },
            { title: "Reker - Damhelse", href: "/concepts/shrimp", image: "/images/wp/products/water-chapter-seatru.jpg", imageAlt: "Rekedammer", cta: "Utforsk reker" },
            { title: "Systemer og tjenester", href: "/systems-services", image: "/images/wp/products/dosing-hero.jpg", imageAlt: "Automatisert doseringsutstyr", cta: "Utforsk systemer" },
        ],
    },
};

type ImageOverride = { url?: string | null; alt?: string | null } | null;
export type QuickNavOverrides = { quickNavTitle?: string; quickNavIntro?: string; quickNavFishTitle?: string; quickNavFishCta?: string; quickNavShrimpTitle?: string; quickNavShrimpCta?: string; quickNavSystemsTitle?: string; quickNavSystemsCta?: string; quickNavFishImage?: ImageOverride; quickNavShrimpImage?: ImageOverride; quickNavSystemsImage?: ImageOverride };

export function QuickNavBlocks({ overrides }: { overrides?: QuickNavOverrides }) {
    const { locale } = useSiteLocale();
    const defaults = copy[locale];
    const section = { ...defaults, title: overrides?.quickNavTitle || defaults.title, intro: overrides?.quickNavIntro || defaults.intro, solutions: defaults.solutions.map((solution, index) => { const image = [overrides?.quickNavFishImage, overrides?.quickNavShrimpImage, overrides?.quickNavSystemsImage][index]; return { ...solution, title: [overrides?.quickNavFishTitle, overrides?.quickNavShrimpTitle, overrides?.quickNavSystemsTitle][index] || solution.title, cta: [overrides?.quickNavFishCta, overrides?.quickNavShrimpCta, overrides?.quickNavSystemsCta][index] || solution.cta, image: image?.url || solution.image, imageAlt: image?.alt || solution.imageAlt, uploadedImage: Boolean(image?.url) }; }) };

    return (
        <section id="quick-nav" aria-labelledby="quick-nav-title" className="scroll-mt-(--navbar-height) bg-(--brand-blue) px-6 py-12 text-white md:px-12 md:py-16 lg:px-20">
            <div className="mx-auto w-full max-w-[100rem]">
                <div>
                    <h2 id="quick-nav-title" className="font-heading font-light">{section.title}</h2>
                    <p className="type-body mt-4 text-white/90">{section.intro}</p>
                </div>
                <nav aria-label={section.navigationLabel} className="mt-12 grid grid-cols-1 gap-x-[clamp(1.25rem,2.4vw,2.5rem)] gap-y-12 md:grid-cols-3 md:gap-y-0">
                    {section.solutions.map((solution, index) => (
                        <article key={solution.href}>
                            <Link href={solution.href} className="group flex h-full flex-col items-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white">
                                <div className="relative aspect-square w-full overflow-hidden rounded-[8px] bg-(--brand-blue-soft)">
                                    <Image src={solution.image} alt={solution.imageAlt} fill unoptimized={solution.uploadedImage} sizes="(max-width: 767px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                                </div>
                                <p className="mt-5 text-sm font-medium text-(--brand-cyan-light)">{String(index + 1).padStart(2, "0")}</p>
                                <h3 className="mt-2 mb-6 font-heading text-2xl font-light leading-tight xl:text-3xl">{solution.title}</h3>
                                <span className="brand-button brand-button--on-dark mt-auto">{solution.cta}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} /></span>
                            </Link>
                        </article>
                    ))}
                </nav>
            </div>
        </section>
    );
}
