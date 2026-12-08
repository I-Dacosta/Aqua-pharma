const RADIANS = Math.PI / 180;
const CENTRAL_MERIDIAN = 11;
export const OVERVIEW_BOUNDS = [[CENTRAL_MERIDIAN - 180, -57], [CENTRAL_MERIDIAN + 180, 84]] as const;

// Miller cylindrical spaces parallels more evenly toward the Arctic. Encode its
// projected Y as a MapLibre latitude so land, hit areas and markers stay aligned.
export function projectOverviewPoint([longitude, latitude]: readonly number[]): [number, number] {
    const millerY = Math.asinh(Math.tan(0.8 * latitude * RADIANS)) / 0.8;
    return [longitude - CENTRAL_MERIDIAN, Math.atan(Math.sinh(millerY)) / RADIANS];
}

function projectPolygon(rings: GeoJSON.Position[][]) {
    // Natural Earth splits Far East Russia and Pacific islands at 180 degrees.
    // Place whole offshore pieces on their side of the overview's Bering Strait cut.
    const shift = rings[0].every(([lon]) => lon <= CENTRAL_MERIDIAN - 180) ? 360 : 0;
    return rings.map(ring => ring.map(([lon, lat]) => projectOverviewPoint([lon + shift, lat])));
}

export function projectOverviewGeometry(geometry: GeoJSON.Geometry): GeoJSON.Geometry {
    if (geometry.type === 'Polygon') {
        return { ...geometry, coordinates: projectPolygon(geometry.coordinates) };
    }
    if (geometry.type === 'MultiPolygon') {
        return { ...geometry, coordinates: geometry.coordinates.map(projectPolygon) };
    }
    return geometry;
}
