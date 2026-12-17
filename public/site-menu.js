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
