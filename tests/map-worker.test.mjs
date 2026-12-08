import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { OVERVIEW_BOUNDS, projectOverviewPoint, projectOverviewGeometry } from "../src/components/home/map/overviewProjection.ts";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");

test("overview keeps land and marker locations on the same projection", () => {
    const point = [23.7, 38];
    const [longitude, latitude] = projectOverviewPoint(point);
    assert.ok(latitude > 0 && latitude < point[1]);
    const south = projectOverviewPoint([-73, -41.5]);
    assert.ok(south[1] > -41.5 && south[1] < 0);
    const polygon = { type: "Polygon", coordinates: [[point, [24, 38], [24, 39], point]] };
    const ring = projectOverviewGeometry(polygon).coordinates[0];
    assert.deepEqual(ring[0], [longitude, latitude]);
    assert.deepEqual(ring[0], ring.at(-1));
});

test("overview landmarks retain the reference composition from the Arctic to Cape Horn", () => {
    const plane = (point) => {
        const [x, lat] = projectOverviewPoint(point);
        return [x, Math.asinh(Math.tan(lat * Math.PI / 180))];
    };
    const [[west, south], [east, north]] = OVERVIEW_BOUNDS.map(plane);
    for (const [landmark, coords, x, y] of [
        ["western US/Canada border", [-123, 49], 0.12, 0.34],
        ["southern Greenland", [-44, 60], 0.35, 0.25],
        ["southern Africa", [20, -35], 0.53, 0.84],
        ["Cape Horn", [-67, -56], 0.28, 0.99],
        ["Tasmania", [147, -43], 0.89, 0.90],
    ]) {
        const [sx, sy] = plane(coords);
        assert.ok(Math.abs((sx - west) / (east - west) - x) < 0.02, landmark + " longitude");
        assert.ok(Math.abs((north - sy) / (north - south) - y) < 0.02, landmark + " latitude");
    }
});

test("the two halves of Far East Russia meet on the Asia side of the map", () => {
    const world = JSON.parse(read("public/data/map-world.geojson"));
    const russia = world.features.find(f => f.properties.ISO_A3 === "RUS");
    const pieces = projectOverviewGeometry(russia.geometry).coordinates;
    assert.ok(pieces.every(([ring]) => ring.every(([lon]) => lon > 0)));
    assert.ok(pieces.some(([ring]) => ring.some(([lon]) => lon > 179)));
});

test("MapLibre uses the first-party worker before creating the map", () => {
    const constants = read("src/components/home/map/mapConstants.ts");
    const initialization = read("src/components/home/map/useMapInitialization.ts");
    const worker = read("public/maplibre-gl-worker.mjs");
    const packageJson = JSON.parse(read("package.json"));
    const version = packageJson.dependencies["maplibre-gl"].replace(/^[^\d]*/, "");

    assert.match(constants, /MAPLIBRE_WORKER_URL = '\/maplibre-gl-worker\.mjs'/);
    assert.ok(
        initialization.indexOf("maplibregl.setWorkerUrl(MAPLIBRE_WORKER_URL)") < initialization.indexOf("new maplibregl.Map"),
        "the worker URL must be configured before MapLibre creates a map"
    );
    assert.match(worker, new RegExp(`v${version.replaceAll(".", "\\.")}`));
});

test("market coverage is a map layer below the country fills", () => {
    const initialization = read("src/components/home/map/useMapInitialization.ts");
    const coverage = initialization.indexOf("id: 'market-coverage-circles'");
    const countryFill = initialization.indexOf("id: COUNTRY_BASE_FILL_LAYER");

    assert.ok(coverage >= 0 && coverage < countryFill, "coverage must be added before country fills");
    assert.match(initialization, /'circle-radius': coverageRadius\(container.clientWidth\)/);
    assert.doesNotMatch(initialization, /typeElement\.textContent = country\.aquacultureLabel/);
});

test("the local basemap includes the world, not just Aqua Pharma markets", () => {
    const world = JSON.parse(read("public/data/map-world.geojson"));
    const countries = new Set(world.features.map(({ properties }) => properties.ISO_A3));
    assert.ok(countries.size > 150);
    for (const country of ["CHL", "GRC", "IDN", "AUS", "GRL", "USA", "JPN"]) {
        assert.ok(countries.has(country), country);
    }
});
