/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  if (window.__navFinal7Installed) return;
  window.__navFinal7Installed = true;

  /* Fallback icons: only for <i data-lucide> that Lucide did not convert
     (live app converts them to SVG; this keeps tiles visible regardless).
     Scoped to profile menu, Settings panel and mobile More sheet only —
     navigation bars stay text-only. */
  var P = {
    "moon":'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    "sun":'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    "refresh-cw":'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
    "rotate-ccw":'<path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 3v6h6"/>',
    "shield-check":'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    "shield":'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
    "user-cog":'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.8-3.2 3.4-5 6.5-5 1.2 0 2.3.3 3.3.8"/><circle cx="18" cy="17" r="2.2"/><path d="M18 12.8v1.6M18 19.6v1.6M13.8 17h1.6M20.6 17h1.6"/>',
    "grid-3x3":'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
    "fingerprint":'<path d="M6 18v-6a6 6 0 0 1 12 0v3"/><path d="M9 21v-9a3 3 0 0 1 6 0v4"/><path d="M12 21v-6"/>',
    "pause":'<path d="M9 5v14M15 5v14"/>',
    "sparkles":'<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    "globe":'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
    "external-link":'<path d="M14 4h6v6"/><path d="M20 4L11 13"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>',
    "phone-call":'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    "mail":'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    "log-out":'<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    "credit-card":'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
    "users":'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 6M18.5 15.4c1.4.8 2.3 2.3 2.7 4.6"/>',
    "dumbbell":'<path d="M7 8v8M17 8v8M4 10v4M20 10v4M7 12h10"/>',
    "clipboard-list":'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9.5 10h5M9.5 14h5"/>',
    "wallet":'<path d="M4 7a2 2 0 0 1 2-2h12v3"/><path d="M4 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H6a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14" r="1"/>',
    "x":'<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function fillFallbackIcons(){
    document.querySelectorAll(
      "#mobile-settings-menu i[data-lucide]," +
      "#nav-final2-settings-panel i[data-lucide]," +
      "#mobile-more-sheet i[data-lucide]"
    ).forEach(function(el){
      var name = el.getAttribute("data-lucide");
      if (!P[name]) return;
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      if (el.className) svg.setAttribute("class", el.className);
      svg.innerHTML = P[name];
      el.replaceWith(svg);
    });
  }
  function init(){
    setTimeout(fillFallbackIcons, 700);
    setTimeout(fillFallbackIcons, 1900);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
