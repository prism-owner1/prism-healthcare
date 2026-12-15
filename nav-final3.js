/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  if (window.__navFinal3Installed) return;
  window.__navFinal3Installed = true;
  function $(id){ return document.getElementById(id); }

  var GEAR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ' +
    'stroke="#4f46e5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

  function openSettingsFromProfile(ev){
    /* stopPropagation: the NavFinal2 outside-click handler would otherwise
       close the panel again on the same click bubbling to document. */
    if (ev) ev.stopPropagation();
    var menu = $("mobile-settings-menu");
    if (menu) menu.classList.add("hidden");
    var profileBtn = $("mobile-settings-btn");
    if (profileBtn) profileBtn.setAttribute("aria-expanded", "false");
    var panel = $("nav-final2-settings-panel");
    if (panel) panel.classList.add("open");
    var item = $("nav-final3-settings-item");
    if (item) item.setAttribute("aria-expanded", "true");
  }
  window.openNavSettingsFromProfile = openSettingsFromProfile;

  function init(){
    /* 1) Remove standalone Settings gear from top bar. */
    var gear = $("nav-final2-settings-btn");
    if (gear) gear.remove();

    /* 2) Add Settings item inside Administrator profile menu, after the
       module items (Registry / Patient Records / Exercises / Finance). */
    var modules = $("nav-final-more-modules");
    if (!modules || $("nav-final3-settings-item")) return;
    var item = document.createElement("button");
    item.type = "button";
    item.id = "nav-final3-settings-item";
    item.className = "nav-final-menu-item";
    item.setAttribute("aria-haspopup", "menu");
    item.setAttribute("aria-expanded", "false");
    item.innerHTML =
      '<span class="nav-final-menu-ico" style="background:#e0e7ff">' + GEAR_SVG + '</span>' +
      '<span>Settings<small>Theme, refresh, mPIN, logout</small></span>';
    item.addEventListener("click", openSettingsFromProfile);
    var divider = modules.querySelector(".menu-div");
    if (divider) modules.insertBefore(item, divider);
    else modules.appendChild(item);

    /* Keep aria-expanded in sync however the panel closes (X / outside /
       Escape / item action), via the panel's open class. */
    var panel = $("nav-final2-settings-panel");
    if (panel && window.MutationObserver) {
      new MutationObserver(function(){
        item.setAttribute("aria-expanded",
          panel.classList.contains("open") ? "true" : "false");
      }).observe(panel, {attributes: true, attributeFilter: ["class"]});
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
