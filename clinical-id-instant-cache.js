/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
/* CLINICAL-ID-INSTANT-BRANCH-CACHE-20261213
   Prefetch the server-issued next ID for BOTH branches and cache them, so
   POC/PHC toggle applies the cached ID synchronously (no network wait).
   Safety: IDs still come ONLY from backend getNextPatientId; nothing is
   invented locally and the prefix is never swapped locally. Cache is
   refreshed in the background when stale, after enrollment, and on data
   load. A background refresh updates the field only if the branch and
   shown ID are unchanged and no submit is in progress. Submit revalidates
   first if the shown ID is missing/used/stale or a refresh is in flight;
   a fresh (<20s) server-validated ID is used as shown. Manual Sync ID
   always forces a fresh fetch of both branches. Duplicate-toast guard
   preserved: one error toast per failure episode. */
(function () {
  if (window.__clinicalIdInstantCacheInit) return;
  window.__clinicalIdInstantCacheInit = true;

  var BRANCHES = ['POC', 'PHC'];
  var FRESH_MS = 20000;
  var BACKOFF = [5000, 15000, 45000];
  var cache = { POC: null, PHC: null };       /* {id, at} server-issued only */
  var inFlight = { POC: null, PHC: null };    /* {gen, promise} */
  var generation = 0;
  var failCount = 0;
  var lastFailAt = 0;
  var toastShownForEpisode = false;
  var retryTimer = null;
  var submitValidating = false;

  function $(id) { return document.getElementById(id); }
  function branchVal() {
    var el = $('en-branch');
    var b = el ? String(el.value || 'POC').toUpperCase() : 'POC';
    return BRANCHES.indexOf(b) >= 0 ? b : 'POC';
  }
  function otherBranch(b) { return b === 'POC' ? 'PHC' : 'POC'; }
  function currentId() {
    var el = $('en-id');
    return el ? String(el.value || '').trim() : '';
  }
  function validId(id) {
    return typeof window.isValidClinicalId === 'function'
      ? window.isValidClinicalId(id)
      : /^(POC|PHC)\d{2}\/\d+$/.test(String(id || ''));
  }
  function idAlreadyUsed(id) {
    try {
      var up = String(id || '').toUpperCase();
      var lookup = (typeof patientLookup !== 'undefined') ? patientLookup : window.patientLookup;
      if (lookup) {
        for (var k in lookup) {
          var p = lookup[k];
          if (p && String(p.id || '').toUpperCase() === up) return true;
        }
      }
      var rows = (typeof globalData !== 'undefined') ? globalData : window.globalData;
      if (Array.isArray(rows)) {
        for (var i = 0; i < rows.length; i++) {
          if (String((rows[i] || [])[1] || '').toUpperCase() === up) return true;
        }
      }
    } catch (e) {}
    return false;
  }
  function usableId(id, branch) {
    return !!id && validId(id) &&
      String(id).toUpperCase().indexOf(branch) === 0 && !idAlreadyUsed(id);
  }
  function usableEntry(branch) {
    var e = cache[branch];
    return (e && usableId(e.id, branch)) ? e : null;
  }
  function setError(msg) {
    if (typeof window.showClinicalIdError === 'function') window.showClinicalIdError(msg);
  }
  function errorToastOnce(msg, force) {
    if (force || !toastShownForEpisode) {
      toastShownForEpisode = true;
      if (typeof window.showToast === 'function') window.showToast(msg, 'error');
    }
  }
  function invalidateCache() {
    cache.POC = null;
    cache.PHC = null;
    generation++;
  }
  function invalidateIfUsed() {
    var shown = currentId();
    if ((shown && validId(shown) && idAlreadyUsed(shown)) ||
        (cache.POC && idAlreadyUsed(cache.POC.id)) ||
        (cache.PHC && idAlreadyUsed(cache.PHC.id))) {
      invalidateCache();
      return true;
    }
    return false;
  }
  /* Synchronous: show cached ID for branch immediately. Returns ID or null. */
  function applyCached(branch) {
    var entry = usableEntry(branch);
    if (!entry) {
      var shown = currentId();
      if (usableId(shown, branch)) {
        /* Server-issued ID already on screen from an earlier fetch:
           seed cache as stale so background refresh revalidates it. */
        cache[branch] = { id: shown, at: 0 };
        entry = cache[branch];
      }
    }
    if (!entry) return null;
    var idEl = $('en-id');
    if (idEl && idEl.value !== entry.id) idEl.value = entry.id;
    setError('');
    return entry.id;
  }
  function cacheAge(branch) {
    var e = cache[branch];
    return e ? (Date.now() - e.at) : Infinity;
  }
  function needsFetch(branch, force) {
    if (force) return true;
    if (!usableEntry(branch)) return true;
    return cacheAge(branch) > FRESH_MS;
  }
  function scheduleRetry() {
    if (retryTimer || failCount > BACKOFF.length) return;
    var delay = BACKOFF[Math.min(Math.max(failCount - 1, 0), BACKOFF.length - 1)];
    retryTimer = setTimeout(function () {
      retryTimer = null;
      prefetchBoth({ background: true });
    }, delay);
  }
  function fetchBranch(branch, opts) {
    opts = opts || {};
    var existing = inFlight[branch];
    if (existing && existing.gen === generation && !opts.supersede) return existing.promise;
    var gen = generation;
    var expectedShown = (typeof opts.expectedShown === 'string') ? opts.expectedShown : null;
    var promise = (async function () {
      try {
        var result = await window.syncToBackend({ action: 'getNextPatientId', branch: branch, globalCounter: true });
        var newId = result && result.newId;
        if (!usableId(newId, branch)) throw new Error('invalid-or-used-id');
        if (gen !== generation) return { ok: false, branch: branch, stale: true };
        cache[branch] = { id: newId, at: Date.now() };
        if (branchVal() === branch && !window._enrollSubmitLock) {
          var shownNow = currentId();
          var mayApply = !!opts.manual || !!opts.submit ||
            expectedShown === null || shownNow === expectedShown ||
            !usableId(shownNow, branch);
          if (mayApply) {
            var idEl = $('en-id');
            if (idEl) idEl.value = newId;
            setError('');
          }
        }
        return { ok: true, branch: branch, id: newId };
      } catch (e) {
        console.error('Clinical ID fetch failed (' + branch + '):', e);
        return { ok: false, branch: branch, error: e };
      } finally {
        if (inFlight[branch] && inFlight[branch].promise === promise) inFlight[branch] = null;
      }
    })();
    inFlight[branch] = { gen: gen, promise: promise };
    return promise;
  }
  function prefetchBoth(opts) {
    opts = opts || {};
    invalidateIfUsed();
    var branch = branchVal();
    var shownBefore = currentId();
    if (opts.applyCurrent !== false) applyCached(branch);
    var jobs = [];
    BRANCHES.forEach(function (b) {
      if (needsFetch(b, !!opts.force)) {
        jobs.push(fetchBranch(b, {
          manual: !!opts.manual,
          submit: !!opts.submit,
          expectedShown: b === branch ? shownBefore : null
        }));
      }
    });
    if (!jobs.length) return Promise.resolve([]);
    return Promise.all(jobs).then(function (results) {
      var failed = results.filter(function (r) { return r && !r.ok && !r.stale; });
      var succeeded = results.filter(function (r) { return r && r.ok; });
      if (succeeded.length) { failCount = 0; toastShownForEpisode = false; }
      if (failed.length) {
        if (Date.now() - lastFailAt > 2000) failCount++;
        lastFailAt = Date.now();
        var selectedUsable = !!usableEntry(branchVal()) && currentId() === cache[branchVal()].id;
        if (!selectedUsable) {
          setError('Could not fetch the next Clinical ID from the server. Tap Sync ID to retry — enrollment is blocked until a valid ID is shown.');
        }
        if (!opts.suppressToast) {
          errorToastOnce('Could not fetch the next Clinical ID. Tap Sync ID to retry.', !!opts.manual);
        }
        if (!opts.manual) scheduleRetry();
      }
      return results;
    });
  }
  function instantGenerateClinicalID(manual, isRetry) {
    manual = manual === true;
    var branch = branchVal();
    invalidateIfUsed();
    var cached = applyCached(branch);   /* synchronous — toggle feels instant */
    if (manual) {
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      return prefetchBoth({ force: true, manual: true }).then(function () {
        var id = applyCached(branchVal());
        if (id && typeof window.showToast === 'function') {
          window.showToast('Clinical ID updated: ' + id, 'success');
        }
        return id;
      });
    }
    if (!cached) {
      /* No cached ID for this branch yet: never leave the other branch's
         or a used ID on screen while the fetch runs. */
      var shown = currentId();
      if (shown && !usableId(shown, branch)) {
        var idEl = $('en-id');
        if (idEl) idEl.value = '';
      }
    }
    var stale = needsFetch(branch, false) || needsFetch(otherBranch(branch), false);
    if (stale || isRetry) {
      var p = prefetchBoth({ background: true });
      if (cached) return Promise.resolve(cached);
      return p.then(function () { return applyCached(branchVal()); });
    }
    return Promise.resolve(cached);
  }
  window.generateClinicalID = instantGenerateClinicalID;
  try { generateClinicalID = instantGenerateClinicalID; } catch (e) {}
  window.prefetchClinicalIDs = function () { return prefetchBoth({ background: true }); };
  window.__clinicalIdCacheDebug = {
    cache: function () {
      return {
        POC: cache.POC ? { id: cache.POC.id, ageMs: Date.now() - cache.POC.at } : null,
        PHC: cache.PHC ? { id: cache.PHC.id, ageMs: Date.now() - cache.PHC.at } : null
      };
    },
    setCacheAge: function (ms) {
      BRANCHES.forEach(function (b) { if (cache[b]) cache[b].at = Date.now() - ms; });
    },
    prefetch: function () { return prefetchBoth({ background: true }); }
  };

  /* Submit safety: use the shown ID only if it is server-validated fresh;
     otherwise await one fresh validation for the selected branch first. */
  if (typeof window.saveEnrollment === 'function' && !window.__clinicalIdSubmitWrapped) {
    window.__clinicalIdSubmitWrapped = true;
    var originalSaveEnrollment = window.saveEnrollment;
    var wrappedSaveEnrollment = async function () {
      if (submitValidating || window._enrollSubmitLock) {
        return originalSaveEnrollment.apply(this, arguments);
      }
      var branch = branchVal();
      invalidateIfUsed();
      var shown = applyCached(branch) || currentId();
      var entry = usableEntry(branch);
      var mustValidate = !usableId(shown, branch) || !entry ||
        entry.id !== shown || cacheAge(branch) > FRESH_MS || !!inFlight[branch];
      if (mustValidate) {
        submitValidating = true;
        try {
          await fetchBranch(branch, { submit: true, expectedShown: shown });
          prefetchBoth({ background: true, suppressToast: true });
        } finally {
          submitValidating = false;
        }
        shown = applyCached(branchVal()) || currentId();
        if (!usableId(shown, branchVal())) {
          setError('No valid Clinical ID yet — tap Sync ID to fetch the next ID from the server, then try again.');
          errorToastOnce('Could not fetch the next Clinical ID. Tap Sync ID to retry.', true);
          return null;
        }
      }
      var result = originalSaveEnrollment.apply(this, arguments);
      var shownAfter = currentId();
      if ((shownAfter && idAlreadyUsed(shownAfter)) || window._enrollSubmitLock) {
        /* Enrolled ID is consumed: both branch caches are stale (global
           counter). Clear them; post-enrollment generateClinicalID() and
           this delayed prefetch refill both branches in the background. */
        invalidateCache();
        setTimeout(function () { prefetchBoth({ background: true }); }, 2500);
      }
      return result;
    };
    window.saveEnrollment = wrappedSaveEnrollment;
    try { saveEnrollment = wrappedSaveEnrollment; } catch (e) {}
  }

  function appUnlocked() {
    var lock = $('lock-screen');
    if (!lock) return true;
    if (lock.classList && lock.classList.contains('hidden')) return true;
    try {
      var cs = window.getComputedStyle(lock);
      return cs.display === 'none' || cs.visibility === 'hidden';
    } catch (e) { return false; }
  }
  function enrollTabVisible() {
    var tab = $('tab-enroll');
    if (!tab) return false;
    if (tab.classList && tab.classList.contains('section-hidden')) return false;
    try { return window.getComputedStyle(tab).display !== 'none'; }
    catch (e) { return true; }
  }
  function maybePrefetch() {
    if (!appUnlocked()) return;
    if (needsFetch('POC', false) || needsFetch('PHC', false)) {
      prefetchBoth({ background: true });
    }
  }
  if (typeof window.switchTab === 'function' && !window.__clinicalIdSwitchWrapped) {
    window.__clinicalIdSwitchWrapped = true;
    var originalSwitchTab = window.switchTab;
    window.switchTab = function (id) {
      var r = originalSwitchTab.apply(this, arguments);
      if (id === 'enroll') setTimeout(maybePrefetch, 0);
      return r;
    };
  }
  if (typeof window.unlockApp === 'function' && !window.__clinicalIdUnlockWrapped) {
    window.__clinicalIdUnlockWrapped = true;
    var originalUnlockApp = window.unlockApp;
    window.unlockApp = function () {
      var r = originalUnlockApp.apply(this, arguments);
      setTimeout(maybePrefetch, 0);
      return r;
    };
  }
  function wireManualSync() {
    document.querySelectorAll('button').forEach(function (btn) {
      if (!/sync id/i.test(btn.textContent || '')) return;
      if (btn.dataset.clinicalIdInstantWired) return;
      var clone = btn.cloneNode(true);
      clone.dataset.clinicalIdInstantWired = '1';
      clone.removeAttribute('onclick');
      btn.parentNode.replaceChild(clone, btn);
      clone.addEventListener('click', function () { instantGenerateClinicalID(true); });
    });
    maybePrefetch();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireManualSync);
  } else {
    wireManualSync();
  }
  /* Keep cache fresh while the enrollment tab is open so submit stays
     instant; background only, no UI wait. */
  setInterval(function () {
    if (document.visibilityState === 'visible' && enrollTabVisible()) maybePrefetch();
  }, 15000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') maybePrefetch();
  });
})();
