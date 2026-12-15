/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
/* CLINICAL-ID-FETCH-GUARD-20261213
   Root cause of duplicate red toasts: generateClinicalID() was called
   from processData() on EVERY data load/reconcile, plus branch change,
   form reset, inquiry load and post-enrollment. Each failed
   getNextPatientId fetch showed its own error toast, so one backend/
   network failure stacked duplicate toasts.
   Guard: one in-flight fetch, skip auto-fetch when a valid unused ID
   is already shown, one error toast per failure episode, limited
   auto-retry with backoff, manual Sync ID always retries once. */
(function () {
  var inFlight = null;
  var failCount = 0;
  var lastFailAt = 0;
  var toastShownForEpisode = false;
  var retryTimer = null;
  var BACKOFF = [5000, 15000, 45000];

  function branchVal() {
    var el = document.getElementById('en-branch');
    return el ? String(el.value || 'POC').toUpperCase() : 'POC';
  }
  function currentId() {
    var el = document.getElementById('en-id');
    return el ? String(el.value || '').trim() : '';
  }
  function validId(id) {
    return typeof window.isValidClinicalId === 'function'
      ? window.isValidClinicalId(id)
      : /^(POC|PHC)\d{2}\/\d+$/.test(id);
  }
  function idAlreadyUsed(id) {
    try {
      var up = id.toUpperCase();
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
  function usableShownId() {
    var id = currentId();
    return validId(id) && id.toUpperCase().indexOf(branchVal()) === 0 && !idAlreadyUsed(id);
  }
  function setError(msg) {
    if (typeof window.showClinicalIdError === 'function') window.showClinicalIdError(msg);
  }
  function errorToastOnce(msg, manual) {
    if (manual || !toastShownForEpisode) {
      toastShownForEpisode = true;
      if (typeof window.showToast === 'function') window.showToast(msg, 'error');
    }
  }
  function scheduleRetry() {
    if (retryTimer || failCount > BACKOFF.length) return;
    var delay = BACKOFF[Math.min(failCount - 1, BACKOFF.length - 1)];
    retryTimer = setTimeout(function () {
      retryTimer = null;
      window.generateClinicalID(false, true);
    }, delay);
  }

  async function guardedGenerateClinicalID(manual, isRetry) {
    manual = manual === true;
    if (inFlight) return inFlight;
    if (!manual && !isRetry) {
      if (usableShownId()) { setError(''); return currentId(); }
      if (failCount > BACKOFF.length) return null;
      if (failCount > 0 && Date.now() - lastFailAt < 4000) return null;
    }
    if (manual && retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
    var b = branchVal();
    inFlight = (async function () {
      try {
        var result = await window.syncToBackend({ action: 'getNextPatientId', branch: b, globalCounter: true });
        var newId = result && result.newId;
        if (!newId || !validId(newId)) throw new Error('invalid-id');
        var idEl = document.getElementById('en-id');
        if (idEl) idEl.value = newId;
        setError('');
        failCount = 0;
        toastShownForEpisode = false;
        if (manual && typeof window.showToast === 'function') {
          window.showToast('Clinical ID updated: ' + newId, 'success');
        }
        return newId;
      } catch (e) {
        console.error('Clinical ID fetch failed:', e);
        failCount++;
        lastFailAt = Date.now();
        setError('Could not fetch the next Clinical ID from the server. Tap Sync ID to retry — enrollment is blocked until a valid ID is shown.');
        errorToastOnce('Could not fetch the next Clinical ID. Tap Sync ID to retry.', manual);
        if (!manual) scheduleRetry();
        return null;
      } finally {
        inFlight = null;
      }
    })();
    return inFlight;
  }

  window.generateClinicalID = guardedGenerateClinicalID;
  try { generateClinicalID = guardedGenerateClinicalID; } catch (e) {}

  function wireManualSync() {
    var btns = document.querySelectorAll('button[onclick*="generateClinicalID"]');
    btns.forEach(function (btn) {
      btn.removeAttribute('onclick');
      btn.addEventListener('click', function () { guardedGenerateClinicalID(true); });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireManualSync);
  } else {
    wireManualSync();
  }
})();
