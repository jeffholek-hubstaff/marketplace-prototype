(() => {
  const config = {
    maxSparks: 500,
    minStep: 18,
    driftXRange: 24,
    driftYBase: 10,
    driftYRange: 18,
    sizeBase: 4,
    sizeRange: 3,
    durationBase: 500,
    durationRange: 1000,
    extraSparkThreshold: 0.5,
  };

  const canAnimate = () =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const createSpark = (layer, x, y, state) => {
    const spark = document.createElement("span");
    spark.className = "hero-spark";
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;

    const driftX = (Math.random() - 0.5) * state.driftXRange;
    const driftY = -state.driftYBase - Math.random() * state.driftYRange;
    const size = state.sizeBase + Math.random() * state.sizeRange;
    const duration = state.durationBase + Math.random() * state.durationRange;

    spark.style.setProperty("--spark-drift-x", `${driftX}px`);
    spark.style.setProperty("--spark-drift-y", `${driftY}px`);
    spark.style.setProperty("--spark-size", `${size}px`);
    spark.style.setProperty("--spark-duration", `${duration}ms`);

    layer.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), {
      once: true,
    });

    while (layer.childElementCount > state.maxSparks) {
      layer.firstElementChild.remove();
    }
  };

  const bindHeroSparks = (hero, state, layer) => {
    let lastX = -9999;
    let lastY = -9999;
    let queued = null;
    let framePending = false;

    const emitFromQueue = () => {
      framePending = false;
      if (!queued) return;
      const { clientX, clientY } = queued;
      queued = null;

      const rect = hero.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const dx = x - lastX;
      const dy = y - lastY;
      if (dx * dx + dy * dy < state.minStep * state.minStep) return;
      lastX = x;
      lastY = y;

      createSpark(layer, x, y, state);
      if (Math.random() > state.extraSparkThreshold) {
        createSpark(
          layer,
          x + (Math.random() - 0.5) * 8,
          y + (Math.random() - 0.5) * 6,
          state
        );
      }
    };

    hero.addEventListener("pointermove", (event) => {
      queued = event;
      if (!framePending) {
        framePending = true;
        requestAnimationFrame(emitFromQueue);
      }
    });

    hero.addEventListener("pointerleave", () => {
      lastX = -9999;
      lastY = -9999;
      queued = null;
    });
  };

  const initHeroSparks = (heroList) => {
    const state = { ...config };
    if (!canAnimate()) return;

    heroList.forEach((hero) => {
      hero.classList.add("hero--interactive");
      const layer = document.createElement("div");
      layer.className = "hero-spark-layer";
      hero.appendChild(layer);
      bindHeroSparks(hero, state, layer);
    });
  };

  window.addEventListener("DOMContentLoaded", () => {
    const heroes = Array.from(document.querySelectorAll(".hero"));
    if (!heroes.length) return;
    initHeroSparks(heroes);
  });
})();
