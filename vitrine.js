(function () {
  var btn = document.getElementById("vitrine-menu-btn");
  var menu = document.getElementById("vitrine-menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var opening = menu.hasAttribute("hidden");
      if (opening) menu.removeAttribute("hidden"); else menu.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", String(opening));
    });
  }
  var stage = document.querySelector("[data-vitrine-pages]");
  if (stage) {
    var sheets = stage.querySelectorAll(".vitrine-issue-page");
    var prev = document.getElementById("vitrine-prev");
    var next = document.getElementById("vitrine-next");
    var counter = document.getElementById("vitrine-counter");
    var current = 0;
    var go = function (i) {
      if (i < 0 || i >= sheets.length || i === current) return;
      sheets[current].setAttribute("hidden", "");
      sheets[i].removeAttribute("hidden");
      current = i;
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === sheets.length - 1;
      if (counter) counter.textContent = (i + 1) + " / " + sheets.length;
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    if (prev) prev.addEventListener("click", function () { go(current - 1); });
    if (next) next.addEventListener("click", function () { go(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (e.target && /input|textarea/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(current + 1);
      if (e.key === "ArrowLeft") go(current - 1);
    });
    var x0 = null, y0 = 0;
    stage.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  if (document.getElementById("vitrine-search") && window.PagefindUI) {
    var ui = new window.PagefindUI({ element: "#vitrine-search", showImages: false, showSubResults: true });
    var q = new URLSearchParams(location.search).get("q");
    if (q) ui.triggerSearch(q);
  }
})();
