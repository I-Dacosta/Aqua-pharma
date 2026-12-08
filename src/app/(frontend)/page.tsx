import { Navbar } from "@/components/core/Navbar";
import { Hero } from "@/components/home/Hero";
import { News } from "@/components/home/News";
import { MapSection } from "@/components/home/MapSection";
import { QuickNavBlocks } from "@/components/home/QuickNavBlocks";
import { Footer } from "@/components/core/Footer";
import { getRequestLocale } from "@/i18n/request";
import { getHomepageCopy, getNewsContent } from "@/lib/events-content";

export const metadata = {
	title: "Aqua Pharma | Aquaculture Health Concepts",
	description:
		"Aquaculture health concepts for fish parasite control and shrimp pond health, supported by dosing systems, services and applied research.",
};

export default async function Home() {
	const today = new Date().toISOString().slice(0, 10);
	const locale = await getRequestLocale();
	const [news, homepage] = await Promise.all([getNewsContent(locale), getHomepageCopy(locale)]);
	return (
		<main className="min-h-screen bg-(--brand-paper) text-(--brand-dark)">
			<Navbar />
			<Hero mission={homepage.heroMission} introduction={homepage.heroIntroduction} image={homepage.heroImage} />
			<MapSection id="markets-snapshot" overrides={homepage} />
			<QuickNavBlocks overrides={homepage} />
			<News today={today} data={news} />
			<Footer />
		</main>
	);
}
