import { useEffect, type RefObject } from 'react';
import * as maplibregl from 'maplibre-gl';
import { OVERVIEW_BOUNDS, projectOverviewGeometry, projectOverviewPoint } from './overviewProjection';
import {
    ACTIVE_FILL,
    BASE_FILL,
    BASE_LINE,
    COUNTRIES,
    COUNTRY_ACTIVE_FILL_LAYER,
    COUNTRY_ACTIVE_STROKE_LAYER,
    COUNTRY_BASE_FILL_LAYER,
    COUNTRY_BASE_STROKE_LAYER,
    COUNTRY_FILL_LAYER,
    COUNTRY_SOURCE_ID,
    COUNTRY_STROKE_LAYER,
    INITIAL_CENTER,
    MAP_STYLE,
    MAPLIBRE_WORKER_URL,
    MARKET_FILL,
    OVERVIEW_BEARING,
    OVERVIEW_PITCH,
    type CountryItem,
    type MapLayerDefinition
} from './mapConstants';
import {
    browserSupportsWebGL,
    buildActiveCountryFilter,
    buildCountryFilter,
    getOverviewZoom
} from './mapHelpers';

type MapErrors = {
    unsupportedBrowser: string;
    startupFailed: string;
    dataUnavailable: string;
    loadFailed: string;
};

type FocusOptions = { openModal?: boolean };
type FocusFn = (country: CountryItem | null, options?: FocusOptions) => void;
type PreviewFn = (country: CountryItem | null) => void;

// MapLibre clamps zoom-based paint stops at zero on phone-sized world views.
// Size zones against the overview itself so Chile stays fully in frame.
const coverageRadius = (width: number): maplibregl.ExpressionSpecification =>
    ['*', ['get', 'scale'], width * 0.039];

type UseMapInitializationParams = {
    mapContainerRef: RefObject<HTMLDivElement | null>;
    mapRef: RefObject<maplibregl.Map | null>;
    applyOverviewCameraRef: RefObject<((animate: boolean) => void) | null>;
    onGeoJsonReadyRef: RefObject<((data: GeoJSON.FeatureCollection) => void) | null>;
    geoJsonCacheRef: RefObject<GeoJSON.FeatureCollection | null>;
    focusMarketRef: RefObject<FocusFn | null>;
    previewMarketRef: RefObject<PreviewFn | null>;
    mapErrorsRef: RefObject<MapErrors>;
    activeIsoRef: RefObject<string | null>;
    setMapError: (value: string | null) => void;
    setIsMapReady: (value: boolean) => void;
};

export function useMapInitialization(params: UseMapInitializationParams) {
    const {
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
        setIsMapReady
    } = params;

    useEffect(() => {
        const container = mapContainerRef.current;
        if (!container) {
            return;
        }

        let isDisposed = false;
        const initialZoom = getOverviewZoom(container);

        if (!browserSupportsWebGL()) {
            queueMicrotask(() => {
                if (!isDisposed) setMapError(mapErrorsRef.current.unsupportedBrowser);
            });
            return () => { isDisposed = true; };
        }

        let map: maplibregl.Map;

        try {
            maplibregl.setWorkerUrl(MAPLIBRE_WORKER_URL);
            map = new maplibregl.Map({
                container,
                style: MAP_STYLE,
                center: projectOverviewPoint(INITIAL_CENTER),
                zoom: initialZoom,
                pitch: OVERVIEW_PITCH,
                bearing: OVERVIEW_BEARING,
                attributionControl: false,
                dragRotate: false,
                pitchWithRotate: false,
                renderWorldCopies: false,
                // The overview must be allowed to fit inside the canvas without repeating the world.
                transformConstrain: (center, zoom) => ({ center, zoom: Math.max(-2, Math.min(zoom, 5.4)) }),
                minZoom: -2,
                maxZoom: 5.4
            });
        } catch {
            queueMicrotask(() => {
                if (!isDisposed) {
                    setMapError(mapErrorsRef.current.startupFailed);
                }
            });
            return;
        }

        mapRef.current = map;
        // Keep the initial camera flat even if MapLibre restores a previous view.
        map.setPitch(0);
        map.setBearing(0);

        map.dragPan.disable();
        map.dragRotate.disable();
        map.scrollZoom.disable();
        map.boxZoom.disable();
        map.doubleClickZoom.disable();
        map.keyboard.disable();
        map.touchZoomRotate.disable();

        const applyOverviewCamera = (animate: boolean) => {
            const overviewContainer = mapContainerRef.current;

            if (!overviewContainer) {
                return;
            }

            const [southwest, northeast] = OVERVIEW_BOUNDS;
            const fitted = map.cameraForBounds([projectOverviewPoint(southwest), projectOverviewPoint(northeast)]);
            const cameraOptions = {
                ...fitted,
                pitch: OVERVIEW_PITCH,
                bearing: OVERVIEW_BEARING,
                essential: false
            } as const;
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            if (animate) {
                map.easeTo({
                    ...cameraOptions,
                    duration: reduceMotion ? 0 : 860,
                    easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
                });

                return;
            }

            map.jumpTo(cameraOptions);
        };

        applyOverviewCameraRef.current = applyOverviewCamera;

        let handleMapClick: ((e: maplibregl.MapMouseEvent) => void) | null = null;
        let countryMarkers: maplibregl.Marker[] = [];

        const clearCountryMarkers = () => {
            countryMarkers.forEach((marker) => marker.remove());
            countryMarkers = [];
        };

        const applyGeoJsonToMap = (data: GeoJSON.FeatureCollection) => {
            if (isDisposed || !mapRef.current) return;

            const filteredFeatures = data.features.filter((feature) => {
                const props = feature.properties as Record<string, unknown> | null;
                if (!props) return true;
                const iso = props['adm0_a3'] || props['ADM0_A3'] || props['ISO_A3'] || props['iso_a3'] || null;
                const name = props['ADMIN'] || props['admin'] || props['name_en'] || props['NAME_EN'] || props['NAME'] || props['name'] || null;
                return iso !== 'ATA' && name !== 'Antarctica';
            });

            const styledData: GeoJSON.FeatureCollection = {
                ...data,
                features: filteredFeatures.map((feature) => ({
                    ...feature,
                    geometry: projectOverviewGeometry(feature.geometry),
                    properties: {
                        ...feature.properties,
                        aquaColor: MARKET_FILL,
                        aquaHeight: 180000
                    }
                }))
            };

            if (!map.getSource(COUNTRY_SOURCE_ID)) {
                map.addSource(COUNTRY_SOURCE_ID, {
                    type: 'geojson',
                    data: styledData,
                    tolerance: 0
                });
            } else {
                const source = map.getSource(COUNTRY_SOURCE_ID) as maplibregl.GeoJSONSource;
                source.setData(styledData);
            }

            const highlightedIsos = COUNTRIES
                .map((country) => country.highlightIso)
                .filter((iso): iso is string => Boolean(iso));
            const countryFilter = buildCountryFilter(highlightedIsos);

            if (!map.getSource('market-coverage')) {
                map.addSource('market-coverage', {
                    type: 'geojson',
                    data: {
                        type: 'FeatureCollection',
                        features: COUNTRIES.map((country) => ({
                            type: 'Feature',
                            properties: { scale: country.iso === 'CHL' ? 1.35 : country.iso === 'AUS' ? 1.05 : 1 },
                            geometry: { type: 'Point', coordinates: projectOverviewPoint(country.markerCoordinates) }
                        }))
                    }
                });
            }
            if (!map.getLayer('market-coverage-circles')) {
                map.addLayer({
                    id: 'market-coverage-circles',
                    type: 'circle',
                    source: 'market-coverage',
                    paint: {
                        'circle-color': '#6dc6e0',
                        'circle-opacity': 0.42,
                        'circle-radius': coverageRadius(container.clientWidth)
                    }
                });
            }

            if (!map.getLayer(COUNTRY_BASE_FILL_LAYER)) {
                const baseFillLayer = {
                    id: COUNTRY_BASE_FILL_LAYER,
                    type: 'fill',
                    source: COUNTRY_SOURCE_ID,
                    paint: {
                        'fill-color': BASE_FILL,
                        'fill-opacity': 1
                    }
                } as unknown as MapLayerDefinition;

                map.addLayer(baseFillLayer);
            }

            if (!map.getLayer(COUNTRY_BASE_STROKE_LAYER)) {
                const baseStrokeLayer = {
                    id: COUNTRY_BASE_STROKE_LAYER,
                    type: 'line',
                    source: COUNTRY_SOURCE_ID,
                    paint: {
                        'line-color': BASE_LINE,
                        'line-width': 1,
                        'line-opacity': 0.9
                    }
                } as unknown as MapLayerDefinition;

                map.addLayer(baseStrokeLayer);
            }

            if (!map.getLayer(COUNTRY_FILL_LAYER)) {
                const fillLayer = {
                    id: COUNTRY_FILL_LAYER,
                    type: 'fill',
                    source: COUNTRY_SOURCE_ID,
                    filter: countryFilter,
                    paint: {
                        'fill-color': MARKET_FILL,
                        'fill-opacity': 0.68
                    }
                } as unknown as MapLayerDefinition;

                map.addLayer(fillLayer);
            }

            if (!map.getLayer(COUNTRY_STROKE_LAYER)) {
                const strokeLayer = {
                    id: COUNTRY_STROKE_LAYER,
                    type: 'line',
                    source: COUNTRY_SOURCE_ID,
                    filter: countryFilter,
                    paint: {
                        'line-color': BASE_LINE,
                        'line-width': 1.1,
                        'line-opacity': 1
                    }
                } as unknown as MapLayerDefinition;

                map.addLayer(strokeLayer);
            }

            if (!map.getLayer(COUNTRY_ACTIVE_FILL_LAYER)) {
                const activeFillLayer = {
                    id: COUNTRY_ACTIVE_FILL_LAYER,
                    type: 'fill',
                    source: COUNTRY_SOURCE_ID,
                    filter: buildActiveCountryFilter(activeIsoRef.current),
                    paint: {
                        'fill-color': ACTIVE_FILL,
                        'fill-opacity': 0.68
                    }
                } as unknown as MapLayerDefinition;

                map.addLayer(activeFillLayer);
            }

            if (!map.getLayer(COUNTRY_ACTIVE_STROKE_LAYER)) {
                const activeStrokeLayer = {
                    id: COUNTRY_ACTIVE_STROKE_LAYER,
                    type: 'line',
                    source: COUNTRY_SOURCE_ID,
                    filter: buildActiveCountryFilter(activeIsoRef.current),
                    paint: {
                        'line-color': BASE_LINE,
                        'line-width': 2.2,
                        'line-opacity': 1
                    }
                } as unknown as MapLayerDefinition;

                map.addLayer(activeStrokeLayer);
            }

            const handleCountryClick = (e: maplibregl.MapMouseEvent & { features?: maplibregl.MapGeoJSONFeature[] }) => {
                const feature = e.features?.[0];
                if (!feature) return;

                const props = feature.properties as Record<string, string>;
                const clickedIso =
                    props['adm0_a3'] ||
                    props['ADM0_A3'] ||
                    props['ISO_A3'] ||
                    props['iso_a3'] ||
                    null;

                if (!clickedIso) return;

                const market = COUNTRIES.find(
                    (c) => c.highlightIso === clickedIso || c.iso === clickedIso
                );

                if (market) {
                    focusMarketRef.current?.(market, { openModal: true });
                }
            };

            map.on('click', COUNTRY_FILL_LAYER, handleCountryClick);

            const hoverState = { iso: null as string | null };

            const getIsoFromFeature = (feature: maplibregl.MapGeoJSONFeature): string | null => {
                const p = feature.properties as Record<string, string>;
                return p['adm0_a3'] || p['ADM0_A3'] || p['ISO_A3'] || p['iso_a3'] || null;
            };

            map.on('mousemove', COUNTRY_FILL_LAYER, (e) => {
                const iso = e.features?.[0] ? getIsoFromFeature(e.features[0]) : null;
                if (iso !== hoverState.iso) {
                    hoverState.iso = iso;
                    map.getCanvas().style.cursor = iso ? 'pointer' : '';
                    const market = COUNTRIES.find((country) => country.highlightIso === iso || country.iso === iso) ?? null;
                    previewMarketRef.current?.(market);
                }
            });

            map.on('mouseleave', COUNTRY_FILL_LAYER, () => {
                if (hoverState.iso !== null) {
                    hoverState.iso = null;
                    map.getCanvas().style.cursor = '';
                    previewMarketRef.current?.(null);
                }
            });

            clearCountryMarkers();
            COUNTRIES.forEach((country) => {
                const markerLabelAlign = country.markerLabelAlign ?? 'right';
                const markerElement = document.createElement('button');
                markerElement.type = 'button';
                markerElement.className = `map-section__country-marker map-section__country-marker--${markerLabelAlign} map-section__country-marker--${country.iso.toLowerCase()}`;
                markerElement.setAttribute('aria-label', `${country.name}: ${country.aquacultureLabel}`);

                const symbolElement = document.createElement('span');
                symbolElement.className = 'map-section__country-marker-symbol';
                symbolElement.setAttribute('aria-hidden', 'true');

                const species = country.aquacultureLabel === 'Fish'
                    ? ['fish']
                    : country.aquacultureLabel === 'Shrimp'
                        ? ['shrimp']
                        : ['fish', 'shrimp'];

                if (species.length > 1) {
                    symbolElement.classList.add('map-section__country-marker-symbol--mixed');
                }

                species.forEach((name) => {
                    const icon = document.createElement('span');
                    icon.className = `map-species-icon map-species-icon--${name}`;
                    symbolElement.append(icon);
                });

                const copyElement = document.createElement('span');
                copyElement.className = 'map-section__country-marker-copy';

                const nameElement = document.createElement('span');
                nameElement.className = 'map-section__country-marker-name';
                nameElement.textContent = country.name;

                copyElement.append(nameElement);
                markerElement.append(symbolElement, copyElement);

                markerElement.addEventListener('mouseenter', () => previewMarketRef.current?.(country));
                markerElement.addEventListener('mouseleave', () => previewMarketRef.current?.(null));
                markerElement.addEventListener('focus', () => previewMarketRef.current?.(country));
                markerElement.addEventListener('blur', () => previewMarketRef.current?.(null));
                markerElement.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    focusMarketRef.current?.(country, { openModal: true });
                });

                const marker = new maplibregl.Marker({ element: markerElement, anchor: 'center' })
                    .setLngLat(projectOverviewPoint(country.markerCoordinates))
                    .addTo(map);

                countryMarkers.push(marker);
            });

            handleMapClick = (e) => {
                let features: maplibregl.MapGeoJSONFeature[] = [];
                try {
                    features = map.queryRenderedFeatures(e.point, { layers: [COUNTRY_FILL_LAYER] });
                } catch {
                    return;
                }
                if (features.length > 0) return;
                previewMarketRef.current?.(null);
            };

            map.on('click', handleMapClick);

            if (!isDisposed) {
                setMapError(null);
                setIsMapReady(true);

            }
        };

        map.on('load', () => {
            onGeoJsonReadyRef.current = (data) => {
                onGeoJsonReadyRef.current = null;
                applyGeoJsonToMap(data);
                if (!isDisposed) {
                    applyOverviewCamera(false);
                }
            };
            if (geoJsonCacheRef.current) {
                onGeoJsonReadyRef.current(geoJsonCacheRef.current);
            }
        });

        const handleResize = () => {
            if (!mapRef.current || !mapContainerRef.current) {
                return;
            }

            map.resize();
            if (map.getLayer('market-coverage-circles')) {
                map.setPaintProperty('market-coverage-circles', 'circle-radius', coverageRadius(container.clientWidth));
            }

            applyOverviewCamera(false);
        };

        const resizeObserver = typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(handleResize)
            : null;

        resizeObserver?.observe(container);

        window.addEventListener('resize', handleResize);

        map.on('error', (event) => {
            if (!isDisposed) {
                setIsMapReady(false);
                setMapError(
                    event?.error?.message?.includes('WebGL')
                        ? mapErrorsRef.current.unsupportedBrowser
                        : mapErrorsRef.current.loadFailed
                );
            }
        });

        return () => {
            isDisposed = true;
            onGeoJsonReadyRef.current = null;
            resizeObserver?.disconnect();
            window.removeEventListener('resize', handleResize);
            applyOverviewCameraRef.current = null;
            clearCountryMarkers();
            try {
                if (handleMapClick) {
                    map.off('click', handleMapClick);
                }
            } catch {
                // ignore
            }
            map.remove();
            mapRef.current = null;
        };
    }, [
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
        setIsMapReady
    ]);
}
