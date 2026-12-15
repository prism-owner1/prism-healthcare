/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  if (window.__navFinal4Installed) return;
  window.__navFinal4Installed = true;

  var manualNav = false;
  document.addEventListener("click", function(ev){
    if (ev.target && ev.target.closest &&
        ev.target.closest('.nav-final-pill,.mobile-nav-btn,.nav-btn,[onclick*="switchTab"]')) {
      manualNav = true;
    }
  }, true);

  function landEnroll(){
    if (typeof window.switchTab === "function") {
      try { window.switchTab("enroll"); } catch(e) {}
    }
  }

  /* NAVFINAL4: wrap unlockApp NOW, synchronously. This script sits at the
     end of <body>, so it executes before DOMContentLoaded fires and before
     the app's auto-unlock handler (refresh path) calls unlockApp. The old
     NavFinal2 wrapper was installed inside DOMContentLoaded, which runs
     after auto-unlock, so refresh stayed on Overview. */
  if (typeof window.unlockApp === "function" && !window.__navFinal4UnlockWrapped) {
    var original = window.unlockApp;
    window.unlockApp = function(){
      var out = original.apply(this, arguments);
      landEnroll();
      return out;
    };
    window.__navFinal4UnlockWrapped = true;
  }

  /* Fallback only: if the app somehow unlocked before this script ran and
     the user has not manually navigated yet, land on Enroll Patient.
     Manual navigation always wins. */
  function fallback(){
    try {
      if (manualNav) return;
      if (localStorage.getItem("prism_unlocked") !== "1") return;
      var root = document.getElementById("app-root");
      if (!root || root.classList.contains("hidden")) return;
      var enroll = document.getElementById("tab-enroll");
      if (enroll && enroll.classList.contains("section-hidden")) landEnroll();
    } catch(e) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){
      setTimeout(fallback, 0);
      setTimeout(fallback, 600);
    });
  } else {
    setTimeout(fallback, 0);
  }
})();
