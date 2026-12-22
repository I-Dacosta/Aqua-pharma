import { PhotoGallery } from "./PhotoGallery";
import type { Locale } from "@/i18n/config";

// Payload media IDs correspond to optimized local WebP copies.
const facilities = [
    { name: "Indonesia", photos: [59, 92, 60, 96, 98] },
    { name: "Australia", photos: [84, 32, 34, 31, 35] },
    { name: "Ecuador", photos: [41, 50, 51, 54, 56] },
];
const trials = [
    { label: { en: "Fish", no: "Fisk", es: "Peces" }, photos: [73, 24, 101, 102] },
    { label: { en: "Shrimp", no: "Reker", es: "Camarones" }, photos: [58, 109, 28, 75] },
    { label: { en: "Systems", no: "Systemer", es: "Sistemas" }, photos: [22, 65, 68, 16] },
];

export function FacilityPhotos({ points, field }: { points: string[]; field: (i: number) => string | undefined }) {
    return facilities.map(({ name, photos }, i) => {
        const line = points[i] ?? name;
        const split = line.indexOf(":");
        return <div key={name} className="mt-10 border-t border-(--brand-blue)/20 pt-6">
            <div data-preview-field={field(i)}>
                <h3 className="font-heading text-3xl text-(--brand-blue)">{split > 0 ? line.slice(0, split) : name}</h3>
                {line !== name && <p className="mt-2 leading-7">{line.slice(split + 1).trim()}</p>}
            </div>
            <PhotoGallery photos={photos} label={name} columns={5} />
        </div>;
    });
}

export function TrialPhotos({ locale }: { locale: Locale }) {
    return trials.map(({ label, photos }) => (
        <div key={label.en} className="mt-10 border-t border-(--brand-blue)/20 pt-6">
            <h3 className="font-heading text-3xl text-(--brand-blue)">{label[locale]}</h3>
            <PhotoGallery photos={photos} columns={4} label={label[locale]} />
        </div>
    ));
}
