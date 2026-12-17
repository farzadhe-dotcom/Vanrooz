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
