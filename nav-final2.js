/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  if (window.__navFinal2Installed) return;
  window.__navFinal2Installed = true;
  function $(id){ return document.getElementById(id); }

  var SETTINGS_LABELS = [
    "Dark / Light Mode","Refresh Data","Hard Refresh","Audit Trail",
    "Admin Command Center","User Management","Set / Change mPIN",
    "Register Phone Biometrics","Pause Auto-Logout","Screensaver",
    "Prism Website","Helpline","Support Email","Logout"
  ];

  function closeSettings(){
    var p = $("nav-final2-settings-panel");
    if (p) p.classList.remove("open");
    var b = $("nav-final2-settings-btn");
    if (b) b.setAttribute("aria-expanded","false");
  }
  window.closeNavSettings = closeSettings;
  window.toggleNavSettings = function(ev){
    if (ev) ev.stopPropagation();
    var p = $("nav-final2-settings-panel");
    if (!p) return;
    var menu = $("mobile-settings-menu");
    if (menu) menu.classList.add("hidden");
    var open = p.classList.toggle("open");
    var b = $("nav-final2-settings-btn");
    if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
  };

  window.__recordPanelOnly = function(message, type){
    if (window.__isSuppressedSyncNotification &&
        window.__isSuppressedSyncNotification(message, type)) return;
    try {
      var key = "prism_notifications_24h";
      var list = [];
      try { list = JSON.parse(localStorage.getItem(key) || "[]"); } catch(e) {}
      if (list.length && list[0].message === String(message) &&
          Date.now() - list[0].timestamp < 2000) return;
      var category = "clinical";
      try {
        if (typeof categorizeNotification === "function") {
          category = categorizeNotification(message, type, "");
        }
      } catch(e) {}
      list.unshift({id:"ntf_"+Date.now()+"_"+Math.random().toString(36).substring(2,6),
        title:"", message:String(message), type:type, category:category,
        timestamp:Date.now(), read:false});
      if (list.length > 150) list.length = 150;
      localStorage.setItem(key, JSON.stringify(list));
      if (typeof updateNotifBadge === "function") updateNotifBadge();
      var panel = $("notif-panel");
      if (panel && !panel.classList.contains("hidden") &&
          typeof renderNotifList === "function") renderNotifList();
    } catch(e) {}
  };

  function buildSettings(topbar){
    var right = topbar.querySelector(".nav-final-right");
    var bellSlot = topbar.querySelector(".nav-final-bell-slot");
    if (!right || $("nav-final2-settings-btn")) return;
    var gear = document.createElement("button");
    gear.type = "button";
    gear.id = "nav-final2-settings-btn";
    gear.className = "nav-final-settings-btn";
    gear.title = "Settings";
    gear.setAttribute("aria-label","Settings");
    gear.setAttribute("aria-haspopup","menu");
    gear.setAttribute("aria-expanded","false");
    gear.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
    gear.addEventListener("click", window.toggleNavSettings);
    if (bellSlot) right.insertBefore(gear, bellSlot);
    else right.appendChild(gear);

    var panel = document.createElement("div");
    panel.id = "nav-final2-settings-panel";
    panel.setAttribute("role","menu");
    panel.setAttribute("aria-label","Settings");
    panel.innerHTML = '<div class="nav-final2-settings-head"><b>Settings</b>' +
      '<button type="button" class="nav-final2-settings-close" aria-label="Close settings" ' +
      'onclick="closeNavSettings()">×</button></div>';
    document.body.appendChild(panel);

    /* Move settings-type items out of the profile menu into Settings. */
    var menu = $("mobile-settings-menu");
    if (menu) {
      var head = menu.querySelector("span");
      if (head && /Account & Quick Settings/.test(head.textContent)) {
        head.textContent = "Account & Modules";
      }
      Array.prototype.slice.call(menu.children).forEach(function(child){
        var text = (child.textContent || "").replace(/\s+/g," ").trim();
        var isDivider = child.tagName === "DIV" && !text;
        if (isDivider) { child.remove(); return; }
        var match = SETTINGS_LABELS.some(function(label){
          return text.indexOf(label) === 0;
        });
        if (!match) return;
        child.querySelectorAll("[onclick]").forEach(function(el){
          el.setAttribute("onclick",
            el.getAttribute("onclick").replace(/toggleMobileSettingsMenu\(\);\s*/g,""));
        });
        if (child.hasAttribute("onclick")) {
          child.setAttribute("onclick",
            child.getAttribute("onclick").replace(/toggleMobileSettingsMenu\(\);\s*/g,""));
        }
        panel.appendChild(child);
      });
      /* Duplicates: Audit Trail + User Management live in Settings only.
         Transfer role-hiding IDs to the Settings copies. */
      var modules = $("nav-final-more-modules");
      if (modules) {
        var dupAudit = modules.querySelector('[data-nav-tab="audit"]');
        if (dupAudit) dupAudit.remove();
        var dupUsers = modules.querySelector("#nav-btn-users");
        if (dupUsers) dupUsers.remove();
      }
      var sAudit = $("settings-btn-audit");
      if (sAudit) sAudit.id = "nav-btn-audit";
      var sUsers = $("settings-btn-users");
      if (sUsers) sUsers.id = "nav-btn-users";
      if (typeof applyRolePermissions === "function") {
        try { applyRolePermissions(); } catch(e) {}
      }
    }

    panel.addEventListener("click", function(ev){
      var item = ev.target.closest ? ev.target.closest("button,a") : null;
      if (!item || item.classList.contains("nav-final2-settings-close")) return;
      var oc = item.getAttribute("onclick") || "";
      var keepOpen = item.id === "settings-auto-logout-btn" ||
        item.id === "screensaver-idle-badge" || oc.indexOf("toggleDarkMode") >= 0;
      if (!keepOpen) setTimeout(closeSettings, 0);
    });
    document.addEventListener("click", function(ev){
      var p = $("nav-final2-settings-panel");
      if (!p || !p.classList.contains("open")) return;
      if (p.contains(ev.target)) return;
      if (ev.target.closest && ev.target.closest("#nav-final2-settings-btn")) return;
      closeSettings();
    });
    document.addEventListener("keydown", function(ev){
      if (ev.key === "Escape") closeSettings();
    });
    if (window.lucide) { try { lucide.createIcons({root: panel}); } catch(e) {} }
  }

  function buildLogo(topbar){
    var brand = topbar.querySelector(".nav-final-brand");
    if (!brand || brand.querySelector(".nav-final-clinic-logo")) return;
    brand.innerHTML = '<img class="nav-final-clinic-logo" alt="Prism Physiotherapy" ' +
      'src="data:image/webp;base64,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">';
  }

  function buildMobileSearch(){
    var sheet = $("mobile-more-sheet");
    var mobileSearch = document.querySelector(".nav-final-mobile-search");
    if (!sheet || !mobileSearch || $("nav-final2-search-overlay")) return;
    var overlay = document.createElement("div");
    overlay.id = "nav-final2-search-overlay";
    overlay.innerHTML = '<div class="nav-final2-search-sheet">' +
      '<div class="nav-final2-search-head"><b>Search Patient</b>' +
      '<button type="button" class="nav-final2-settings-close" aria-label="Close search" ' +
      'onclick="closeMobilePatientSearch()">×</button></div></div>';
    overlay.querySelector(".nav-final2-search-sheet").appendChild(mobileSearch);
    document.body.appendChild(overlay);
    overlay.addEventListener("click", function(ev){
      if (ev.target === overlay) window.closeMobilePatientSearch();
    });
    var results = $("nav-patient-search-results-mobile");
    if (results) results.addEventListener("mousedown", function(){
      setTimeout(window.closeMobilePatientSearch, 50);
    });
    var input = $("nav-patient-search-mobile");
    if (input) input.addEventListener("keydown", function(ev){
      if (ev.key === "Enter") setTimeout(window.closeMobilePatientSearch, 50);
      if (ev.key === "Escape") window.closeMobilePatientSearch();
    });

    var grid = sheet.querySelector("div.grid") || sheet.children[2];
    if (grid && !$("more-sheet-search-patient")) {
      var tile = document.createElement("button");
      tile.type = "button";
      tile.id = "more-sheet-search-patient";
      tile.className = "more-sheet-item col-span-2";
      tile.setAttribute("onclick","closeMobileMoreSheet(); openMobilePatientSearch();");
      tile.innerHTML = '<div style="background:#0d9488"><span style="font-size:18px">⌕</span></div>' +
        '<div><div>Search Patient</div><div>Search by name, ID or phone</div></div>';
      grid.insertBefore(tile, grid.firstChild);
    }
  }
  window.openMobilePatientSearch = function(){
    var o = $("nav-final2-search-overlay");
    if (!o) return;
    o.classList.add("open");
    var input = $("nav-patient-search-mobile");
    if (input) {
      input.focus();
      input.dispatchEvent(new Event("input", {bubbles:true}));
    }
  };
  window.closeMobilePatientSearch = function(){
    var o = $("nav-final2-search-overlay");
    if (o) o.classList.remove("open");
  };

  /* Default page after login/refresh: Enroll Patient. Screensaver unlock
     does not call unlockApp, so it returns to the previous screen. */
  function installDefaultPage(){
    if (typeof window.unlockApp !== "function" || window.__navFinal2UnlockWrapped) return;
    var original = window.unlockApp;
    var landed = false;
    window.unlockApp = function(){
      var out = original.apply(this, arguments);
      if (!landed) {
        landed = true;
        if (typeof window.switchTab === "function") {
          try { window.switchTab("enroll"); } catch(e) {}
        }
      }
      return out;
    };
    window.__navFinal2UnlockWrapped = true;
  }

  function init(){
    var topbar = $("nav-final-topbar");
    if (topbar) { buildLogo(topbar); buildSettings(topbar); }
    buildMobileSearch();
    installDefaultPage();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
