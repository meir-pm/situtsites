/* סיתות אתרים - כפתור וואטסאפ צף, מול כפתור הנגישות */
(function () {
  var PHONE = "972506868361";
  var MSG = "היי, הגעתי מהאתר של סיתות אתרים ואשמח לשמוע פרטים";
  var css = document.createElement("style");
  css.textContent =
    "#wa-btn{position:fixed;right:16px;bottom:16px;z-index:1000;width:56px;height:56px;border-radius:50%;border:3px solid #fff;background:#25D366;color:#fff;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.35);text-decoration:none!important;outline:none!important}" +
    "#wa-btn:hover{background:#1EBE5A}" +
    "#wa-btn:focus-visible{outline:3px solid #FFC20E!important;outline-offset:3px}" +
    "#wa-btn svg{width:30px;height:30px;fill:#fff!important}" +
    "@media (max-width:700px){footer.band{padding-bottom:96px!important}}" +
    "@media (max-width:700px){#wa-btn{width:48px;height:48px;bottom:12px;right:12px}#wa-btn svg{width:26px;height:26px}}" +
    "@media print{#wa-btn{display:none!important}}";
  document.head.appendChild(css);
  var a = document.createElement("a");
  a.id = "wa-btn";
  a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(MSG);
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", "שליחת הודעת וואטסאפ אלינו (נפתח בחלון חדש)");
  a.title = "וואטסאפ";
  a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.94 12.94 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.8c-2 0-3.94-.54-5.64-1.55l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.76 10.76 0 0 1 5.24 16c0-5.96 4.85-10.8 10.8-10.8 5.95 0 10.76 4.84 10.76 10.8 0 5.96-4.82 10.8-10.76 10.8zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.6-1.91-1.8-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.11 1.32 3.33.16.21 2.27 3.47 5.5 4.87.77.33 1.37.53 1.84.68.77.25 1.47.21 2.03.13.62-.09 1.92-.79 2.19-1.55.27-.76.27-1.42.19-1.55-.08-.14-.29-.22-.61-.38z"/></svg>';
  document.body.appendChild(a);
})();
