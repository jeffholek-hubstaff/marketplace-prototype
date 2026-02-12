(() => {
  const createCompanyPayload = (company) => {
    const payload = {
      id: company.id || "",
      slug: company.slug || company.id || "",
      name: company.name || "",
      logo: company.logo || "",
      description: company.description || "",
      website: company.website || "",
      categories: Array.isArray(company.categories) ? company.categories : [],
      regions: Array.isArray(company.regions) ? company.regions : [],
    };

    return encodeURIComponent(JSON.stringify(payload));
  };

  const renderMarketplaceCard = (company, showBadge) => {
    const link = document.createElement("a");
    link.className = "card-link";
    link.href = `company.html?slug=${company.slug || company.id}&company=${createCompanyPayload(
      company
    )}`;
    link.setAttribute("aria-label", `${company.name} details`);
    link.addEventListener("keydown", (event) => {
      if (event.key === " ") {
        event.preventDefault();
        link.click();
      }
    });

    const card = document.createElement("article");
    card.className =
      "card " + (showBadge ? "card--featured" : "card--default");

    const header = document.createElement("div");
    header.className = "card__header";

    const img = document.createElement("div");
    img.className = "card__img";
    if (typeof window.createMarketplaceCompanyIcon === "function") {
      const iconKey = company.id || company.slug || company.name;
      img.appendChild(window.createMarketplaceCompanyIcon(iconKey));
    } else {
      img.classList.add("card__img--fallback");
    }

    const title = document.createElement("h3");
    title.textContent = company.name;

    header.appendChild(img);
    header.appendChild(title);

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

    card.appendChild(header);
    card.appendChild(description);
    card.appendChild(categories);
    link.appendChild(card);
    return link;
  };

  window.renderMarketplaceCard = renderMarketplaceCard;
})();
