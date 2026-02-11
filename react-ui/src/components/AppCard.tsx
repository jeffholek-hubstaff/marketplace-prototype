import type { MarketplaceApp } from "../types";
import { AppCardBase } from "./AppCardBase";

type AppCardProps = {
  app: MarketplaceApp;
};

export function AppCard({ app }: AppCardProps) {
  return <AppCardBase app={app} className="market-card--default" headingLevel="h3" />;
}
