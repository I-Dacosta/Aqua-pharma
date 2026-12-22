import Image from "next/image";
import { FileDown } from "lucide-react";
import { conceptUi } from "@/data/concept-ui";
import type { Locale } from "@/i18n/config";

// The printed codes use the same public Payload URLs as the download links.
const files = {
    "paramove-es": "https://aqua-pharma.vercel.app/api/documents/file/AQUAPHARMA-MANUAL-TIPO-REVISTA-2025_web-1.pdf",
    "seatru-es": "https://aqua-pharma.vercel.app/api/documents/file/Seatru%E2%84%A2%2035FG%2050FG%2020V%20Safety%20250925_ES.pdf",
    "seatru-en": "https://aqua-pharma.vercel.app/api/documents/file/Seatru%E2%84%A2%2035FG%2050FG%2020V%20Safety%20250925_EN.pdf"
} as const;

export function SafetyGuides({ sector, locale }: { sector: "fish" | "shrimp" | "systems"; locale: Locale }) {
    const guides = [
        { key: "paramove-es", sector: "fish", title: "Paramove® Manual de buenas prácticas", lang: "es" },
        { key: "seatru-en", sector: "shrimp", title: "Seatru™ 35FG 50FG 20V Safety Guide", lang: "en" },
        { key: "seatru-es", sector: "shrimp", title: "Seatru™ 35FG 50FG 20V Safety Guide", lang: "es" },
    ] as const;
    return (
        <ul className="divide-y divide-(--brand-blue)/15 border-y border-(--brand-blue)/15">
            {guides.filter(guide => sector === "systems" || guide.sector === sector).map(guide => (
                <li key={guide.key}>
                    <a href={files[guide.key]} hrefLang={guide.lang} className="group grid grid-cols-[4rem_1fr] items-center gap-4 py-5 text-(--brand-blue) sm:grid-cols-[6rem_1fr_7rem] sm:gap-6">
                        <Image src={`/images/editorial/${guide.key}.jpg`} width={120} height={170} className="h-auto w-full shadow-sm" alt="" />
                        <span>
                            <span className="block text-lg font-semibold leading-snug group-hover:underline">{guide.title}</span>
                            <span className="mt-2 flex items-center gap-2 text-sm">
                                <FileDown size={17} aria-hidden="true" /> PDF · {conceptUi[locale].hseDocuments.languages[guide.lang]}
                            </span>
                        </span>
                        <Image src={`/images/editorial/${guide.key}-qr.png`} alt="" width={112} height={112} unoptimized className="col-start-2 sm:col-auto" />
                    </a>
                </li>
            ))}
        </ul>
    );
}
