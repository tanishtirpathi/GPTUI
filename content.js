(() => {
  const ROOT_CLASS = "cgpt-night-sky-theme";
  const STAR_LAYER_ID = "cgpt-night-sky-stars";

  const applyTheme = () => {
    document.documentElement.classList.add(ROOT_CLASS);

    if (!document.getElementById(STAR_LAYER_ID)) {
      const starLayer = document.createElement("div");
      starLayer.id = STAR_LAYER_ID;
      starLayer.setAttribute("aria-hidden", "true");
      document.body.appendChild(starLayer);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTheme, { once: true });
  } else {
    applyTheme();
  }

  const observer = new MutationObserver(() => {
    if (!document.documentElement.classList.contains(ROOT_CLASS)) {
      document.documentElement.classList.add(ROOT_CLASS);
    }

    if (!document.getElementById(STAR_LAYER_ID) && document.body) {
      const starLayer = document.createElement("div");
      starLayer.id = STAR_LAYER_ID;
      starLayer.setAttribute("aria-hidden", "true");
      document.body.appendChild(starLayer);
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
