// Enhancement for the same native disclosure used by server-rendered and client pages.
(function () {
  const menu = () => document.querySelector("details.site-menu[open]");
  const guideMenu = () => document.querySelector("details.guide-nav-dropdown[open]");
  function close(d) {
    d.open = false;
    d.querySelector(":scope > summary")?.focus();
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-menu-close]");
    const d = button?.closest("details.site-menu");
    if (d) close(d);
    const guide = guideMenu();
    if (guide && !guide.contains(event.target)) guide.open = false;
  });
  document.addEventListener("toggle", (event) => {
    const d = event.target;
    if (d.matches?.("details.site-menu") && d.open) {
      const search = document.querySelector("details.site-search[open]");
      if (search) search.open = false;
      d.querySelector(".drawer-close")?.focus();
    }
  }, true);
  document.addEventListener("keydown", (event) => {
    const d = menu();
    if (!d) {
      const guide = guideMenu();
      if (guide && event.key === "Escape") {
        event.preventDefault();
        close(guide);
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      close(d);
    } else if (event.key === "Tab") {
      const items = [...d.querySelectorAll(".menu-panel button, .menu-panel a, .menu-panel summary")].filter(el => el.getClientRects().length && el.checkVisibility?.({checkVisibilityCSS:true}) !== false);
      const first = items[0], last = items[items.length - 1];
      if (!first) return;
      if (!items.includes(document.activeElement) || (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  });
})();

/* Progressive enhancement: all listings remain visible without JavaScript. */
(() => {
  const directory = document.querySelector("[data-business-directory]");
  if (!directory) return;
  const controls = directory.querySelector("[data-business-filter-controls]");
  const search = directory.querySelector("[data-business-search]");
  const city = directory.querySelector("[data-business-city]");
  const category = directory.querySelector("[data-business-category]");
  const count = directory.querySelector("[data-business-count]");
  const empty = directory.querySelector("[data-business-empty]");
  const groups = [...directory.querySelectorAll("[data-business-group]")];
  const normalize = value => value.normalize("NFKC").toLowerCase()
    .replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\s\u200c\u200d\u0640]+/g,"");
  const records = [...directory.querySelectorAll("[data-business-card]")].map(card => ({
    card, text: normalize(card.textContent+" "+card.dataset.cities+" "+card.closest("[data-business-group]").querySelector("h2").textContent),
    cities: card.dataset.cities.split("|"), category: card.dataset.category
  }));
  function filter() {
    const query = normalize(search.value);
    let total = 0;
    for (const record of records) {
      const visible = (!query || record.text.includes(query)) &&
        (!city.value || record.cities.includes(city.value)) &&
        (!category.value || record.category === category.value);
      record.card.hidden = !visible;
      if (visible) total++;
    }
    for(const group of groups) group.hidden = !group.querySelector("[data-business-card]:not([hidden])");
    count.textContent = total.toLocaleString("fa-IR");
    empty.hidden = total !== 0;
  }
  search.addEventListener("input", filter);
  city.addEventListener("change", filter);
  category.addEventListener("change", filter);
  controls.hidden = false;
  filter();
})();
