(() => {
  const key = "tmw-theme";
  const root = document.documentElement;
  let mode = "system";

  function apply(value) {
    mode = value === "light" || value === "dark" ? value : "system";
    if (mode === "system") delete root.dataset.theme;
    else root.dataset.theme = mode;
  }

  // Apply saved overrides before loading styles; CSS handles live system changes.
  try { apply(localStorage.getItem(key)); } catch { /* Storage can be unavailable. */ }

  document.addEventListener("DOMContentLoaded", () => {
    const appearance = document.querySelector(".theme-menu");
    const syncOptions = () => {
      appearance.querySelector(`input[value="${mode}"]`).checked = true;
    };
    syncOptions();
    appearance.addEventListener("change", (event) => {
      apply(event.target.value);
      try { localStorage.setItem(key, mode); } catch { /* Apply just in this tab. */ }
    });
    window.addEventListener("storage", (event) => {
      if (event.key !== key && event.key !== null) return;
      apply(event.newValue);
      syncOptions();
    });

    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    function setMenu(open) {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    }
    toggle.addEventListener("click", () => {
      setMenu(!menu.classList.contains("open"));
      appearance.open = false;
    });
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    appearance.addEventListener("toggle", () => {
      if (appearance.open) setMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (!appearance.contains(event.target)) appearance.open = false;
      if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (appearance.open) {
        appearance.open = false;
        appearance.querySelector("summary").focus();
      } else if (menu.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  });
})();
