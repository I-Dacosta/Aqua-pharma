import type { Locale } from "@/i18n/config";

const fields = ["treatmentVideo", "treatmentVideo2", "treatmentVideo3"];

export function BathSteps({ points, videos, locale, field, preview }: {
    preview: boolean;
    points: string[];
    videos?: (string | undefined)[];
    locale: Locale;
    field: (i: number) => string | undefined;
}) {
    const step = { en: "Step", es: "Paso", no: "Trinn" }[locale];
    return <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {points.map((point, i) => {
            const title = point.replace(/^(?:step|trinn|paso)\s*\d+\s*[:.\-–]?\s*/i, "");
            return <li key={i} className="flex flex-col border-t-2 border-(--brand-cyan) pt-5">
                <h3 className="mb-5 text-xl leading-snug text-(--brand-blue)">
                    <span className="mb-2 block text-sm font-semibold uppercase">{step} {i + 1}</span>
                    <span data-preview-field={field(i)}>{title}</span>
                </h3>
                {fields[i] && <video data-preview-field={fields[i]} aria-label={`${step} ${i + 1}: ${title}`}
                    src={videos?.[i] || `/videos/bath/step-${i + 1}.mp4`}
                    poster={videos?.[i] ? undefined : `/videos/bath/step-${i + 1}.jpg`}
                    controls={!preview} playsInline preload={videos?.[i] ? "metadata" : "none"} className="mt-auto aspect-video w-full rounded-lg bg-black" />}
            </li>;
        })}
    </ol>;
}
