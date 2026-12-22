'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Mail } from 'lucide-react';
import Link from 'next/link';
import { ActionLabel } from '../core/ActionLabels';
import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import { useSiteLocale } from '../core/SiteLocaleProvider';
import {
    COUNTRIES,
    COUNTRY_ACTIVE_FILL_LAYER,
    COUNTRY_ACTIVE_STROKE_LAYER,
    marketIconClass,
    type CountryItem
} from './map/mapConstants';
import {
    buildActiveCountryFilter,
    loadCountriesGeoJson
} from './map/mapHelpers';
import { marketSnapshotCopy } from './map/marketSnapshotCopy';
import { useMapInitialization } from './map/useMapInitialization';
import { useMapScrollAnimations } from './map/useMapScrollAnimations';

export type MarketOverrides = { marketTitle?: string | null; marketEmployeeCount?: number | null; marketEmployees?: string | null; marketCountries?: string | null; marketJointShare?: string | null; marketJointVenture?: string | null; marketPartners?: string | null; marketFish?: string | null; marketShrimp?: string | null; marketSummary?: string | null };

export function MapSection({ id = "map-section", titleMode = "snapshot", overrides, showEnquiry = false }: { id?: string; titleMode?: "snapshot" | "global-presence"; overrides?: MarketOverrides; showEnquiry?: boolean }) {
    const router = useRouter();
    const { content, locale } = useSiteLocale();
    const defaults = marketSnapshotCopy[locale];
    const snapshot = { ...defaults, title: overrides?.marketTitle || defaults.title, employees: overrides?.marketEmployees || defaults.employees, countries: overrides?.marketCountries || defaults.countries, jointVenture: overrides?.marketJointVenture || defaults.jointVenture, partners: overrides?.marketPartners || defaults.partners, fish: overrides?.marketFish || defaults.fish, shrimp: overrides?.marketShrimp || defaults.shrimp };
    const sectionTitle = titleMode === "global-presence" ? snapshot.globalPresence : snapshot.title;
    const sectionRef = useRef<HTMLElement>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);
    const applyOverviewCameraRef = useRef<((animate: boolean) => void) | null>(null);
    const activeIsoRef = useRef<string | null>(null);
    const [isMapReady, setIsMapReady] = useState(false);
    const [mapError, setMapError] = useState<string | null>(null);
    const focusMarketRef = useRef<((country: CountryItem | null, options?: { openModal?: boolean }) => void) | null>(null);
    const previewMarketRef = useRef<((country: CountryItem | null) => void) | null>(null);
    const mapErrorsRef = useRef(content.home.map.errors);
    const geoJsonCacheRef = useRef<GeoJSON.FeatureCollection | null>(null);
    const onGeoJsonReadyRef = useRef<((data: GeoJSON.FeatureCollection) => void) | null>(null);

    const applyActiveCountry = (country: CountryItem | null): void => {
        const map = mapRef.current;

        activeIsoRef.current = country?.iso ?? null;

        if (!map) {
            return;
        }

        const activeFilter = buildActiveCountryFilter(country?.highlightIso ?? null);

        if (map.getLayer(COUNTRY_ACTIVE_FILL_LAYER)) {
            map.setFilter(COUNTRY_ACTIVE_FILL_LAYER, activeFilter as unknown as maplibregl.FilterSpecification);
        }

        if (map.getLayer(COUNTRY_ACTIVE_STROKE_LAYER)) {
            map.setFilter(COUNTRY_ACTIVE_STROKE_LAYER, activeFilter as unknown as maplibregl.FilterSpecification);
        }
    };

    const previewMarket = (country: CountryItem | null): void => {
        applyActiveCountry(country);
    };

    const focusMarket = (country: CountryItem | null): void => {
        if (!country) {
            previewMarket(null);
            return;
        }

        router.push(country.productHref);
    };

    useEffect(() => {
        focusMarketRef.current = focusMarket;
        previewMarketRef.current = previewMarket;
    });

    useMapScrollAnimations({ sectionRef, isMapReady, applyOverviewCameraRef, activeIsoRef });

    useEffect(() => {
        mapErrorsRef.current = content.home.map.errors;
    }, [content.home.map.errors]);

    useEffect(() => {
        let cancelled = false;
        loadCountriesGeoJson()
            .then((data) => {
                if (cancelled) return;
                geoJsonCacheRef.current = data;
                const apply = onGeoJsonReadyRef.current;
                if (apply) apply(data);
            })
            .catch(() => {
                if (!cancelled) setMapError(mapErrorsRef.current.dataUnavailable);
            });
        return () => { cancelled = true; };
    }, []);

    useMapInitialization({
        mapContainerRef,
        mapRef,
        applyOverviewCameraRef,
        onGeoJsonReadyRef,
        geoJsonCacheRef,
        focusMarketRef,
        previewMarketRef,
        mapErrorsRef,
        activeIsoRef,
        setMapError,
        setIsMapReady,
    });

    return (
        <section ref={sectionRef} id={id} className={`overflow-hidden bg-white px-6 pt-20 md:px-12 lg:px-20 lg:pt-28 ${titleMode === "snapshot" ? "pb-10" : "pb-16"}`}>
            <div className="mx-auto w-full max-w-[100rem]">
                <div className="mb-10">
                    <h2 data-market-field="marketTitle" className="font-heading text-[clamp(2.2rem,4vw,4.4rem)] font-light leading-[1.02] text-(--brand-blue)">{sectionTitle}</h2>
                    <div className="mt-10 grid grid-cols-1 border-y border-(--brand-blue)/15 sm:grid-cols-3">
                        <div className="flex items-baseline gap-3 py-6 sm:border-r sm:border-(--brand-blue)/15 sm:pr-8">
                            <strong data-market-field="marketEmployeeCount" className="font-heading text-[clamp(2.8rem,5vw,5rem)] font-light leading-none text-(--brand-blue)">{overrides?.marketEmployeeCount ?? 40}</strong>
                            <span data-market-field="marketEmployees" className="map-snapshot-label text-[1.02rem] font-medium uppercase tracking-[0.08em] text-(--brand-ink-muted)">{snapshot.employees}</span>
                        </div>
                        <div className="flex items-baseline gap-3 border-t border-(--brand-blue)/15 py-6 sm:border-r sm:border-t-0 sm:px-8 sm:border-(--brand-blue)/15">
                            <strong className="font-heading text-[clamp(2.8rem,5vw,5rem)] font-light leading-none text-(--brand-blue)">{COUNTRIES.length}</strong>
                            <span data-market-field="marketCountries" className="map-snapshot-label text-[1.02rem] font-medium uppercase tracking-[0.08em] text-(--brand-ink-muted)">{snapshot.countries}</span>
                        </div>
                        <div className="map-joint-venture-stat flex items-center gap-3 border-t border-(--brand-blue)/15 py-6 sm:justify-center sm:border-t-0">
                            <strong data-market-field="marketJointShare" className="shrink-0 font-heading text-[clamp(2.8rem,5vw,5rem)] font-light leading-none text-(--brand-blue)">{overrides?.marketJointShare || "50/50"}</strong>
                            <span className="shrink-0 whitespace-nowrap text-[1.02rem] font-medium leading-snug text-(--brand-ink-muted)"><span data-market-field="marketJointVenture" className="map-snapshot-label uppercase tracking-[0.08em]">{snapshot.jointVenture}</span><br /><span data-market-field="marketPartners">{snapshot.partners}</span></span>
                        </div>
                    </div>
                    <div className="map-species-legend mt-5 flex gap-5 text-[0.82rem] font-medium uppercase text-(--brand-blue)/70 [&_.map-species-icon]:h-[1.32rem] [&_.map-species-icon]:w-[1.47rem]"><span className="inline-flex items-center gap-2"><span aria-hidden="true" className="map-species-icon map-species-icon--fish" /><span data-market-field="marketFish">{snapshot.fish}</span></span><span className="inline-flex items-center gap-2"><span aria-hidden="true" className="map-species-icon map-species-icon--shrimp" /><span data-market-field="marketShrimp">{snapshot.shrimp}</span></span></div>
                </div>

                <div className="flex justify-center">
                    <div className="map-section map-section__map-shell relative aspect-[1401/691] w-[min(110%,79.2rem,calc(100vw_-_1rem))] shrink-0 overflow-hidden bg-white">
                        <div
                            ref={mapContainerRef}
                            className={`absolute inset-0 bg-white transition-opacity duration-500 ${isMapReady ? 'opacity-100' : 'opacity-0'}`}
                        />

                        {mapError ? (
                            <div className="pointer-events-none absolute left-1/2 top-10 z-30 w-[min(32rem,calc(100%-2rem))] -translate-x-1/2 text-center text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-(--brand-blue)/72">
                                {mapError}
                            </div>
                        ) : null}

                        {!mapError && !isMapReady ? (
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,#fff_0%,#f8fafc_100%)]" />
                        ) : null}
                    </div>
                </div>

                <div className="pointer-events-none relative mt-4 flex flex-col items-center gap-5 md:-mt-10 lg:-mt-16 xl:-mt-20">
                    <div className="flex items-center gap-4">
                        <Image src="/images/markets/welfcert.png" width={473} height={662} alt="WelfCert" className="h-16 w-auto sm:h-20" />
                        <Image src="/images/markets/responsible-care.png" width={600} height={400} alt="Responsible Care" className="h-20 w-auto sm:h-24" />
                    </div>
                    <ul className="flex w-full max-w-md justify-center gap-1.5 sm:gap-3">
                        {COUNTRIES.map(country => (
                            <li key={country.iso} className="min-w-0">
                                <Image src={`/images/markets/flags/${country.flag}.svg`} width={36} height={27} alt={country.name} className="h-auto w-9 ring-1 ring-black/5" />
                            </li>
                        ))}
                    </ul>
                </div>

                <nav className="mt-6 grid grid-cols-2 gap-x-5 sm:hidden" aria-label={sectionTitle}>
                    {COUNTRIES.map((country) => (
                        <Link
                            key={country.iso}
                            href={country.productHref}
                            className="map-section__mobile-market flex min-h-12 items-center gap-2 border-b border-(--brand-blue)/15 py-2 text-[0.78rem] font-semibold uppercase text-(--brand-blue)"
                        >
                            <span className="inline-flex w-5 shrink-0 items-center justify-center" aria-hidden="true">
                                <span className={marketIconClass(country)} />
                            </span>
                            <span>{country.name}</span>
                        </Link>
                    ))}
                </nav>

                {titleMode === "snapshot" && (
                    <p className="type-body mt-6 text-center text-(--brand-ink-muted)" data-market-field="marketSummary">{overrides?.marketSummary || content.home.map.parentSummary}</p>
                )}
                {showEnquiry && (
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                        <p className="type-body text-(--brand-blue)">{{ en: "Any questions?", no: "Har du spørsmål?", es: "¿Alguna pregunta?" }[locale]}</p>
                        <a href="mailto:contact@aqua-pharma.com" className="brand-button">
                            <Mail aria-hidden="true" size={16} />
                            <ActionLabel name="contact">{content.home.hero.contact}</ActionLabel>
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
