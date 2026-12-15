/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  function $(id){ return document.getElementById(id); }
  function titleRole(r){
    r = String(r || "").trim();
    if (!r) return "Admin";
    return r.toLowerCase().replace(/\b[a-z]/g, function(c){ return c.toUpperCase(); });
  }
  function initials(name){
    var clean = String(name || "").replace(/,.*$/, "").trim()
      .replace(/^(dr|mr|mrs|ms|miss)\.?\s+/i, "").trim();
    var parts = clean.split(/\s+/).filter(Boolean);
    if (!parts.length) return "A";
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  }
  function canonicalName(){
    var greeting = $("user-greeting-name");
    var settings = $("settings-user-id");
    var g = greeting ? greeting.textContent.trim() : "";
    var s = settings ? settings.textContent.trim() : "";
    if (g && g.toLowerCase() !== "administrator") return g;
    if (s && s.toLowerCase() !== "admin") return s;
    return g || s || "Administrator";
  }
  function enforce(){
    var name = canonicalName();
    var roleBadge = $("settings-user-role-badge");
    var role = titleRole(roleBadge ? roleBadge.textContent : "Admin");
    var profileName = $("nav-final-profile-name");
    if (profileName && profileName.textContent.trim() !== name) profileName.textContent = name;
    var profileRole = $("nav-final-profile-role");
    if (profileRole && profileRole.textContent.trim() !== role) profileRole.textContent = role;
    if (roleBadge && roleBadge.textContent.trim() !== role) roleBadge.textContent = role;
    var settingsId = $("settings-user-id");
    if (settingsId && name.toLowerCase() !== "administrator" &&
        settingsId.textContent.trim() !== name) settingsId.textContent = name;
    var ini = initials(name);
    var avatar = $("nav-final-avatar");
    if (avatar && avatar.textContent.trim() !== ini) avatar.textContent = ini;
    var settingsInitial = $("settings-user-initial");
    if (settingsInitial && settingsInitial.textContent.trim() !== ini) settingsInitial.textContent = ini;
    document.querySelectorAll(".nav-final-chevron").forEach(function(el){
      if (el.textContent) el.textContent = "";
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
    });
    var sess = $("settings-session-id");
    if (sess && sess.parentElement) sess.parentElement.style.display = "none";
    var ovSess = $("overview-session-badge");
    if (ovSess && ovSess.parentElement) ovSess.parentElement.style.display = "none";
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enforce);
  } else { enforce(); }
  setInterval(enforce, 800);
  try {
    var mo = new MutationObserver(function(){ enforce(); });
    ["nav-final-profile-role","nav-final-profile-name","settings-user-id","settings-user-role-badge"].forEach(function(id){
      var el = $(id);
      if (el) mo.observe(el, { childList: true, characterData: true, subtree: true });
    });
    var mo2 = new MutationObserver(function(){ enforce(); });
    mo2.observe(document.body, { childList: true, subtree: false });
  } catch(e) {}
  window.__profileFixEnforce = enforce;
})();
