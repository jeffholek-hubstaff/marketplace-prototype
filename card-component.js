(() => {
  const renderMarketplaceCard = (company, showBadge) => {
    const link = document.createElement("a");
    link.className = "card-link";
    link.href = `company.html?slug=${company.slug || company.id}`;
    link.setAttribute("aria-label", `${company.name} details`);
    link.addEventListener("keydown", (event) => {
      if (event.key === " ") {
        event.preventDefault();
        link.click();
      }
    });

    const card = document.createElement("article");
    card.className = "card" + (showBadge ? " card--badge" : "");

    const header = document.createElement("div");
    header.className = "card__header";

    const img = document.createElement("div");
    img.className = "card__img";
    if (company.logo) {
      img.style.backgroundImage = `url(${company.logo})`;
      img.classList.add("card__img--logo");
    }

    const title = document.createElement("h3");
    title.textContent = company.name;

    header.appendChild(img);
    header.appendChild(title);

    if (showBadge) {
      const badge = document.createElement("img");
      badge.className = "card__badge";
      badge.src =
        "https://www.figma.com/api/mcp/asset/aeec2aef-78bb-4d3f-8299-0fb3741c1d25";
      badge.alt = "";
      header.appendChild(badge);
    }

    const description = document.createElement("p");
    description.textContent = company.description || "";

    const categories = document.createElement("div");
    categories.className = "pill-row";
    company.categories.forEach((category) => {
      const pill = document.createElement("span");
      pill.className = "pill pill--dark";
      pill.textContent = category;
      categories.appendChild(pill);
    });

    const regions = document.createElement("div");
    regions.className = "pill-row";
    company.regions.forEach((region) => {
      const pill = document.createElement("span");
      pill.className = "pill pill--light";
      pill.textContent = region;
      regions.appendChild(pill);
    });

    card.appendChild(header);
    card.appendChild(description);
    card.appendChild(categories);
    card.appendChild(regions);
    link.appendChild(card);
    return link;
  };

  window.renderMarketplaceCard = renderMarketplaceCard;
})();
