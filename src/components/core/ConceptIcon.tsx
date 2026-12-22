export function ConceptIcon({ href, light = false }: { href: string; light?: boolean }) {
    const icon = href === "/concepts/fish" ? "map-species-icon--fish" : href === "/concepts/shrimp" ? "map-species-icon--shrimp" : null;
    if (!icon) return null;
    return <span aria-hidden="true" className={`map-species-icon ${icon} ${light ? "brightness-0 invert" : ""}`} />;
}
