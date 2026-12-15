/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  'use strict';
  var waConfigured = null; // null = unknown; true/false after the status check
  var waRecent = {};

  function waClassifyMessage(text){
    var t = String(text||'');
    var nameM = t.match(/Hello\s+([^,\n]+)/i);
    var name = nameM ? nameM[1].replace(/\*/g,'').trim() : 'Patient';
    var amtM = t.match(/(?:₹|Rs\.?)\s*([\d,]+)/);
    var amount = amtM ? ('Rs. ' + amtM[1]) : '';
    var linkM = t.match(/https?:\/\/\S+/);
    var link = linkM ? linkM[0] : '';
    if(/outstanding|pending balance|due/i.test(t)){
      var sessM = t.match(/(\d+)\s*session/i);
      return {useCase:'due', patientName:name, params:[name, amount||'-', sessM?sessM[1]:'-']};
    }
    if(/wallet has only|renew/i.test(t)) return {useCase:'renewal', patientName:name, params:[name]};
    if(/payment received|receipt|thank you for your payment|payment of/i.test(t))
      return {useCase:'receipt', patientName:name, params:[name, amount||'-']};
    if(/bill|invoice/i.test(t)) return {useCase:'bill', patientName:name, params:[name, amount||'-', link||'-']};
    if(/welcome/i.test(t)) return {useCase:'welcome', patientName:name, params:[name]};
    if(/reminder|scheduled|appointment|tomorrow/i.test(t)){
      var dateM = t.match(/(?:tomorrow|on)\s*,?\s*([A-Za-z]+,?\s*\d{1,2}\s*[A-Za-z]+)/i);
      return {useCase:'appointment', patientName:name, params:[name, dateM?dateM[1]:'tomorrow']};
    }
    return {useCase:'generic', patientName:name, params:[]};
  }
  window.waClassifyMessage = waClassifyMessage;

  function waParseLink(url){
    try{
      var u = new URL(url);
      var host = u.hostname;
      if(host !== 'wa.me' && host !== 'api.whatsapp.com') return null;
      var phone = u.searchParams.get('phone') || u.pathname.replace(/\D/g,'');
      var text = u.searchParams.get('text') || '';
      if(!phone) return null;
      return {phone:phone, text:text};
    }catch(e){ return null; }
  }

  async function waApiSend(payload){
    if(typeof syncToBackend !== 'function') return {sent:false, fallback:true, reason:'no_backend'};
    return await syncToBackend(Object.assign({action:'waSend'}, payload));
  }
  window.waApiSend = waApiSend;

  async function waCheckStatus(){
    try{
      var res = await syncToBackend({action:'waStatus'});
      var data = (res && res.data) ? res.data : res;
      waConfigured = !!(data && data.configured);
      return data;
    }catch(e){ waConfigured = false; return null; }
  }
  window.waCheckStatus = waCheckStatus;

  // All existing WhatsApp buttons open a wa.me link. When the API is
  // configured, send through the API first; on failure, or when it is
  // not configured, open the same standard link.
  var originalOpen = window.open.bind(window);
  window.open = function(url, target, features){
    var parsed = (typeof url === 'string') ? waParseLink(url) : null;
    if(!parsed || waConfigured !== true){
      return originalOpen(url, target, features);
    }
    var dupKey = parsed.phone + '|' + parsed.text.substring(0,80);
    var now = Date.now();
    if(waRecent[dupKey] && now - waRecent[dupKey] < 10000){
      if(typeof showToast==='function') showToast('This WhatsApp message was just sent. It has not been sent again.', 'info');
      return null;
    }
    waRecent[dupKey] = now;
    // Open a blank tab first to avoid popup blockers; close it on API
    // success, or load the wa.me link in it on failure.
    var tab = null;
    try{ tab = originalOpen('about:blank', '_blank'); }catch(e){}
    var info = waClassifyMessage(parsed.text);
    waApiSend({phone:parsed.phone, text:parsed.text, useCase:info.useCase,
               params:info.params, patientName:info.patientName})
      .then(function(res){
        var data = (res && res.data) ? res.data : res;
        if(data && data.sent){
          if(tab) tab.close();
          if(typeof showToast==='function') showToast('WhatsApp message sent through the API.', 'success');
        } else if(data && data.duplicate){
          if(tab) tab.close();
          if(typeof showToast==='function') showToast('This message was sent recently. The duplicate was blocked.', 'info');
        } else {
          if(tab){ tab.location.href = url; }
          else { originalOpen(url, target, features); }
        }
      })
      .catch(function(){
        if(tab){ tab.location.href = url; }
        else { originalOpen(url, target, features); }
      });
    return tab;
  };

  // ── Admin settings section (inside the Admin Command Center) ──
  function waSettingsHtml(){
    return '<div id="wa-api-settings" class="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 dark:bg-slate-800/40 border border-emerald-200/80 dark:border-slate-700 mt-6">'
      + '<div class="flex items-center justify-between flex-wrap gap-2">'
      + '<h4 class="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-100">WhatsApp API (Meta Cloud)</h4>'
      + '<span id="wa-api-status" class="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-slate-200 text-slate-600">Checking…</span></div>'
      + '<p class="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-2 leading-relaxed">When the API is configured, due reminders, appointment reminders, bills, payment receipts and welcome messages are sent directly through the API. If it is not configured, or a send fails, the standard WhatsApp link opens instead. The token is stored only in the backend Script Properties and is never shown here.</p>'
      + '<div id="wa-api-templates" class="text-[11px] font-bold text-slate-600 dark:text-slate-300 mt-2"></div>'
      + '<div class="flex flex-wrap gap-2 mt-3">'
      + '<input id="wa-test-number" type="tel" maxlength="13" placeholder="Test mobile number (10 digit)" class="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-bold">'
      + '<button type="button" onclick="waSendTestMessage()" class="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20BA5F] text-white text-[11px] font-black uppercase tracking-wider active:scale-95 transition-all cursor-pointer">Send Test Message</button>'
      + '<button type="button" onclick="waRefreshSettings()" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-black uppercase tracking-wider active:scale-95 transition-all cursor-pointer">Check Status</button>'
      + '</div>'
      + '<p class="text-[10px] text-slate-400 font-semibold mt-2">Setup guide: see the package README — Meta Business account, a separate number, approved templates, then add WA_TOKEN and WA_PHONE_NUMBER_ID in Script Properties.</p>'
      + '</div>';
  }

  window.waRefreshSettings = async function(){
    var badge = document.getElementById('wa-api-status');
    var tpl = document.getElementById('wa-api-templates');
    if(badge){ badge.textContent = 'Checking…'; }
    var data = await waCheckStatus();
    if(!badge) return;
    if(data && data.configured){
      badge.textContent = 'Configured ✓ ' + (data.phoneNumberIdMasked || '');
      badge.className = 'text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-500 text-white';
    } else {
      badge.textContent = 'Not Configured — wa.me fallback active';
      badge.className = 'text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-amber-400 text-slate-900';
    }
    if(tpl && data && data.templates){
      tpl.textContent = 'Templates: ' + Object.keys(data.templates).map(function(k){return k+' = '+data.templates[k];}).join('  ·  ') + '  ·  Lang: ' + (data.lang||'en');
    }
  };

  window.waSendTestMessage = async function(){
    var input = document.getElementById('wa-test-number');
    var phone = input ? input.value.trim() : '';
    if(!phone){ if(typeof showToast==='function') showToast('Please enter a mobile number for the test.', 'warning'); return; }
    try{
      var res = await syncToBackend({action:'waTest', phone:phone});
      var data = (res && res.data) ? res.data : res;
      if(data && data.sent){
        if(typeof showToast==='function') showToast('Test WhatsApp message sent.', 'success');
      } else {
        if(typeof showToast==='function') showToast((data && (data.message || data.error || data.reason)) || 'Test message failed.', 'error');
      }
    }catch(e){
      if(typeof showToast==='function') showToast('Test failed: ' + e.message, 'error');
    }
    window.waRefreshSettings();
  };

  function waInjectSettings(){
    var modal = document.getElementById('admin-hub-modal');
    if(!modal || document.getElementById('wa-api-settings')) return;
    var body = modal.querySelector('.overflow-y-auto');
    if(!body) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = waSettingsHtml();
    body.appendChild(wrap.firstChild);
  }

  document.addEventListener('DOMContentLoaded', function(){
    waInjectSettings();
    // Check status after login so the buttons work API-first.
    setTimeout(function(){ waCheckStatus(); }, 4000);
    var modal = document.getElementById('admin-hub-modal');
    if(modal && window.MutationObserver){
      new MutationObserver(function(){
        if(!modal.classList.contains('hidden')){ waInjectSettings(); window.waRefreshSettings(); }
      }).observe(modal, {attributes:true, attributeFilter:['class']});
    }
  });
})();
