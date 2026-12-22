// Copies the current page copy from the source files into the Payload page
// globals (EN/ES/NO) so editors start from the live wording. A global is only
// written for a language when it has no text there yet, so edits made in the
// admin are never overwritten. Safe to re-run.
// Run: set -a; source .env.local; set +a; PAYLOAD_CONFIG_PATH=src/payload.config.ts pnpm exec payload run scripts/seed-page-content.ts
import { getPayload } from "payload";
import config from "../src/payload.config";
import { locales, type Locale } from "../src/i18n/config";
import { getEditorialPagesContent } from "../src/i18n/editorial-pages";
import { getSiteContent } from "../src/i18n/site-content";
import { getArchitecturePages } from "../src/data/architecture-pages";
import { systemsCopy } from "../src/data/concept-ui";
import { conceptsHub } from "../src/data/concepts-hub";
import { contactPageCopy } from "../src/data/contact-page";
import { architectureToGlobal, type PageGlobalSlug } from "../src/lib/page-content";

const rows = (items: string[]) => items.map((text) => ({ text }));

function sourceFor(slug: PageGlobalSlug, locale: Locale): Record<string, unknown> {
    const pages = getArchitecturePages(locale);
    if (slug === "about-page") {
        const { about, team } = getEditorialPagesContent(locale);
        return {
            heroKicker: about.hero.kicker, heroTitle: about.company.title, heroDescription: about.company.bodyPrimary,
            whoWeAre: about.company.bodyPrimary,
            valuesIntro: about.values.intro, valuesBody: about.values.body, valuesAmbition: about.values.ambition, valuesHumanRights: about.values.humanRights,
            certificationsTitle: about.values.certificationsTitle, certificationsBody: about.values.certificationsBody,
            teamKicker: team.intro.kicker, teamTitle: team.intro.title,
        };
    }
    if (slug === "concepts-page") {
        const hub = conceptsHub[locale];
        const [fish, shrimp] = hub.cards;
        return { title: hub.title, lead: hub.subtitle, fishTitle: fish.title, fishDescription: fish.description, fishCta: fish.cta, shrimpTitle: shrimp.title, shrimpDescription: shrimp.description, shrimpCta: shrimp.cta };
    }
    if (slug === "fish-page") return architectureToGlobal(pages.fish);
    if (slug === "shrimp-page") return architectureToGlobal(pages.shrimp);
    if (slug === "rd-page") return architectureToGlobal(pages.rd);
    if (slug === "systems-page") {
        const copy = systemsCopy[locale];
        return {
            title: pages.systems.title, intro: pages.systems.intro,
            units: copy.units.map(({ unit, kind, capacity, notes }) => ({ unit, kind, capacity, notes })),
            highlights: rows(copy.highlights),
            protocolsBody: copy.protocolsBody, onSiteBody: copy.onSiteBody, hseBody: copy.hseBody,
            safetyGuidesIntro: copy.safetyGuidesIntro, safetyGuides: rows(copy.safetyGuides), hseCta: copy.hseCta,
        };
    }
    const site = getSiteContent(locale);
    const contact = contactPageCopy[locale];
    return { title: site.contact.title, description: site.contact.description, localExpertsTitle: contact.localExpertsTitle, localExpertsIntro: contact.localExpertsIntro, hseTitle: contact.hseTitle, hseCta: contact.hseCta };
}

const slugs: PageGlobalSlug[] = ["about-page", "concepts-page", "fish-page", "shrimp-page", "rd-page", "systems-page", "contact-page"];
const payload = await getPayload({ config });

for (const slug of slugs) {
    for (const locale of locales) {
        const current = (await payload.findGlobal({ slug, locale, fallbackLocale: false, depth: 0 })) as unknown as Record<string, unknown>;
        if (typeof current.title === "string" && current.title.trim() || typeof current.heroTitle === "string" && current.heroTitle.trim()) {
            console.log(`skip  ${slug} (${locale}) — already has content`);
            continue;
        }
        await payload.updateGlobal({ slug, locale, data: sourceFor(slug, locale) as never });
        console.log(`added ${slug} (${locale})`);
    }
}

process.exit(0);
