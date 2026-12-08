import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@/payload.config";
import Link from "next/link";
import { PencilLine } from "lucide-react";
import { sitePages } from "../site-pages";

const groups = [
    [
        "Library",
        [
            ["Images", "media"],
            ["Videos", "videos"],
            ["PDF files", "documents"],
        ],
    ],
    ["Events & News", [["Edit stories and events", "events-news"]]],
    ["HSE documents", [["Safety documents", "hse-documents"]]],
    ["Editorial", [["Developer notes", "design-notes"]]],
    ["Admin", [["Users", "users"]]],
] as const;

export async function Dashboard() {
    const payload = await getPayload({ config });
    const { user } = await payload.auth({ headers: await headers() });
    const stories = user
        ? (
              await payload.find({
                  collection: "events-news",
                  depth: 0,
                  pagination: false,
                  select: { title: true },
                  user,
                  overrideAccess: false,
              })
          ).docs
        : [];
    return (
        <section className="ap-dashboard gutter gutter--left gutter--right">
            <header className="ap-dashboard__header">
                <h1>Aqua Pharma website</h1>
                <p>
                    Choose a page and language. Save page changes in the editor; use Publish for event, news and HSE
                    document drafts.
                </p>
                <Link href="/admin/globals/homepage-copy?visualEdit=1" className="ap-dashboard__visual-edit">
                    <PencilLine size={16} />
                    Edit home visually
                </Link>
            </header>
            <h2 className="ap-dashboard__title">Website pages</h2>
            <ul className="ap-dashboard__pages">
                {sitePages.map((page) => (
                    <li className="ap-card" key={page.slug}>
                        <div>
                            <p className="ap-card__title">{page.title}</p>
                            <p className="ap-card__hint">{page.hint}</p>
                        </div>
                        <div className="ap-card__actions">
                            <Link className="ap-button" href={`/admin/globals/${page.slug}?visualEdit=0`}>
                                Edit page
                            </Link>
                            <Link
                                className="ap-button ap-button--primary"
                                href={`/admin/globals/${page.slug}?visualEdit=1`}
                            >
                                <PencilLine size={14} />
                                Edit visually
                            </Link>
                            <Link href={page.path} target="_blank" rel="noreferrer">
                                View on site
                            </Link>
                        </div>
                    </li>
                ))}
                {stories.map((story) => (
                    <li key={"story-" + story.id} className="ap-card">
                        <div>
                            <p className="ap-card__title">{story.title}</p>
                            <p className="ap-card__hint">Event or news story</p>
                        </div>
                        <div className="ap-card__actions">
                            <Link
                                className="ap-button"
                                href={`/admin/collections/events-news/${story.id}?visualEdit=0`}
                            >
                                Edit page
                            </Link>
                            <Link
                                className="ap-button ap-button--primary"
                                href={`/admin/collections/events-news/${story.id}?visualEdit=1`}
                            >
                                <PencilLine size={14} />
                                Edit visually
                            </Link>
                        </div>
                    </li>
                ))}
            </ul>
            <p>
                <Link href="/admin/globals/interface-copy">Shared button labels</Link>
            </p>
            <p>
                External pages:{" "}
                <a href="/privacy" target="_blank" rel="noreferrer">
                    Privacy policy
                </a>{" "}
                ·{" "}
                <a href="/legal-notice" target="_blank" rel="noreferrer">
                    Legal notice
                </a>
            </p>
            {groups.map(([name, links]) => (
                <section key={name}>
                    <h2 className="ap-dashboard__title">{name}</h2>
                    <div className="ap-dashboard__actions">
                        {links.map(([title, slug]) => (
                            <Link className="ap-button" key={slug} href={`/admin/collections/${slug}`}>
                                {title}
                            </Link>
                        ))}
                        {name === "Events & News" && (
                            <Link className="ap-button" href="/admin/collections/events-news/create">
                                Add event or news
                            </Link>
                        )}
                    </div>
                </section>
            ))}
        </section>
    );
}
