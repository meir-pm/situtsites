/* סיתות אתרים - תנועה עדינה בעיצוב "גלריה": תמונות נחשפות בגלילה, תזוזה קלה בתוך המסגרת */
/* התמונה הראשית: אותו חלל מתחלף בין חנות, בית, משרד, מאפייה ואולם ייצור. הכפתורים עובדים תמיד, ההחלפה האוטומטית רק כשמותרת תנועה */
document.addEventListener("DOMContentLoaded", function () {
  var room = document.querySelector(".room");
  if (!room) return;
  var imgs = [].slice.call(room.querySelectorAll("img")), box = document.querySelector(".styles");
  var btns = [].slice.call(box.querySelectorAll("button")), cur = 0, timer = 0, seen = false, root = document.documentElement;
  var auto = !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;

  function show(i) {
    if (i === cur) return;
    imgs.forEach(function (im) { im.classList.remove("old", "wipe"); });
    room.classList.remove("first");
    imgs[cur].classList.remove("cur");
    imgs[cur].classList.add("old");
    imgs[i].classList.add("cur", "wipe");
    btns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });
    cur = i;
  }
  function next() {
    clearTimeout(timer);
    if (!auto || !seen) return;
    timer = setTimeout(function () {
      if (root.classList.contains("a11y-still") || document.hidden) return next();
      var i = (cur + 1) % imgs.length, im = imgs[i];
      (im.decode ? im.decode() : Promise.resolve()).then(function () { if (auto) show(i); }, function () {}).then(next);
    }, 3600);
  }
  btns.forEach(function (b, i) {
    b.addEventListener("click", function () { show(i); if (auto) toggle(false); });
  });
  if (!auto) return;

  var pause = document.createElement("button");
  pause.type = "button";
  pause.className = "pause";
  pause.textContent = "עצירה";
  pause.setAttribute("aria-label", "עצירת החלפת התמונות");
  box.appendChild(pause);
  function toggle(on) {
    auto = on;
    pause.textContent = on ? "עצירה" : "הפעלה";
    pause.setAttribute("aria-label", on ? "עצירת החלפת התמונות" : "הפעלת החלפת התמונות");
    if (on) next(); else clearTimeout(timer);
  }
  pause.addEventListener("click", function () { toggle(!auto); });
  room.classList.add("first");
  new IntersectionObserver(function (es) {
    seen = es[es.length - 1].isIntersecting;
    if (seen) next(); else clearTimeout(timer);
  }, { threshold: 0.3 }).observe(room);
});

(function () {
  var root = document.documentElement;
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("mo");
  document.addEventListener("DOMContentLoaded", function () {
    var frames = [].slice.call(document.querySelectorAll(".fr"));

    /* חשיפה בגלילה, עם השהיה קטנה בין פריטים באותה שורה */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".works figure:not(:first-child),.sec h2,.two>div,.steps li,.trades li,.sec>.go,.band:not(#main,.art-h) h2:not(.two h2),.grid .card,.plan,.li,.tc,.gl li,.cl .card,.pg>div,.ba>div,.tip,.endcta,.phone").forEach(function (el) {
      var i = [].indexOf.call(el.parentElement.children, el);
      if (el.matches("figure")) i -= 1;
      if (el.matches("figure,li,.card,.tc")) el.style.setProperty("--d", Math.min(i, 4) * 0.12 + "s");
      if (el.parentElement.closest(".rv")) return;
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
