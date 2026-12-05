// Theme: the chosen value is applied in <head> before paint (localStorage, else prefers-color-scheme).
// This file wires the header toggle and follows system changes until the visitor picks a theme.
(function () {
  var KEY = "theme";
  var meta = document.querySelector('meta[name="theme-color"]');
  var btn = document.getElementById("theme-toggle");

  function apply(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "dark" ? "#141416" : "#FAFAF8");
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  apply(document.documentElement.getAttribute("data-theme") || "light", false);
  if (btn) {
    btn.addEventListener("click", function () {
      apply(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }

  var mq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  if (mq) {
    var onChange = function (e) {
      try { if (localStorage.getItem(KEY)) return; } catch (err) { return; }
      apply(e.matches ? "dark" : "light", false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
})();

// Scroll reveals: elements with .rv fade in, un-blur and rise as they enter the viewport.
// Vanilla IntersectionObserver, no libraries. Content stays visible if JS or the API is missing.
(function () {
  var els = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();
