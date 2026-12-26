(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("blog-theme");

  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  function flipTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("blog-theme", next);
  }

  toggle?.addEventListener("click", flipTheme);

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target?.tagName === "INPUT" || e.target?.tagName === "TEXTAREA") return;
    if (e.key.toLowerCase() === "t") flipTheme();
  });
})();
