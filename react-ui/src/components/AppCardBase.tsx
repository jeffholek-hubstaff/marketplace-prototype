import type { ReactNode } from "react";
import type { MarketplaceApp } from "../types";

type AppCardBaseProps = {
  app: MarketplaceApp;
  className?: string;
  headingLevel?: "h2" | "h3" | "h4";
  children?: ReactNode;
};

const truncate = (value: string, max = 110) =>
  value.length > max ? `${value.slice(0, max).trimEnd()}...` : value;

export function AppCardBase({
  app,
  className = "",
  headingLevel = "h3",
  children,
}: AppCardBaseProps) {
  const HeadingTag = headingLevel;
  const content = (
    <article className={`market-card ${className}`.trim()} aria-labelledby={`app-${app.id}`}>
      <header className="market-card__header">
        {app.logoUrl ? (
          <img className="market-card__logo market-card__logo--image" src={app.logoUrl} alt="" />
        ) : (
          <div className="market-card__logo" aria-hidden="true" />
        )}
        <HeadingTag id={`app-${app.id}`} className="market-card__title">
          {app.name}
        </HeadingTag>
      </header>
      <p className="market-card__description">{truncate(app.description)}</p>
      {children}
    </article>
  );

  if (!app.href) return content;
  return (
    <a className="market-card__link" href={app.href} aria-label={`${app.name} details`}>
      {content}
    </a>
  );
}
