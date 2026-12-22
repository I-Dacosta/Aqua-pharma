import { releases } from "../lib/press";

export type SitePage = { slug: string; title: string; path: string; hint: string };
export const mainPages: SitePage[] = [
    ["homepage-copy", "Home", "/", "Hero, markets, solutions and news"],
    ["about-page", "About Us", "/about", "Mission, global presence and team"],
    ["concepts-page", "Aquaculture Health Concepts", "/concepts", "Fish and shrimp platforms"],
    ["fish-page", "Fish – Parasite Control", "/concepts/fish", "Treatments, video and support"],
    ["shrimp-page", "Shrimp – Pond Health", "/concepts/shrimp", "Pond health and field support"],
    ["systems-page", "Systems & Services", "/systems-services", "Equipment and protocols"],
    ["rd-page", "R&D", "/rd", "Research facilities and trials"],
    ["contact-page", "Contact", "/contact", "Regional experts and enquiries"],
    ["events-news-copy", "Events & News", "/about#events-news", "Shared news headings"],
].map(([slug, title, path, hint]) => ({ slug, title, path, hint }));

export const secondaryPages: SitePage[] = [
    ["team-page", "Team", "/about/team"],
    ["media-page", "Media", "/about/media"],
    ["pioneering-page", "Pioneering", "/about/pioneering"],
    ["sustainability-page", "Sustainability", "/sustainability"],
    ["press-page", "Press", "/press"],
    ["cookies-page", "Cookie settings", "/cookies"],
    ["bath-product", "Bath treatments", "/products/bath-treatments"],
    ["water-product", "Water conditioning & oxygenation", "/products/water-conditioning-oxygenation"],
    ["dosing-product", "Dosing units & services", "/products/dosing-units-services"],
    ...releases.map((r) => ["release-" + r.slug.slice(0, 28), r.title, "/press/" + r.slug]),
].map(([slug, title, path]) => ({ slug, title, path, hint: path }));
export const sitePages = [...mainPages, ...secondaryPages.filter(page => page.slug !== "team-page")];
export const bridgeField = {
    name: "visualPreviewBridge",
    type: "ui" as const,
    admin: { components: { Field: "/payload/admin/VisualPreviewBridge#VisualPreviewBridge" } },
};
