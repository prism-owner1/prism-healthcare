/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  if (window.__navFinalInstalled) return;
  window.__navFinalInstalled = true;

  function $(id){ return document.getElementById(id); }
  function esc(v){
    return String(v == null ? "" : v).replace(/[&<>\"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function num(v){ var n = Number(v); return isNaN(n) ? 0 : n; }
  function inr(v){ return "₹" + Math.round(num(v)).toLocaleString("en-IN"); }

  var MAIN_TABS = [
    {id:"overview", label:"Overview", icon:"▦"},
    {id:"enroll", label:"Enroll Patient", icon:"＋"},
    {id:"log-session", label:"Log Sessions", icon:"∿"},
    {id:"billing", label:"Billing", icon:"▤", elId:"nav-btn-billing"},
    {id:"inquiry", label:"Inquiries", icon:"✉"}
  ];
  var PROFILE_TABS = [
    {id:"visit-registry", label:"Daily Visit Registry", sub:"Today's visits", icon:"📖", bg:"#ede9fe"},
    {id:"patients", label:"Patient Records", sub:"All patients", icon:"👥", bg:"#dbeafe"},
    {id:"exercises", label:"Exercises", sub:"Exercise plans", icon:"🏋", bg:"#cffafe"},
    {id:"finance", label:"Finance", sub:"Expenditure, commission & saving", icon:"💰", bg:"#dcfce7", elId:"nav-btn-finance"},
    {id:"audit", label:"Audit Trail", sub:"Activity history", icon:"🛡", bg:"#fef3c7", elId:"nav-btn-audit"}
  ];

  function stripSidebarNavIds(){
    var sidebar = $("sidebar");
    if (!sidebar) return;
    sidebar.querySelectorAll(".nav-btn").forEach(function(btn){
      btn.classList.remove("nav-btn", "sidebar-active");
      if (["nav-btn-billing","nav-btn-audit","nav-btn-finance","nav-btn-users"].indexOf(btn.id) >= 0) {
        btn.removeAttribute("id");
      }
    });
  }

  function searchMarkup(mobile){
    var inputId = mobile ? "nav-patient-search-mobile" : "nav-patient-search";
    var resultsId = mobile ? "nav-patient-search-results-mobile" : "nav-patient-search-results";
    return '<span class="nav-final-search-icon">⌕</span>' +
      '<input class="nav-final-search" id="' + inputId + '" type="search" ' +
      'placeholder="Search patient..." autocomplete="off" aria-label="Search patient" ' +
      'aria-expanded="false" aria-controls="' + resultsId + '">' +
      '<div class="nav-final-search-results" id="' + resultsId + '" role="listbox" aria-label="Patient search results"></div>';
  }


  function inlineNavIcons(){
    var paths = {
      "bell":'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
      "layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
      "user-plus":'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M19 8v6M22 11h-6"/>',
      "calendar-plus":'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/>',
      "book-open":'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
      "more-horizontal":'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
    };
    document.querySelectorAll("#notif-bell-btn i[data-lucide], #mobile-bottom-nav i[data-lucide]")
      .forEach(function(icon){
        var name = icon.getAttribute("data-lucide");
        if (!paths[name]) return;
        var span = document.createElement("span");
        span.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" ' +
          'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
          'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
        icon.replaceWith(span.firstChild);
      });
  }

  function buildTopbar(){
    var root = $("app-root");
    var main = root ? root.querySelector(":scope > main") : document.querySelector("main");
    if (!root || !main || $("nav-final-topbar")) return;

    stripSidebarNavIds();

    var topbar = document.createElement("header");
    topbar.id = "nav-final-topbar";
    topbar.className = "nav-final-topbar";
    topbar.innerHTML =
      '<div class="nav-final-inner">' +
        '<div class="nav-final-brand"></div>' +
        '<nav class="nav-final-pill-menu" aria-label="Main menu">' +
          MAIN_TABS.map(function(t){
            return '<button type="button" class="nav-btn nav-final-pill" data-nav-tab="' + t.id + '"' +
              (t.elId ? ' id="' + t.elId + '"' : '') +
              ' onclick="switchTab(\'' + t.id + '\', this)">' +
              '<span aria-hidden="true">' + t.icon + '</span>' + t.label + '</button>';
          }).join("") +
        '</nav>' +
        '<div class="nav-final-right">' +
          '<div class="nav-final-search-wrap">' + searchMarkup(false) + '</div>' +
          '<div class="nav-final-bell-slot"></div>' +
          '<div class="nav-final-profile-slot"></div>' +
        '</div>' +
      '</div>' +
      '<div class="nav-final-mobile-search">' + searchMarkup(true) + '</div>';
    root.insertBefore(topbar, main);

    /* Move the live bell and settings/profile dropdown nodes, preserving
       their IDs, handlers, badge, role hiding and every existing item. */
    var bellBtn = $("notif-bell-btn");
    if (bellBtn && bellBtn.parentElement) {
      topbar.querySelector(".nav-final-bell-slot").appendChild(bellBtn.parentElement);
    }
    var settingsBtn = $("mobile-settings-btn");
    var settingsMenu = $("mobile-settings-menu");
    if (settingsBtn && settingsBtn.parentElement) {
      var wrap = settingsBtn.parentElement;
      wrap.classList.add("nav-final-profile-wrap");
      topbar.querySelector(".nav-final-profile-slot").appendChild(wrap);
      settingsBtn.className = "nav-final-profile";
      settingsBtn.setAttribute("aria-haspopup", "menu");
      settingsBtn.setAttribute("aria-expanded", "false");
      settingsBtn.innerHTML =
        '<span class="nav-final-avatar" id="nav-final-avatar">A</span>' +
        '<span><span class="nav-final-profile-name" id="nav-final-profile-name">Administrator</span><br>' +
        '<span class="nav-final-profile-role" id="nav-final-profile-role">admin</span></span>' +
        '<span class="nav-final-chevron" id="sync-indicator" aria-hidden="true">⌄</span>';
    }
    if (settingsMenu) insertProfileModules(settingsMenu);
    inlineNavIcons();
    wireSearch();
    syncIdentity();
    syncActive();
    if (typeof applyRolePermissions === "function") {
      try { applyRolePermissions(); } catch(e) {}
    }
    syncIdentity();
    syncActive();
  }

  function insertProfileModules(menu){
    if ($("nav-final-more-modules")) return;
    var section = document.createElement("div");
    section.id = "nav-final-more-modules";
    var html = '<div class="nav-final-menu-label">MORE MODULES</div>';
    PROFILE_TABS.forEach(function(t){
      html += '<button type="button" class="nav-final-menu-item" data-nav-tab="' + t.id + '"' +
        (t.elId ? ' id="' + t.elId + '"' : '') +
        ' onclick="toggleMobileSettingsMenu(); switchTab(\'' + t.id + '\');">' +
        '<span class="nav-final-menu-ico" style="background:' + t.bg + '">' + t.icon + '</span>' +
        '<span>' + t.label + '<small>' + t.sub + '</small></span></button>';
    });
    html += '<button type="button" class="nav-final-menu-item" id="nav-btn-users" ' +
      'onclick="toggleMobileSettingsMenu(); openUserManagementModal();">' +
      '<span class="nav-final-menu-ico" style="background:#ffe4e6">⚙</span>' +
      '<span>User Management<small>Staff and roles</small></span></button>' +
      '<div class="menu-div" style="height:1px;background:#eef2f7;margin:10px 4px"></div>';
    section.innerHTML = html;

    /* Insert after the existing profile card (header + card are first). */
    var anchor = menu.children[1] || menu.firstElementChild;
    if (anchor && anchor.nextSibling) menu.insertBefore(section, anchor.nextSibling);
    else menu.appendChild(section);

    var connection = $("connection-status");
    if (connection) {
      connection.classList.remove("hidden", "md:flex");
      connection.classList.add("nav-final-connection");
      connection.style.display = "flex";
      section.insertBefore(connection, section.firstChild);
    }
  }

  function syncIdentity(){
    var nameEl = $("user-greeting-name");
    var settingsId = $("settings-user-id");
    var settingsRole = $("settings-user-role-badge");
    var settingsInitial = $("settings-user-initial");
    var name = (nameEl && nameEl.textContent.trim()) ||
               (settingsId && settingsId.textContent.trim()) || "Administrator";
    var username = "";
    try {
      username = sessionStorage.getItem("prism_user") || localStorage.getItem("prism_user") || "";
    } catch(e) {}
    var role = (settingsRole && settingsRole.textContent.trim()) || "Admin";
    var profileName = $("nav-final-profile-name");
    var profileRole = $("nav-final-profile-role");
    var avatar = $("nav-final-avatar");
    if (profileName) profileName.textContent = name;
    if (profileRole) profileRole.textContent = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();
    if (avatar) {
      avatar.textContent = ((settingsInitial && settingsInitial.textContent.trim()) ||
        name.charAt(0) || "A").toUpperCase();
    }
    var btn = $("mobile-settings-btn");
    var menu = $("mobile-settings-menu");
    if (btn && menu) btn.setAttribute("aria-expanded", menu.classList.contains("hidden") ? "false" : "true");
  }

  function currentTabId(){
    var sections = document.querySelectorAll("section[id^='tab-']");
    for (var i = 0; i < sections.length; i++) {
      if (!sections[i].classList.contains("section-hidden")) {
        return sections[i].id.replace(/^tab-/, "");
      }
    }
    return "overview";
  }

  function syncActive(){
    var id = currentTabId();
    document.querySelectorAll("[data-nav-tab]").forEach(function(el){
      var on = el.getAttribute("data-nav-tab") === id;
      el.classList.toggle("active", on);
      if (el.classList.contains("nav-final-pill")) {
        el.classList.toggle("sidebar-active", on);
        if (on) el.setAttribute("aria-current", "page");
        else el.removeAttribute("aria-current");
      }
    });
    var mobileTabs = ["overview", "enroll", "log-session", "visit-registry"];
    var moreBtn = $("mobile-more-btn");
    var moreLabel = $("mobile-more-btn-label");
    if (moreBtn && mobileTabs.indexOf(id) < 0) {
      document.querySelectorAll(".mobile-nav-btn").forEach(function(b){
        b.classList.remove("mobile-nav-active");
      });
      moreBtn.classList.add("mobile-nav-active");
      var names = {
        "patients":"Patients", "billing":"Billing", "exercises":"Exercises",
        "inquiry":"Inquiries", "audit":"Audit", "finance":"Finance",
        "reconcile":"Reconcile"
      };
      if (moreLabel) moreLabel.textContent = names[id] || "More";
    } else if (moreLabel) {
      moreLabel.textContent = "More";
    }
    syncIdentity();
  }

  function patientEntries(){
    var lookup = window.patientLookup || {};
    var seen = new Set();
    var out = [];
    Object.keys(lookup).forEach(function(key){
      var p = lookup[key];
      if (!p || typeof p !== "object") return;
      var identity = String(p.id || "").trim().toUpperCase() ||
        String(p.name || key).trim().toUpperCase();
      if (!identity || seen.has(identity)) return;
      seen.add(identity);
      out.push({key:key, patient:p});
    });
    return out;
  }

  function hideFinancials(){
    try {
      return typeof window.shouldHideFinancialsForCurrentUser === "function" &&
        window.shouldHideFinancialsForCurrentUser();
    } catch(e) { return false; }
  }

  function badgeFor(p){
    if (!hideFinancials()) {
      var due = num(p.outstandingDue);
      var wallet = (typeof window.getFetchedWallet === "function")
        ? num(window.getFetchedWallet(p)) : 0;
      if (due > 0) {
        return '<span class="nav-final-search-badge" style="background:#fee2e2;color:#dc2626">Due ' +
          esc(inr(due)) + '</span>';
      }
      if (wallet > 0) {
        return '<span class="nav-final-search-badge" style="background:#dcfce7;color:#15803d">Wallet ' +
          esc(inr(wallet)) + '</span>';
      }
    }
    var closed = !!p.closed || String(p.caseStatus || "").toLowerCase() === "closed";
    return '<span class="nav-final-search-badge" style="background:#f1f5f9;color:#64748b">' +
      (closed ? "Closed" : "Active") + '</span>';
  }

  var avatarColours = ["#0d9488", "#2563eb", "#db2777", "#ea580c", "#7c3aed", "#0891b2"];
  function renderSearchResults(input, results){
    if (!input || !results) return;
    var q = String(input.value || "").trim().toLowerCase();
    var qClean = q.replace(/[^a-z0-9]/g, "");
    var entries = patientEntries().filter(function(entry){
      if (!q) return true;
      var p = entry.patient;
      var hay = [p.name, p.id, p.diag, p.diagnosis, p.condition, p.phone]
        .join(" ").toLowerCase();
      return hay.indexOf(q) >= 0 || hay.replace(/[^a-z0-9]/g, "").indexOf(qClean) >= 0;
    });
    entries.sort(function(a, b){
      var ac = a.patient.closed ? 1 : 0, bc = b.patient.closed ? 1 : 0;
      if (ac !== bc) return ac - bc;
      return String(a.patient.name || "").localeCompare(String(b.patient.name || ""));
    });
    entries = entries.slice(0, 8);
    if (!entries.length) {
      results.innerHTML = '<div class="nav-final-search-label">PATIENTS</div>' +
        '<div class="nav-final-search-empty">No patient found</div>';
    } else {
      results.innerHTML = '<div class="nav-final-search-label">PATIENTS</div>' +
        entries.map(function(entry, i){
          var p = entry.patient;
          var name = p.name || entry.key;
          var diag = p.diag || p.diagnosis || p.condition || "";
          var sub = [p.id, diag].filter(Boolean).join(" · ");
          var colour = avatarColours[Math.abs(String(name).split("").reduce(function(a,c){
            return a + c.charCodeAt(0);
          }, 0)) % avatarColours.length];
          return '<button type="button" class="nav-final-search-item' + (i === 0 ? " sel" : "") +
            '" role="option" data-patient-key="' + encodeURIComponent(entry.key) + '">' +
            '<span class="nav-final-search-ava" style="background:' + colour + '">' +
            esc(String(name).trim().charAt(0).toUpperCase() || "P") + '</span>' +
            '<span class="nav-final-search-main"><b>' + esc(name) + '</b><small>' +
            esc(sub) + '</small></span>' + badgeFor(p) + '</button>';
        }).join("");
    }
    results.classList.add("open");
    input.setAttribute("aria-expanded", "true");
  }

  function closeSearch(input, results){
    if (results) results.classList.remove("open");
    if (input) input.setAttribute("aria-expanded", "false");
  }

  function openSearchPatient(key){
    document.querySelectorAll(".nav-final-search-results").forEach(function(r){
      r.classList.remove("open");
    });
    document.querySelectorAll(".nav-final-search").forEach(function(i){
      i.setAttribute("aria-expanded", "false");
    });
    if (key && typeof window.viewPatientDetail === "function") {
      window.viewPatientDetail(key);
    }
  }

  function wireOneSearch(inputId, resultsId){
    var input = $(inputId), results = $(resultsId);
    if (!input || !results || input.__navFinalWired) return;
    input.__navFinalWired = true;
    input.addEventListener("focus", function(){ renderSearchResults(input, results); });
    var _searchTimer = null;
    input.addEventListener("input", function(){
      document.querySelectorAll(".nav-final-search").forEach(function(other){
        if (other !== input) other.value = input.value;
      });
      // UIFIX7 SPEED: debounce — full patient scan+render per keystroke
      // was a freeze source while typing.
      clearTimeout(_searchTimer);
      _searchTimer = setTimeout(function(){ renderSearchResults(input, results); }, 120);
    });
    input.addEventListener("keydown", function(ev){
      var items = Array.prototype.slice.call(results.querySelectorAll(".nav-final-search-item"));
      var index = items.findIndex(function(el){ return el.classList.contains("sel"); });
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        if (!items.length) return;
        index = ev.key === "ArrowDown"
          ? Math.min(items.length - 1, index + 1)
          : Math.max(0, index - 1);
        items.forEach(function(el, i){ el.classList.toggle("sel", i === index); });
        items[index].scrollIntoView({block:"nearest"});
      } else if (ev.key === "Enter" && items.length) {
        ev.preventDefault();
        openSearchPatient(decodeURIComponent(items[Math.max(0, index)].getAttribute("data-patient-key") || ""));
      } else if (ev.key === "Escape") {
        closeSearch(input, results);
        input.blur();
      }
    });
    results.addEventListener("mousedown", function(ev){
      var item = ev.target.closest ? ev.target.closest(".nav-final-search-item") : null;
      if (!item) return;
      ev.preventDefault();
      openSearchPatient(decodeURIComponent(item.getAttribute("data-patient-key") || ""));
    });
  }

  function wireSearch(){
    wireOneSearch("nav-patient-search", "nav-patient-search-results");
    wireOneSearch("nav-patient-search-mobile", "nav-patient-search-results-mobile");
  }

  document.addEventListener("click", function(ev){
    document.querySelectorAll(".nav-final-search-wrap,.nav-final-mobile-search").forEach(function(wrap){
      if (!wrap.contains(ev.target)) {
        var input = wrap.querySelector(".nav-final-search");
        var results = wrap.querySelector(".nav-final-search-results");
        closeSearch(input, results);
      }
    });
    setTimeout(syncIdentity, 0);
  });
  document.addEventListener("keydown", function(ev){
    if (ev.key === "Escape") {
      var menu = $("mobile-settings-menu");
      if (menu && !menu.classList.contains("hidden")) menu.classList.add("hidden");
      syncIdentity();
    }
  });

  function installWrappers(){
    if (typeof window.switchTab === "function" && !window.__navFinalSwitchWrapped) {
      var originalSwitch = window.switchTab;
      window.switchTab = function(){
        var out = originalSwitch.apply(this, arguments);
        syncActive();
        setTimeout(syncActive, 60);
        return out;
      };
      window.__navFinalSwitchWrapped = true;
    }
    if (typeof window.applyRolePermissions === "function" && !window.__navFinalRoleWrapped) {
      var originalRole = window.applyRolePermissions;
      window.applyRolePermissions = function(){
        var out = originalRole.apply(this, arguments);
        syncIdentity();
        syncActive();
        return out;
      };
      window.__navFinalRoleWrapped = true;
    }
  }

  function init(){
    buildTopbar();
    installWrappers();
    syncActive();
    setInterval(syncIdentity, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
