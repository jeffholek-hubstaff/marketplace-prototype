(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Easy-to-edit color palette.
  const ICON_PALETTE = {
    red: "#ef4444",
    green: "#22c55e",
    blue: "#294dff",
    yellow: "#f59e0b",
    brown: "#8b5a2b",
    black: "#111827",
    orange: "#f97316",
  };

  // Use this list to control distribution order.
  const COLOR_SEQUENCE = ["red", "green", "blue", "yellow", "brown", "black", "orange"];
  const SHAPE_SEQUENCE = ["orbit", "spark", "mountain", "pulse"];

  // Optional: set custom color/shape for any company id or slug.
  // Example:
  // const ICON_OVERRIDES = {
  //   slack: { color: "blue", shape: "orbit" },
  // };
  const ICON_OVERRIDES = {};

  const hashString = (value) => {
    const input = String(value || "");
    let hash = 0;
    for (let index = 0; index < input.length; index += 1) {
      hash = (hash << 5) - hash + input.charCodeAt(index);
      hash |= 0;
    }
    return Math.abs(hash);
  };

  const createSvg = () => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 44 44");
    svg.setAttribute("width", "44");
    svg.setAttribute("height", "44");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    return svg;
  };

  const addCircle = (svg, cx, cy, r, fill) => {
    const node = document.createElementNS(SVG_NS, "circle");
    node.setAttribute("cx", String(cx));
    node.setAttribute("cy", String(cy));
    node.setAttribute("r", String(r));
    node.setAttribute("fill", fill);
    svg.appendChild(node);
    return node;
  };

  const addPath = (svg, d, attrs = {}) => {
    const node = document.createElementNS(SVG_NS, "path");
    node.setAttribute("d", d);
    Object.entries(attrs).forEach(([key, value]) => {
      node.setAttribute(key, value);
    });
    svg.appendChild(node);
    return node;
  };

  const drawOrbit = (svg, color) => {
    addCircle(svg, 22, 22, 22, color);
    addCircle(svg, 22, 22, 10, "rgba(255,255,255,0.2)");
    addPath(svg, "M9 22C9 15.3726 14.3726 10 21 10H35", {
      stroke: "#ffffff",
      "stroke-width": "2.5",
      "stroke-linecap": "round",
      fill: "none",
    });
    addCircle(svg, 34, 10, 3, "#ffffff");
  };

  const drawSpark = (svg, color) => {
    addCircle(svg, 22, 22, 22, color);
    addPath(svg, "M22 8L25.3 17.2L35 22L25.3 26.8L22 36L18.7 26.8L9 22L18.7 17.2Z", {
      fill: "#ffffff",
    });
  };

  const drawMountain = (svg, color) => {
    addCircle(svg, 22, 22, 22, color);
    addPath(svg, "M10 30L18.2 17.5L24.5 24L30 15L35 30H10Z", {
      fill: "#ffffff",
    });
    addPath(svg, "M18.2 17.5L21.2 22.1L24.5 24L22.4 18.8L18.2 17.5Z", {
      fill: "rgba(17,24,39,0.18)",
    });
  };

  const drawPulse = (svg, color) => {
    addCircle(svg, 22, 22, 22, color);
    addPath(svg, "M8 24H14L17 17L22 29L25 22L28 26H36", {
      stroke: "#ffffff",
      "stroke-width": "2.6",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      fill: "none",
    });
  };

  const SHAPE_RENDERERS = {
    orbit: drawOrbit,
    spark: drawSpark,
    mountain: drawMountain,
    pulse: drawPulse,
  };

  const getIconSpec = (companyKey) => {
    const key = String(companyKey || "company").toLowerCase();
    const override = ICON_OVERRIDES[key];
    const hash = hashString(key);
    const colorName =
      override?.color && ICON_PALETTE[override.color]
        ? override.color
        : COLOR_SEQUENCE[hash % COLOR_SEQUENCE.length];
    const shapeName =
      override?.shape && SHAPE_RENDERERS[override.shape]
        ? override.shape
        : SHAPE_SEQUENCE[Math.floor(hash / COLOR_SEQUENCE.length) % SHAPE_SEQUENCE.length];
    return {
      colorName,
      colorValue: ICON_PALETTE[colorName],
      shapeName,
    };
  };

  const createMarketplaceCompanyIcon = (companyKey) => {
    const spec = getIconSpec(companyKey);
    const svg = createSvg();
    const renderShape = SHAPE_RENDERERS[spec.shapeName] || drawOrbit;
    renderShape(svg, spec.colorValue);
    svg.dataset.iconColor = spec.colorName;
    svg.dataset.iconShape = spec.shapeName;
    return svg;
  };

  window.MARKETPLACE_ICON_SYSTEM = {
    palette: ICON_PALETTE,
    colorSequence: COLOR_SEQUENCE,
    shapeSequence: SHAPE_SEQUENCE,
    overrides: ICON_OVERRIDES,
  };
  window.createMarketplaceCompanyIcon = createMarketplaceCompanyIcon;
})();
