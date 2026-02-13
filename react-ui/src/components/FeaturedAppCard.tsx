import type { MarketplaceApp } from "../types";
import { AppCardBase } from "./AppCardBase";

type FeaturedAppCardProps = {
  app: MarketplaceApp;
};

export function FeaturedAppCard({ app }: FeaturedAppCardProps) {
  return <AppCardBase app={app} className="market-card--featured" headingLevel="h3" />;
}
