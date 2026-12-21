/* סיתות אתרים - תנועה עדינה: הופעה בגלילה, כניסת הפתיח, ריחוף הטלפונים */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("mo");
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  function init() {
  var hero = document.querySelector("#main.band, header.art-h");

  /* שאר העמוד: עולה בעדינות כשמגיעים אליו בגלילה */
  var sel = [
    ".band h2", ".band .lead", ".card", ".step", ".trades li", ".promise", ".plan",
    ".tc", "details", ".tldr", ".tip", ".endcta", ".toc", ".more", ".vs > *", ".grid > *", ".ctas"
  ].join(",");
  var all = document.querySelectorAll(sel), items = [];
  for (var j = 0; j < all.length; j++) {
    var el = all[j];
    if (hero && hero.contains(el)) continue;
    if (el.closest("footer, header.nav")) continue;
    if (el.parentElement.closest(".mo-r")) continue;
    el.classList.add("mo-r");
    items.push(el);
  }
  /* מדרג קטן בין אחים באותה שורה */
  items.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("mo-r"); });
    var k = sibs.indexOf(el);
    if (k > 0) el.style.transitionDelay = Math.min(k, 5) * 90 + "ms";
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      t.classList.add("in");
      io.unobserve(t);
      /* אחרי ההופעה, הריחוף בעכבר מגיב מיד */
      setTimeout(function () { t.style.transitionDelay = ""; }, 1400);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });

  window.addEventListener("beforeprint", function () { items.forEach(function (el) { el.classList.add("in"); }); });
  }
})();
