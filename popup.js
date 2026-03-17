(() => {
  const STORAGE_KEY = "nightSkyThemeEnabled";
  const toggle = document.getElementById("theme-toggle");

  if (!toggle) {
    return;
  }

  chrome.storage.sync.get({ [STORAGE_KEY]: true }, (result) => {
    toggle.checked = Boolean(result[STORAGE_KEY]);
  });

  toggle.addEventListener("change", () => {
    chrome.storage.sync.set({ [STORAGE_KEY]: toggle.checked });
  });
})();
