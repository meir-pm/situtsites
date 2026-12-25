/* סיתות אתרים - תנועה עדינה בעיצוב "גלריה": יום הופך לערב, תמונות נחשפות בגלילה, תזוזה קלה בתוך המסגרת */
(function () {
  var root = document.documentElement;
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("mo");
  document.addEventListener("DOMContentLoaded", function () {
    var frames = [].slice.call(document.querySelectorAll(".fr"));

    /* יום לערב: פעם אחת, אחרי ששתי התמונות נטענו והבית על המסך */
    var dusk = document.querySelector(".dusk");
    if (dusk) {
      var imgs = [].slice.call(dusk.querySelectorAll("img"));
      var ready = Promise.all(imgs.map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; }));
      var see = new IntersectionObserver(function (es) {
        if (!es.some(function (e) { return e.isIntersecting; })) return;
        see.disconnect();
        ready.then(function () { setTimeout(function () { dusk.classList.add("eve"); }, 1300); });
      }, { threshold: 0.35 });
      see.observe(dusk);
    }

    /* חשיפה בגלילה, עם השהיה קטנה בין פריטים באותה שורה */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".works figure:not(:first-child),.sec h2,.two>div,.steps li,.trades li,.sec>.go").forEach(function (el) {
      var i = [].indexOf.call(el.parentElement.children, el);
      if (el.matches("figure")) i -= 1;
      if (el.matches("figure,li")) el.style.setProperty("--d", Math.min(i, 4) * 0.12 + "s");
      el.classList.add("rv");
      io.observe(el);
    });

    /* התמונה זזה מעט בתוך המסגרת לפי הגלילה */
    var busy = false;
    function shift() {
      busy = false;
      var h = innerHeight;
      frames.forEach(function (f) {
        var r = f.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        var k = (r.top + r.height / 2 - h / 2) / (h / 2 + r.height / 2);
        f.style.setProperty("--y", (Math.max(-1, Math.min(1, k)) * -4.5).toFixed(2) + "%");
      });
    }
    function ask() { if (!busy) { busy = true; requestAnimationFrame(shift); } }
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    shift();
  });
})();
