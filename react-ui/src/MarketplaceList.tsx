import { AppCard } from "./components/AppCard";
import { FeaturedAppCard } from "./components/FeaturedAppCard";
import type { MarketplaceApp } from "./types";
import "./components/cards.css";

type MarketplaceListProps = {
  apps: MarketplaceApp[];
  featuredIds?: string[];
};

export function MarketplaceList({
  apps,
  featuredIds = apps.slice(0, 3).map((app) => app.id),
}: MarketplaceListProps) {
  const featuredSet = new Set(featuredIds);
  const featuredApps = apps.filter((app) => featuredSet.has(app.id)).slice(0, 3);

  return (
    <div className="market-list">
      <section className="market-list__section" aria-labelledby="featured-apps-heading">
        <h2 id="featured-apps-heading" className="market-list__title">
          Featured apps
        </h2>
        <div className="market-list__grid">
          {featuredApps.map((app) => (
            <FeaturedAppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      <section className="market-list__section" aria-labelledby="all-apps-heading">
        <h2 id="all-apps-heading" className="market-list__title">
          All apps
        </h2>
        <div className="market-list__grid">
          {apps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>
    </div>
  );
}

const sampleApps: MarketplaceApp[] = [
  {
    id: "slack",
    name: "Slack",
    description:
      "Slack keeps conversations, updates, and team coordination in one place so work moves faster.",
    href: "#",
  },
  {
    id: "jira",
    name: "Jira",
    description:
      "Jira helps teams plan and track issues across projects with clear workflows and visibility.",
    href: "#",
  },
  {
    id: "asana",
    name: "Asana",
    description:
      "Asana organizes project execution with tasks, ownership, due dates, and progress tracking.",
    href: "#",
  },
  {
    id: "wise",
    name: "Wise",
    description:
      "Wise supports global payments with multi-currency business accounts and transparent transfer costs.",
    href: "#",
  },
];

export function MarketplaceListExample() {
  return <MarketplaceList apps={sampleApps} featuredIds={["slack", "jira", "asana"]} />;
}
