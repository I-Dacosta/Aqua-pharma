"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { useSiteLocale } from "./SiteLocaleProvider";

const labels = {
    en: ["Enlarge photo", "Previous photo", "Next photo", "Close"],
    no: ["Forstørr bilde", "Forrige bilde", "Neste bilde", "Lukk"],
    es: ["Ampliar foto", "Foto anterior", "Foto siguiente", "Cerrar"],
};

export function PhotoGallery({ photos, label, columns = 2 }: { photos: number[]; label: string; columns?: 2 | 3 | 4 | 5 }) {
    const { locale } = useSiteLocale();
    const [zoom, prev, next, close] = labels[locale];
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState<number | null>(null);
    const move = (by: number) => setIndex(current => ((current ?? 0) + by + photos.length) % photos.length);
    const grid = { 2: "grid-cols-2", 3: "grid-cols-1 sm:grid-cols-3", 4: "grid-cols-2 lg:grid-cols-4", 5: "grid-cols-2 md:grid-cols-5" };
    const button = "grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/20";
    return (
        <div className={`mt-7 grid gap-3 ${grid[columns]}`}>
            {photos.map((id, i) => (
                <button type="button" key={id} aria-label={`${zoom}: ${label} ${i + 1}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-(--brand-blue-soft) focus-visible:outline-offset-4"
                    onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
                    <Image src={`/images/editorial/${id}.webp`} alt="" fill sizes="(max-width: 768px) 50vw, 26vw"
                        className="object-cover motion-safe:transition-transform group-hover:scale-105" />
                    <Maximize2 aria-hidden="true" className="absolute bottom-2 right-2 size-7 rounded bg-black/55 p-1.5 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                </button>
            ))}
            <dialog ref={dialog} aria-label={label} data-lenis-prevent
                className="fixed inset-0 m-auto w-[min(95vw,72rem)] overflow-hidden rounded-lg bg-(--brand-dark) text-white backdrop:bg-black/80"
                onClose={() => setIndex(null)}
                onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
                onKeyDown={event => {
                    if (event.key === "ArrowLeft") move(-1);
                    if (event.key === "ArrowRight") move(1);
                }}>
                <div className="flex items-center gap-2 p-2 pl-4">
                    <p className="mr-auto text-sm" aria-live="polite">{label} · {(index ?? 0) + 1} / {photos.length}</p>
                    <button type="button" className={button} aria-label={prev} title={prev} onClick={() => move(-1)}><ChevronLeft /></button>
                    <button type="button" className={button} aria-label={next} title={next} onClick={() => move(1)}><ChevronRight /></button>
                    <button type="button" className={button} aria-label={close} title={close} onClick={() => dialog.current?.close()}><X /></button>
                </div>
                <div className="relative h-[min(72svh,50rem)]">
                    {index !== null && <Image src={`/images/editorial/${photos[index]}.webp`} alt={label} fill unoptimized className="object-contain" />}
                </div>
            </dialog>
        </div>
    );
}
