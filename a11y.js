/* סיתות אתרים - תפריט נגישות קל, בלי שירות חיצוני */
(function () {
  var KEY = "situt-a11y";
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var root = document.documentElement;

  var css = document.createElement("style");
  css.textContent =
    "html.a11y-contrast body,html.a11y-contrast .band,html.a11y-contrast .blue,html.a11y-contrast .con,html.a11y-contrast .card,html.a11y-contrast .plan{background:#000!important;color:#fff!important}" +
    "html.a11y-contrast *{color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}" +
    "html.a11y-contrast a,html.a11y-contrast a *{color:#FFE45C!important}" +
    "html.a11y-contrast .btn,html.a11y-contrast button,html.a11y-contrast input,html.a11y-contrast select,html.a11y-contrast textarea{background:#000!important}" +
    "html.a11y-links a{text-decoration:underline!important;outline:2px dashed currentColor;outline-offset:2px}" +
    "html.a11y-font body,html.a11y-font body *{font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em}" +
    "html.a11y-still *,html.a11y-still *::before,html.a11y-still *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}" +
    "html.a11y-cursor,html.a11y-cursor *{cursor:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M4 2l26 14-12 3-6 12z' fill='black' stroke='white' stroke-width='2'/%3E%3C/svg%3E\") 4 2,auto!important}" +
    "#a11y-btn{position:fixed;left:16px;bottom:16px;z-index:1000;width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:#1E1E1E;color:#FFC20E;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.35)}" +
    "#a11y-btn:focus-visible,#a11y-panel button:focus-visible,#a11y-panel a:focus-visible{outline:3px solid #FFC20E;outline-offset:3px}" +
    "#a11y-panel{position:fixed;left:16px;bottom:84px;z-index:1000;width:min(300px,calc(100vw - 32px));max-height:calc(100vh - 110px);overflow:auto;background:#fff;color:#1E1E1E;border-radius:4px;border-top:8px solid #9E3B22;box-shadow:0 18px 40px rgba(0,0,0,.35);padding:16px;font:16px/1.4 Arial,sans-serif}" +
    "#a11y-panel h2{font:800 20px Arial,sans-serif;margin:0 0 12px;color:#9E3B22}" +
    "#a11y-panel .row{display:flex;gap:8px;margin-bottom:8px}" +
    "#a11y-panel button{flex:1;min-height:44px;border:2px solid #1E1E1E;background:#fff;color:#1E1E1E;border-radius:2px;font:700 15px Arial,sans-serif;cursor:pointer;padding:6px 10px;text-align:center}" +
    "#a11y-panel button[aria-pressed=true]{background:#FFC20E}" +
    "#a11y-panel .full{display:block;width:100%;margin-bottom:8px}" +
    "#a11y-panel a{display:block;margin-top:10px;color:#9E3B22;font-weight:700}" +
    "html.a11y-contrast #a11y-panel,html.a11y-contrast #a11y-panel *{background:#000!important}" +
    "@media (max-width:700px){#a11y-panel{bottom:72px;left:12px}#a11y-btn{width:48px;height:48px;bottom:12px;left:12px}#a11y-btn svg{width:26px;height:26px}}" +
    "@media print{#a11y-btn,#a11y-panel{display:none!important}}";
  document.head.appendChild(css);

  var toggles = [
    ["contrast", "ניגודיות גבוהה"],
    ["links", "הדגשת קישורים"],
    ["font", "גופן קריא"],
    ["still", "עצירת אנימציות"],
    ["cursor", "סמן עכבר גדול"]
  ];

  function apply() {
    var z = state.zoom || 0;
    document.body.style.zoom = z ? String(1 + z * 0.125) : "";
    toggles.forEach(function (t) { root.classList.toggle("a11y-" + t[0], !!state[t[0]]); });
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    if (panel) {
      panel.querySelectorAll("[data-t]").forEach(function (b) {
        b.setAttribute("aria-pressed", state[b.dataset.t] ? "true" : "false");
      });
      zoomOut.textContent = "גודל טקסט: " + (100 + (state.zoom || 0) * 12.5) + "%";
    }
  }

  var btn = document.createElement("button");
  btn.id = "a11y-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "תפריט נגישות");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "a11y-panel");
  btn.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 8.5l8 1.5 8-1.5M12 10v5m0 0l-4 6m4-6l4 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var panel = document.createElement("div");
  panel.id = "a11y-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "תפריט נגישות");
  panel.hidden = true;
  var html = '<h2>נגישות</h2><p id="a11y-size" class="full" style="margin:0 0 8px;font-weight:700"></p>' +
    '<div class="row"><button type="button" data-z="1" aria-label="הגדלת טקסט">א+ הגדלה</button><button type="button" data-z="-1" aria-label="הקטנת טקסט">א- הקטנה</button></div>';
  toggles.forEach(function (t) { html += '<button type="button" class="full" data-t="' + t[0] + '" aria-pressed="false">' + t[1] + "</button>"; });
  html += '<button type="button" class="full" data-reset="1">איפוס הגדרות</button><a href="accessibility.html">הצהרת נגישות</a>';
  panel.innerHTML = html;
  var zoomOut = panel.querySelector("#a11y-size");

  function open(v) {
    panel.hidden = !v;
    btn.setAttribute("aria-expanded", v ? "true" : "false");
    if (v) panel.querySelector("button").focus();
  }
  btn.addEventListener("click", function () { open(panel.hidden); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); }
  });
  panel.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.z) state.zoom = Math.max(0, Math.min(4, (state.zoom || 0) + Number(b.dataset.z)));
    else if (b.dataset.t) state[b.dataset.t] = !state[b.dataset.t];
    else if (b.dataset.reset) state = {};
    apply();
  });

  document.body.appendChild(btn);
  document.body.appendChild(panel);
  apply();
})();
