/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  if (window.__navFinal5Installed) return;
  window.__navFinal5Installed = true;

  function removeMenuIcons(){
    /* Top pill menu: drop the glyph span, keep the label text. */
    document.querySelectorAll(".nav-final-pill > span[aria-hidden='true']")
      .forEach(function(el){ el.remove(); });
    /* NavFinal7: profile menu, Settings panel and mobile More sheet
       keep their colourful icon tiles (previous design). Only the
       navigation bars are text-only. */
    /* NavFinal7-MobileOld: mobile bottom navigation keeps its icons
       (previous design: icon above label, active pill). Only the top
       pill navigation stays text-only. */
  }

  function init(){
    removeMenuIcons();
    /* Lucide may swap <i> for <svg> after load; clean again. */
    setTimeout(removeMenuIcons, 600);
    setTimeout(removeMenuIcons, 1800);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
