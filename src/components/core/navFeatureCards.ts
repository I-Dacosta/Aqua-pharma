import type { NavigationLink, NavigationSection } from "@/i18n/site-content";

type NavFeatureCard = NavigationLink & {
    image: string;
    items: NavigationLink[];
};

const featureImages: Record<string, string> = {
    "/concepts/fish": "/images/bath-treatments.jpg",
    "/concepts/shrimp": "/images/wp/products/water-chapter-seatru.jpg",
    "/systems-services#dosing-systems": "/images/wp/products/dosing-chapter-technical.jpg",
    "/systems-services#on-site-support": "/images/wp/products/dosing-chapter-servicing.jpg",
    "/rd#seatru-research-facilities": "/images/wp/media/seatru.jpg",
    "/rd#trial-research-pictures": "/images/wp/pioneering/titrations.jpg",
};

export function getNavFeatureCards(section: NavigationSection): NavFeatureCard[] {
    if (section.groups?.length) {
        return section.groups.map(group => ({
            name: group.title,
            href: group.href,
            image: featureImages[group.href],
            items: [...group.items, ...(group.footerItems ?? [])],
        }));
    }

    // In flat menus a featured link starts a column, followed by its related links.
    const cards: NavFeatureCard[] = [];
    for (const item of section.items ?? []) {
        const image = featureImages[item.href];
        if (image) {
            cards.push({ ...item, image, items: [] });
        } else {
            const current = cards.at(-1);
            if (!current) return [];
            current.items.push(item);
        }
    }
    return cards;
}
