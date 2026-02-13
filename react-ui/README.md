# React UI Components

This folder contains a standalone React + TypeScript implementation for marketplace cards.

## Components

- `FeaturedAppCard`
- `AppCard`
- `MarketplaceList` (minimal list with no filters, tags, categories, or regions)

## Usage

```tsx
import { MarketplaceList } from "./react-ui/src/MarketplaceList";
import type { MarketplaceApp } from "./react-ui/src/types";

const apps: MarketplaceApp[] = [
  { id: "slack", name: "Slack", description: "Team messaging", href: "/apps/slack" },
];

export function Page() {
  return <MarketplaceList apps={apps} featuredIds={["slack"]} />;
}
```
