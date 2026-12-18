(() => {
  "use strict";
  const picker = document.getElementById("page-language");
  if (!picker) return;
  const storageKey = "christmas-memories-website-language";
  const current = document.documentElement.dataset.locale;
  const routes = new Map(Array.from(picker.options, (option) => [option.value, option.dataset.url]));
  const go = (code, replace = false) => {
    if (!routes.has(code)) return;
    const url = new URL(routes.get(code), location.href);
    if (location.hash === "#features" && document.getElementById("features")) url.hash = "#features";
    if (replace) location.replace(url.href);
    else location.assign(url.href);
  };
  const remember = (code) => {
    try { localStorage.setItem(storageKey, code); } catch (_) {}
  };
  // Backward compatibility with links from the previous bilingual site.
  if (location.hash === "#zh") {
    remember("zh-Hans");
    if (current !== "zh-Hans") { go("zh-Hans", true); return; }
  }
  if (current === "en-US") {
    let preferred;
    try { preferred = localStorage.getItem(storageKey); } catch (_) {}
    if (preferred && preferred !== current && routes.has(preferred)) {
      go(preferred, true);
      return;
    }
  }
  // Reset cached form state on browser Back/Forward, including when the page is restored.
  addEventListener("pageshow", () => { picker.value = current; });
  picker.value = current;
  picker.addEventListener("change", () => { remember(picker.value); go(picker.value); });
  picker.closest(".language-picker").hidden = false;
})();
