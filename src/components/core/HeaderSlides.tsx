"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

const defaults = {
    about: [26, 105], fish: [21, 102], shrimp: [37, 84], systems: [82, 74], rd: [57, 41],
};
const labels = {
    en: ["Pause slideshow", "Play slideshow", "Show photo"],
    es: ["Pausar presentación", "Reproducir presentación", "Ver foto"],
    no: ["Sett lysbildefremvisningen på pause", "Start lysbildefremvisningen", "Vis bilde"],
};
export function HeaderSlides({ kind, locale, image, extra = [], preview = false }: {
    kind: keyof typeof defaults;
    locale: Locale;
    image: string;
    extra?: (string | undefined)[];
    preview?: boolean;
}) {
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const slides = [image, ...defaults[kind].map((id, i) => extra[i] || `/images/editorial/${id}.webp`)];
    const [pause, play, show] = labels[locale];

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setPlaying(!preview && !reduced.matches);
        sync();
        reduced.addEventListener("change", sync);
        return () => reduced.removeEventListener("change", sync);
    }, [preview]);

    useEffect(() => {
        if (!playing) return;
        const timer = setInterval(() => {
            if (!document.hidden) setIndex(current => (current + 1) % 3);
        }, 6500);
        return () => clearInterval(timer);
    }, [playing]);

    return <>
        <div className="absolute inset-0 overflow-hidden">
            {slides.map((src, i) => {
                const field = i === 0 ? "heroImage" : `heroImage${i + 1}`;
                // The helmets reach the top edge of this photo, just under the fixed navbar.
                const isDockPhoto = src === "/images/editorial/105.webp";
                // The next slide waits off the right edge, including when wrapping back to the first.
                const offset = (i - index + 3) % 3;
                return (
                    <div key={field} inert={index !== i} data-header-slide={field} data-preview-field={field}
                        style={isDockPhoto ? { top: "var(--navbar-height, 5rem)" } : undefined}
                        className={`absolute inset-0 motion-safe:duration-700 motion-safe:ease-in-out ${offset === 1 ? "translate-x-full transition-none" : offset === 2 ? "-translate-x-full motion-safe:transition-transform" : "translate-x-0 motion-safe:transition-transform"}`}>
                        <Image src={src} alt="" fill priority={i === 0} sizes="100vw" unoptimized={src.startsWith("http") || src.startsWith("/api/media/")}
                            className={isDockPhoto ? "object-cover object-[38%_top]" : "object-cover"} />
                    </div>
                );
            })}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111943]/95 via-[#0b1533]/65 to-black/20" />
        </div>
        <div className="absolute bottom-3 right-6 z-20 flex items-center rounded-full bg-black/55 px-1 text-white md:right-12 lg:right-20">
            <button type="button" className="grid size-10 place-items-center rounded-full hover:bg-white/15" aria-label={playing ? pause : play} title={playing ? pause : play} onClick={() => setPlaying(!playing)}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            {slides.map((_, i) => <button type="button" key={i} aria-label={`${show} ${i + 1}`} aria-pressed={index === i}
                className="grid h-10 w-9 place-items-center" onClick={() => { setPlaying(false); setIndex(i); }}>
                <span className={`h-1 w-6 rounded-full ${i === index ? "bg-(--brand-cyan-light)" : "bg-white/60"}`} />
            </button>)}
        </div>
    </>;
}
