(() => {
  const ROOT_CLASS = "cgpt-night-sky-theme";
  const STAR_LAYER_ID = "cgpt-night-sky-stars";
  const STORAGE_KEY = "nightSkyThemeEnabled";

  let observer;

  const ensureStarLayer = () => {
    if (!document.body) {
      return;
    }

    if (!document.getElementById(STAR_LAYER_ID)) {
      const starLayer = document.createElement("div");
      starLayer.id = STAR_LAYER_ID;
      starLayer.setAttribute("aria-hidden", "true");
      document.body.appendChild(starLayer);
    }
  };

  const removeStarLayer = () => {
    const existing = document.getElementById(STAR_LAYER_ID);
    if (existing) {
      existing.remove();
    }
  };

  const startObserver = () => {
    if (observer) {
      return;
    }

    observer = new MutationObserver(() => {
      if (!document.documentElement.classList.contains(ROOT_CLASS)) {
        document.documentElement.classList.add(ROOT_CLASS);
      }
      ensureStarLayer();
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  };

  const stopObserver = () => {
    if (observer) {
      observer.disconnect();
      observer = undefined;
    }
  };

  const setThemeEnabled = (enabled) => {
    if (enabled) {
      document.documentElement.classList.add(ROOT_CLASS);
      ensureStarLayer();
      startObserver();
      return;
    }

    stopObserver();
    document.documentElement.classList.remove(ROOT_CLASS);
    removeStarLayer();
  };

  const initFromStorage = () => {
    chrome.storage.sync.get({ [STORAGE_KEY]: true }, (result) => {
      setThemeEnabled(Boolean(result[STORAGE_KEY]));
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFromStorage, { once: true });
  } else {
    initFromStorage();
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "sync" || !changes[STORAGE_KEY]) {
      return;
    }

    setThemeEnabled(Boolean(changes[STORAGE_KEY].newValue));
  });
})();
