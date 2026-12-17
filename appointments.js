/* APPT-20261217: Appointments tab — week calendar, one-click Quick Book,
   auto Arrived (session logged) / auto Missed (no log after time),
   re-assessment due (1 week), missed + inactive follow-up.
   Separate file; wallet/due/phone/package/assessment logic untouched. */
(function () {
  'use strict';

  var HOURS = [9,10,11,12,13,14,15,16,17,18,19];
  var GRACE_MIN = 60;
  var state = {
    list: [], loaded: false, loading: false,
    weekStart: startOfDay(new Date()),
    qb: null, detailId: null
  };

  /* ---------- pure helpers (harness-tested) ---------- */
  function startOfDay(d){ var x=new Date(d); x.setHours(0,0,0,0); return x; }
  function ymd(d){
    if (typeof d === 'string') {
      var m = d.match(/(\d{4})-(\d{2})-(\d{2})/);
      if (m) return m[1]+'-'+m[2]+'-'+m[3];
      var p = new Date(d); if (!isNaN(p)) return ymd(p);
      return '';
    }
    var x = new Date(d); if (isNaN(x)) return '';
    return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
  }
  function addDays(dateStr, n){
    var d = new Date(dateStr + 'T00:00:00'); d.setDate(d.getDate()+n); return ymd(d);
  }
  function diffDays(a, b){ // b - a in days
    return Math.round((new Date(b+'T00:00:00') - new Date(a+'T00:00:00')) / 86400000);
  }
  function normId(v){ return String(v||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,''); }
  function fmtTime(t){
    var m = String(t||'').match(/(\d{1,2}):(\d{2})/); if(!m) return String(t||'');
    var h = +m[1], ap = h >= 12 ? 'PM' : 'AM'; var h12 = h % 12 || 12;
    return h12 + ':' + m[2] + ' ' + ap;
  }
  function fmtDate(ds){
    var d = new Date(ds + 'T00:00:00'); if (isNaN(d)) return ds;
    return d.toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short', year:'numeric'});
  }
  function isSessionRow(r){
    if (!Array.isArray(r)) return false;
    var type = String(r[7]||'').trim().toLowerCase();
    var fee = parseFloat(String(r[9]||'').replace(/[^0-9.\-]/g,'')) || 0;
    var mode = String(r[13]||'').trim().toLowerCase();
    if (!type) return false;
    if (type.indexOf('enrollment') > -1 || type.indexOf('package added') > -1 ||
        type.indexOf('due payment') > -1 || type.indexOf('wallet topup') > -1 ||
        type === 'topup' || type.indexOf('bill issued') > -1 ||
        type.indexOf('case closed') > -1 || type.indexOf('case restarted') > -1) return false;
    return fee > 0 || mode === 'complimentary' || type.indexOf('session') > -1 || type.indexOf('rehab') > -1;
  }
  function sessionLoggedOn(patient, dateStr){
    if (!patient || !Array.isArray(patient.logs)) return false;
    return patient.logs.some(function(r){ return isSessionRow(r) && ymd(r[8]) === dateStr; });
  }
  function lastSessionDate(patient){
    var last = '';
    (patient && patient.logs || []).forEach(function(r){
      if (!isSessionRow(r)) return;
      var d = ymd(r[8]); if (d && d > last) last = d;
    });
    return last;
  }
  /* Auto status: session logged that day => Arrived (even over manual
     Booked/Missed). Cancelled stays. Manual Arrived stays. Otherwise
     Booked/Confirmed past time+grace with no log => Missed. */
  function computeStatus(appt, patient, now){
    var st = String(appt.status || 'Booked');
    if (/cancel/i.test(st)) return 'Cancelled';
    if (sessionLoggedOn(patient, appt.date)) return 'Arrived';
    if (/arrived|completed/i.test(st)) return 'Arrived';
    if (/missed/i.test(st)) return 'Missed';
    var when = new Date(appt.date + 'T' + (appt.time || '09:00') + ':00');
    if (!isNaN(when) && (now || new Date()).getTime() > when.getTime() + GRACE_MIN*60000) return 'Missed';
    return /confirm/i.test(st) ? 'Confirmed' : 'Booked';
  }
  function buildRepeatDates(dateStr, count, gapDays){
    var out = [];
    for (var i=0;i<count;i++) out.push(addDays(dateStr, i*(gapDays||1)));
    return out;
  }
  function slotConflicts(list, cand, ignoreId){
    return (list||[]).filter(function(a){
      return a.id !== ignoreId && !/cancel/i.test(a.status||'') &&
        a.date === cand.date && a.time === cand.time &&
        String(a.doctor||'').toLowerCase() === String(cand.doctor||'').toLowerCase();
    });
  }
  function reassessmentDue(patients, notesByNormId, todayStr){
    var out = [];
    (patients||[]).forEach(function(p){
      if (!p || p.closed) return;
      var notes = (notesByNormId || {})[normId(p.id)] || [];
      var dates = notes.map(function(n){ return ymd(n && n.date); }).filter(Boolean).sort();
      if (!dates.length) return;
      var last = dates[dates.length-1];
      var due = addDays(last, 7);
      var overdue = diffDays(due, todayStr);
      if (overdue >= -1) out.push({patient:p, lastAssessment:last, dueDate:due, overdueDays:overdue});
    });
    return out.sort(function(a,b){ return b.overdueDays - a.overdueDays; });
  }
  function inactiveList(patients, todayStr, minDays){
    var out = [];
    (patients||[]).forEach(function(p){
      if (!p || p.closed) return;
      var last = lastSessionDate(p);
      if (!last) return;
      var gap = diffDays(last, todayStr);
      if (gap >= (minDays||15)) out.push({patient:p, lastSession:last, gapDays:gap});
    });
    return out.sort(function(a,b){ return b.gapDays - a.gapDays; });
  }

  var api = { computeStatus:computeStatus, buildRepeatDates:buildRepeatDates,
    slotConflicts:slotConflicts, reassessmentDue:reassessmentDue,
    inactiveList:inactiveList, isSessionRow:isSessionRow, ymd:ymd, addDays:addDays };
  if (typeof window !== 'undefined') window.PrismAppointments = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ---------- data access ---------- */
  function patients(){
    var seen = {}, out = [];
    var src = (typeof patientLookup !== 'undefined' && patientLookup) || window.patientLookup || {};
    Object.keys(src).forEach(function(k){
      var p = src[k]; if (!p || !p.name) return;
      var key = normId(p.id) || String(p.name).toLowerCase();
      if (seen[key]) return; seen[key] = 1; out.push(p);
    });
    return out.sort(function(a,b){ return String(a.name).localeCompare(String(b.name)); });
  }
  function patientById(id){
    var n = normId(id);
    return patients().filter(function(p){ return normId(p.id) === n; })[0] || null;
  }
  function notesMap(){
    try { if (typeof progressNotes !== 'undefined' && progressNotes) return progressNotes; } catch(e){}
    return window.progressNotes || {};
  }
  function doctors(){
    var names = [];
    (window.doctorsList || []).forEach(function(u){
      var n = String((u && (u.displayName || u.name || u.username)) || '').trim();
      if (n && names.indexOf(n) < 0) names.push(n);
    });
    patients().forEach(function(p){
      var n = String(p.doctor||'').trim();
      if (n && names.indexOf(n) < 0) names.push(n);
    });
    if (!names.length) names = ['Dr. Ravi Kumar, PT','Dr. Supriya, PT','Dr. Puja, PT'];
    return names.slice(0, 8);
  }
  function hideFin(){
    try { return typeof window.shouldHideFinancialsForCurrentUser === 'function' && window.shouldHideFinancialsForCurrentUser(); }
    catch(e){ return false; }
  }
  function toast(msg, type){ if (typeof showToast === 'function') showToast(msg, type || 'info'); }
  function esc(v){ return String(v==null?'':v).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function phone10(p){ var d = String(p||'').replace(/\D/g,''); return d.length > 10 ? d.slice(-10) : d; }
  function waOpen(phone, text){
    var d = phone10(phone); if (!d) { toast('Patient mobile number not available.', 'warning'); return; }
    window.open('https://wa.me/91' + d + '?text=' + encodeURIComponent(text), '_blank');
  }
  function waText(kind, a){
    var first = String(a.patientName||'').trim();
    var when = fmtDate(a.date) + ' at ' + fmtTime(a.time);
    var doc = a.doctor ? ' with ' + a.doctor : '';
    if (kind === 'confirm') return 'Hello ' + first + ', your appointment is booked for ' + when + doc + ' at Prism Physiotherapy. Please reach 5 minutes early.\n\nWarm regards,\nTeam *Prism Physiotherapy*';
    if (kind === 'missed') return 'Hello ' + first + ', we missed you at your appointment on ' + when + '. Please reply to book your next session.\n\nWarm regards,\nTeam *Prism Physiotherapy*';
    if (kind === 'reassess') return 'Hello ' + first + ', your review assessment is due. Please book your re-assessment session at Prism Physiotherapy.\n\nWarm regards,\nTeam *Prism Physiotherapy*';
    return 'Hello ' + first + ', this is a reminder for your appointment on ' + when + doc + ' at Prism Physiotherapy. Please confirm by replying to this message.\n\nWarm regards,\nTeam *Prism Physiotherapy*';
  }

  function backend(payload){
    if (typeof syncToBackend !== 'function') return Promise.reject(new Error('Backend connection not ready'));
    return syncToBackend(payload);
  }
  function load(force){
    if (state.loading) return Promise.resolve();
    if (state.loaded && !force) return Promise.resolve();
    state.loading = true;
    var today = ymd(new Date());
    return backend({action:'fetchAppointments', from:addDays(today,-30), to:addDays(today,90)})
      .then(function(res){
        var data = (res && res.data) ? res.data : res;
        state.list = (data && data.appointments) || [];
        state.loaded = true;
      })
      .catch(function(err){
        state.list = state.list || [];
        toast('Appointments could not load. Deploy the new backend version, then refresh. (' + (err.message||err) + ')', 'error');
      })
      .then(function(){ state.loading = false; render(); });
  }
  function enriched(){
    var now = new Date();
    return state.list.map(function(a){
      var p = patientById(a.patientId);
      var copy = Object.assign({}, a);
      copy._patient = p;
      copy._status = computeStatus(a, p, now);
      return copy;
    }).sort(function(a,b){ return (a.date+a.time).localeCompare(b.date+b.time); });
  }

  /* ---------- styles ---------- */
  function injectStyles(){
    if (document.getElementById('appt-styles')) return;
    var s = document.createElement('style'); s.id = 'appt-styles';
    s.textContent = [
      '.appt-pill{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:.04em}',
      '.appt-chip{padding:8px 13px;border-radius:999px;border:1.5px solid #e2e8f0;background:#fff;font-size:12px;font-weight:800;color:#475569;cursor:pointer}',
      '.appt-chip.on{background:#4f46e5;border-color:#4f46e5;color:#fff}',
      '.appt-chip.free{border-color:#34d399;color:#047857}',
      '.appt-chip.full{opacity:.38;text-decoration:line-through}',
      '.appt-block{border-radius:12px;padding:6px 8px;font-size:11px;line-height:1.25;cursor:pointer;border-left:4px solid #6366f1;background:#eef2ff;margin:2px;overflow:hidden}',
      '.appt-block.assessment{background:#f5f3ff;border-left-color:#8b5cf6}',
      '.appt-block.reassessment{background:#fdf2f8;border-left-color:#ec4899}',
      '.appt-block.arrived{background:#ecfdf5;border-left-color:#059669}',
      '.appt-block.missed{background:#fff1f2;border-left-color:#e11d48}',
      '.appt-block.cancelled{opacity:.45;text-decoration:line-through}',
      '.appt-btn{padding:9px 14px;border-radius:12px;font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:.04em;cursor:pointer;border:none}',
      '.appt-grid{display:grid;grid-template-columns:52px repeat(7,minmax(118px,1fr));min-width:900px}',
      '.appt-cell{border-top:1px solid #eef2f7;border-left:1px solid #eef2f7;min-height:56px;padding:2px}',
      '.appt-cell.today{background:#eef2ff66}',
      '.appt-cell:hover{background:#f8fafc}',
      '@media(max-width:1023px){.appt-desktop{display:none!important}}',
      '@media(min-width:1024px){.appt-mobile{display:none!important}}',
      '#appt-root .flex,.appt-sheet .flex{display:flex}',
      '#appt-root .flex-wrap,.appt-sheet .flex-wrap{flex-wrap:wrap}',
      '#appt-root .items-center,.appt-sheet .items-center{align-items:center}',
      '#appt-root .items-start,.appt-sheet .items-start{align-items:flex-start}',
      '#appt-root .justify-between,.appt-sheet .justify-between{justify-content:space-between}',
      '#appt-root .gap-2,.appt-sheet .gap-2{gap:8px}',
      '#appt-root .gap-3,.appt-sheet .gap-3{gap:12px}',
      '#appt-root .grid,.appt-sheet .grid{display:grid}',
      '#appt-root .grid-cols-2,.appt-sheet .grid-cols-2{grid-template-columns:1fr 1fr}',
      '@media(min-width:1024px){#appt-root .lg\\:grid-cols-2{grid-template-columns:1fr 1fr}}',
      '#appt-root .w-full,.appt-sheet .w-full{width:100%}',
      '#appt-root .flex-1,.appt-sheet .flex-1{flex:1}',
      '#appt-root .truncate,.appt-sheet .truncate{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#appt-root h2{font-size:24px;font-weight:900;margin:0}',
      '#appt-root h3,.appt-sheet h3{font-size:17px;font-weight:900;margin:0}',
      '.appt-sheet label{display:block}',
      '.appt-sheet input[type=text],.appt-sheet input:not([type]){box-sizing:border-box}',
      '.appt-modal{position:fixed;inset:0;z-index:400;background:rgba(15,23,42,.6);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;padding:0}',
      '@media(min-width:640px){.appt-modal{align-items:center;padding:20px}}',
      '.appt-sheet{background:#fff;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;border-radius:26px 26px 0 0;padding:22px}',
      '@media(min-width:640px){.appt-sheet{border-radius:26px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- render ---------- */
  function statusChip(st){
    var map = {Arrived:'background:#ecfdf5;color:#047857',Missed:'background:#fff1f2;color:#be123c',
      Confirmed:'background:#eff6ff;color:#1d4ed8',Booked:'background:#fffbeb;color:#b45309',
      Cancelled:'background:#f1f5f9;color:#64748b'};
    var label = st === 'Arrived' ? 'Arrived ✓ Auto' : st === 'Missed' ? 'Missed ✕ Auto' : st;
    return '<span class="appt-pill" style="' + (map[st]||map.Booked) + '">' + esc(label) + '</span>';
  }
  function typeClass(t){
    t = String(t||'').toLowerCase();
    return t.indexOf('re-') > -1 || t.indexOf('reassess') > -1 ? 'reassessment'
      : t.indexOf('assess') > -1 ? 'assessment' : '';
  }
  function render(){
    var root = document.getElementById('appt-root');
    if (!root) return;
    injectStyles();
    var today = ymd(new Date());
    var all = enriched();
    var todays = all.filter(function(a){ return a.date === today && a._status !== 'Cancelled'; });
    var arrived = todays.filter(function(a){ return a._status === 'Arrived'; }).length;
    var missed = todays.filter(function(a){ return a._status === 'Missed'; }).length;
    var remaining = todays.filter(function(a){ return a._status === 'Booked' || a._status === 'Confirmed'; }).length;
    var weekDays = [];
    for (var i=0;i<7;i++) weekDays.push(addDays(ymd(state.weekStart), i));

    var html = '';
    html += '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">'
      + '<div><h2 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Appointments</h2>'
      + '<p class="text-xs font-bold text-slate-500">Week of ' + esc(fmtDate(weekDays[0])) + ' – ' + esc(fmtDate(weekDays[6])) + '</p></div>'
      + '<div class="flex gap-2">'
      + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.shiftWeek(-7)">‹ Prev</button>'
      + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.goToday()">Today</button>'
      + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.shiftWeek(7)">Next ›</button>'
      + '<button class="appt-btn" style="background:#4f46e5;color:#fff" onclick="PrismAppt.openQuickBook()">+ Book Appointment</button>'
      + '</div></div>';

    html += '<div class="flex flex-wrap gap-2 mb-3">'
      + '<span class="appt-pill" style="background:#eef2ff;color:#4338ca">Today ' + todays.length + '</span>'
      + '<span class="appt-pill" style="background:#ecfdf5;color:#047857">Arrived ✓ Auto ' + arrived + '</span>'
      + '<span class="appt-pill" style="background:#fffbeb;color:#b45309">Remaining ' + remaining + '</span>'
      + '<span class="appt-pill" style="background:#fff1f2;color:#be123c">Missed ✕ Auto ' + missed + '</span>'
      + '<span class="appt-pill" style="background:#ecfdf5;color:#065f46;text-transform:none;letter-spacing:0">Session logged = Arrived ✓ auto · No log after time = Missed ✕ auto</span>'
      + '</div>';

    /* reminder-due strip */
    var due = all.filter(function(a){
      return (a.date === today || a.date === addDays(today,1)) &&
        (a._status === 'Booked' || a._status === 'Confirmed') && !a.reminderSent;
    });
    if (due.length) {
      html += '<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 mb-4">'
        + '<p class="text-xs font-black text-emerald-800 uppercase tracking-wide mb-2">WhatsApp reminders due (' + due.length + ') — one tap to send</p>'
        + due.slice(0,8).map(function(a){
            return '<div class="flex flex-wrap items-center gap-2 py-1.5 border-t border-emerald-100">'
              + '<span class="text-sm font-bold text-slate-800 flex-1 min-w-[180px]">' + esc(a.patientName) + ' · ' + esc(fmtDate(a.date)) + ' ' + esc(fmtTime(a.time)) + '</span>'
              + '<button class="appt-btn" style="background:#22c55e;color:#fff" onclick="PrismAppt.sendReminder(\'' + esc(a.id) + '\')">WhatsApp Reminder</button></div>';
          }).join('')
        + '</div>';
    }

    /* desktop week grid */
    html += '<div class="appt-desktop bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm overflow-x-auto mb-5"><div class="appt-grid">';
    html += '<div></div>' + weekDays.map(function(d){
      var count = all.filter(function(a){ return a.date===d && a._status!=='Cancelled'; }).length;
      var dt = new Date(d+'T00:00:00');
      return '<div class="text-center py-3 ' + (d===today?'bg-indigo-50':'') + '">'
        + '<div class="text-[10px] font-black uppercase ' + (d===today?'text-indigo-600':'text-slate-400') + '">'
        + dt.toLocaleDateString('en-IN',{weekday:'short'}) + '</div>'
        + '<div class="text-xl font-black ' + (d===today?'text-indigo-600':'text-slate-800') + '">' + dt.getDate() + '</div>'
        + '<div class="text-[10px] font-bold text-slate-400">' + count + ' booked</div></div>';
    }).join('');
    HOURS.forEach(function(h){
      var t = String(h).padStart(2,'0') + ':00';
      html += '<div class="text-[10px] font-black text-slate-400 text-right pr-2 pt-2">' + esc(fmtTime(t)) + '</div>';
      weekDays.forEach(function(d){
        var cell = all.filter(function(a){ return a.date===d && String(a.time).slice(0,2)===String(h).padStart(2,'0'); });
        html += '<div class="appt-cell ' + (d===today?'today':'') + '" onclick="PrismAppt.openQuickBook(null,\'' + d + '\',\'' + t + '\')" title="Book here">';
        if (!cell.length) html += '<div class="text-[10px] font-bold text-slate-300 px-1 pt-1">+ Book here</div>';
        cell.forEach(function(a){
          html += '<div class="appt-block ' + typeClass(a.type) + ' ' + a._status.toLowerCase() + '" '
            + 'onclick="event.stopPropagation();PrismAppt.openDetail(\'' + esc(a.id) + '\')">'
            + '<div class="font-black text-slate-800 truncate">' + esc(a.patientName) + '</div>'
            + '<div class="text-slate-500 font-bold">' + esc(fmtTime(a.time)) + ' · ' + esc(a.type||'Session') + '</div>'
            + '<div class="font-black ' + (a._status==='Arrived'?'text-emerald-600':a._status==='Missed'?'text-rose-600':'text-slate-400') + '">'
            + (a._status==='Arrived'?'✓ Arrived':a._status==='Missed'?'✕ Missed':esc(a._status)) + '</div></div>';
        });
        html += '</div>';
      });
    });
    html += '</div></div>';

    /* mobile today list */
    html += '<div class="appt-mobile space-y-2.5 mb-5">'
      + '<h3 class="font-black text-slate-900 dark:text-white">Today — ' + esc(fmtDate(today)) + '</h3>'
      + (todays.length ? todays.map(function(a){
          return '<div class="bg-white dark:bg-slate-900 border border-slate-100 rounded-2xl p-3.5 shadow-sm" onclick="PrismAppt.openDetail(\'' + esc(a.id) + '\')">'
            + '<div class="flex items-center justify-between gap-2"><span class="font-black text-indigo-600">' + esc(fmtTime(a.time)) + '</span>' + statusChip(a._status) + '</div>'
            + '<div class="font-black text-slate-900 dark:text-white mt-1">' + esc(a.patientName) + '</div>'
            + '<div class="text-xs font-bold text-slate-500">' + esc(a.type||'Session') + ' · ' + esc(a.doctor||'') + '</div>'
            + '<button class="appt-btn mt-2.5" style="background:#4f46e5;color:#fff" onclick="event.stopPropagation();PrismAppt.openQuickBook(\'' + esc(a.patientId) + '\')">Book Next</button>'
            + '</div>';
        }).join('')
        : '<p class="text-sm font-bold text-slate-400 py-6 text-center">No appointments today. Tap + Book Appointment.</p>')
      + '</div>';

    /* follow-up sections */
    var reDue = reassessmentDue(patients(), notesMap(), today);
    var missedList = all.filter(function(a){ return a._status==='Missed' && diffDays(a.date, today) <= 30; }).slice(-15).reverse();
    var inactive = inactiveList(patients(), today, 15).slice(0, 15);
    var hf = hideFin();

    html += '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">';
    html += '<div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-4 shadow-sm">'
      + '<h3 class="font-black text-slate-900 dark:text-white mb-1">Re-assessment Due (1 Week)</h3>'
      + '<p class="text-[11px] font-bold text-slate-400 mb-3">' + reDue.length + ' patient(s) due this week</p>'
      + (reDue.length ? reDue.slice(0,10).map(function(x){
          var p = x.patient;
          return '<div class="flex flex-wrap items-center gap-2 py-2 border-t border-slate-100">'
            + '<div class="flex-1 min-w-[170px]"><div class="font-black text-sm text-slate-800 dark:text-white">' + esc(p.name) + ' <span class="text-slate-400 text-[11px]">' + esc(p.id||'') + '</span></div>'
            + '<div class="text-[11px] font-bold ' + (x.overdueDays>0?'text-rose-600':'text-amber-600') + '">'
            + (x.overdueDays>0 ? x.overdueDays+' day(s) overdue' : x.overdueDays===0 ? 'Due today' : 'Due tomorrow')
            + ' · Last assessment ' + esc(fmtDate(x.lastAssessment)) + '</div></div>'
            + '<button class="appt-btn" style="background:#ec4899;color:#fff" onclick="PrismAppt.openQuickBook(\'' + esc(p.id) + '\',null,null,\'Re-assessment\')">Book</button>'
            + '<button class="appt-btn" style="background:#22c55e;color:#fff" onclick="PrismAppt.waReassess(\'' + esc(p.id) + '\')">WhatsApp</button></div>';
        }).join('') : '<p class="text-sm font-bold text-slate-400">No re-assessment due.</p>')
      + '</div>';

    html += '<div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-4 shadow-sm">'
      + '<h3 class="font-black text-slate-900 dark:text-white mb-1">Missed + Inactive Patient Follow-up</h3>'
      + '<p class="text-[11px] font-bold text-slate-400 mb-3">Call / WhatsApp / Rebook to restart</p>';
    if (missedList.length) {
      html += missedList.slice(0,8).map(function(a){
        return '<div class="flex flex-wrap items-center gap-2 py-2 border-t border-slate-100">'
          + '<div class="flex-1 min-w-[170px]"><div class="font-black text-sm text-slate-800 dark:text-white">' + esc(a.patientName) + '</div>'
          + '<div class="text-[11px] font-bold text-rose-600">Missed ' + esc(fmtDate(a.date)) + ' ' + esc(fmtTime(a.time)) + '</div></div>'
          + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.callPatient(\'' + esc(a.phone||'') + '\')">Call</button>'
          + '<button class="appt-btn" style="background:#22c55e;color:#fff" onclick="PrismAppt.waMissed(\'' + esc(a.id) + '\')">WhatsApp</button>'
          + '<button class="appt-btn" style="background:#4f46e5;color:#fff" onclick="PrismAppt.openQuickBook(\'' + esc(a.patientId) + '\')">Rebook</button></div>';
      }).join('');
    }
    if (inactive.length) {
      html += inactive.slice(0,8).map(function(x){
        var p = x.patient;
        var extra = '';
        if (!hf && Number(p.outstandingDue) > 0) extra += ' · Due ₹' + Math.round(Number(p.outstandingDue)).toLocaleString('en-IN');
        if (Number(p.sessionsRemaining) > 0) extra += ' · ' + p.sessionsRemaining + ' session(s) left';
        return '<div class="flex flex-wrap items-center gap-2 py-2 border-t border-slate-100">'
          + '<div class="flex-1 min-w-[170px]"><div class="font-black text-sm text-slate-800 dark:text-white">' + esc(p.name) + ' <span class="text-slate-400 text-[11px]">' + esc(p.id||'') + '</span></div>'
          + '<div class="text-[11px] font-bold text-amber-600">No session for ' + x.gapDays + ' days · Last ' + esc(fmtDate(x.lastSession)) + esc(extra) + '</div></div>'
          + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.callPatient(\'' + esc(p.phone||'') + '\')">Call</button>'
          + '<button class="appt-btn" style="background:#22c55e;color:#fff" onclick="PrismAppt.waInactive(\'' + esc(p.id) + '\')">WhatsApp</button>'
          + '<button class="appt-btn" style="background:#4f46e5;color:#fff" onclick="PrismAppt.openQuickBook(\'' + esc(p.id) + '\')">Rebook</button></div>';
      }).join('');
    }
    if (!missedList.length && !inactive.length) html += '<p class="text-sm font-bold text-slate-400">No missed or inactive patients.</p>';
    html += '</div></div>';

    root.innerHTML = html;
    if (window.lucide) try { lucide.createIcons({root: root}); } catch(e){}
  }

  /* ---------- Quick Book ---------- */
  function closeModal(id){ var el = document.getElementById(id); if (el) el.remove(); }
  function openQuickBook(patientId, date, time, type, existingId){
    injectStyles();
    var p = patientId ? patientById(patientId) : null;
    var ex = existingId ? state.list.filter(function(a){ return a.id===existingId; })[0] : null;
    if (ex && !p) p = patientById(ex.patientId);
    state.qb = {
      patient: p || null,
      date: date || (ex && ex.date) || ymd(new Date()),
      time: time || (ex && ex.time) || '10:00',
      doctor: (ex && ex.doctor) || (p && p.doctor) || doctors()[0],
      type: type || (ex && ex.type) || 'Session',
      repeat: false, existingId: existingId || null, query: p ? p.name : ''
    };
    renderQuickBook();
  }
  function qbBookedTimes(){
    var q = state.qb;
    return state.list.filter(function(a){
      return a.date===q.date && !/cancel/i.test(a.status||'') && a.id !== q.existingId &&
        String(a.doctor||'').toLowerCase() === String(q.doctor||'').toLowerCase();
    }).map(function(a){ return a.time; });
  }
  function renderQuickBook(){
    closeModal('appt-qb-modal');
    var q = state.qb; if (!q) return;
    var today = ymd(new Date());
    var dayChips = [0,1,2,3].map(function(n){
      var d = addDays(today, n);
      var label = n===0 ? 'Today ' : n===1 ? 'Tomorrow ' : '';
      return '<button class="appt-chip ' + (q.date===d?'on':'') + '" onclick="PrismAppt.qbSet(\'date\',\'' + d + '\')">'
        + label + new Date(d+'T00:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric'}) + '</button>';
    }).join('');
    var booked = qbBookedTimes();
    var timeChips = HOURS.map(function(h){
      var t = String(h).padStart(2,'0')+':00';
      var full = booked.indexOf(t) > -1;
      return '<button class="appt-chip ' + (q.time===t?'on':full?'full':'free') + '" onclick="PrismAppt.qbSet(\'time\',\'' + t + '\')">'
        + esc(fmtTime(t)) + '</button>';
    }).join('');
    var docChips = doctors().map(function(d){
      return '<button class="appt-chip ' + (q.doctor===d?'on':'') + '" onclick="PrismAppt.qbSet(\'doctor\',this.dataset.v)" data-v="' + esc(d) + '">' + esc(d) + '</button>';
    }).join('');
    var typeChips = ['Session','Assessment','Re-assessment'].map(function(t){
      return '<button class="appt-chip ' + (q.type===t?'on':'') + '" onclick="PrismAppt.qbSet(\'type\',\'' + t + '\')">' + t + '</button>';
    }).join('');
    var matches = [];
    if (q.query && q.query.trim().length >= 2 && (!q.patient || q.patient.name !== q.query)) {
      var needle = q.query.trim().toLowerCase();
      matches = patients().filter(function(p){
        return String(p.name).toLowerCase().indexOf(needle) > -1 ||
               String(p.id||'').toLowerCase().indexOf(needle) > -1 ||
               phone10(p.phone).indexOf(needle.replace(/\D/g,'')) > -1 && needle.replace(/\D/g,'').length >= 4;
      }).slice(0, 6);
    }
    var el = document.createElement('div');
    el.id = 'appt-qb-modal'; el.className = 'appt-modal';
    el.onclick = function(e){ if (e.target === el) closeModal('appt-qb-modal'); };
    el.innerHTML = '<div class="appt-sheet">'
      + '<div class="flex items-start justify-between mb-1"><div>'
      + '<h3 class="text-lg font-black text-slate-900">' + (q.existingId ? 'Reschedule Appointment' : 'Quick Book') + '</h3>'
      + '<p class="text-xs font-bold text-slate-400">One tap — patient, day, time. Done.</p></div>'
      + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.closeQuickBook()">✕</button></div>'
      + '<label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Patient</label>'
      + '<input id="appt-qb-search" value="' + esc(q.query) + '" placeholder="Search name, ID or mobile…" '
      + 'oninput="PrismAppt.qbSearch(this.value)" style="width:100%;box-sizing:border-box;margin:4px 0 8px;padding:14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:16px;font-weight:700;color:#1e293b;outline:none">'
      + (matches.length ? '<div class="mb-2 border border-slate-100 rounded-2xl overflow-hidden">' + matches.map(function(p){
          return '<button class="w-full text-left px-3.5 py-2.5 hover:bg-indigo-50 font-bold text-sm text-slate-800" '
            + 'onclick="PrismAppt.qbPick(\'' + esc(p.id) + '\')">' + esc(p.name)
            + ' <span class="text-slate-400 text-xs">' + esc(p.id||'') + ' · ' + esc(p.phone||'') + '</span></button>';
        }).join('') + '</div>' : '')
      + (q.patient ? '<div class="bg-indigo-50 border border-indigo-100 rounded-2xl p-3 mb-3 text-sm">'
          + '<span class="font-black text-slate-900">' + esc(q.patient.name) + '</span> '
          + '<span class="text-slate-500 font-bold">' + esc(q.patient.id||'') + ' · ' + esc(q.patient.phone||'') + '</span>'
          + '<div class="text-xs font-bold text-slate-500">' + esc(q.patient.diag||'') + '</div></div>' : '')
      + '<label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Day</label>'
      + '<div class="flex flex-wrap gap-2 mt-1.5 mb-3">' + dayChips
      + '<input type="date" value="' + esc(q.date) + '" onchange="PrismAppt.qbSet(\'date\',this.value)" class="appt-chip" style="padding:6px 10px"></div>'
      + '<label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Time (green = free)</label>'
      + '<div class="flex flex-wrap gap-2 mt-1.5 mb-3">' + timeChips + '</div>'
      + '<label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Doctor</label>'
      + '<div class="flex flex-wrap gap-2 mt-1.5 mb-3">' + docChips + '</div>'
      + '<label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Type</label>'
      + '<div class="flex flex-wrap gap-2 mt-1.5 mb-3">' + typeChips + '</div>'
      + (q.existingId ? '' : '<label class="flex items-center justify-between gap-3 bg-slate-50 rounded-2xl p-3.5 mb-3 cursor-pointer">'
          + '<span class="text-sm font-black text-slate-800">Repeat same time — next 6 sessions (daily)</span>'
          + '<input type="checkbox" ' + (q.repeat?'checked':'') + ' onchange="PrismAppt.qbSet(\'repeat\',this.checked)" class="w-5 h-5 accent-emerald-600"></label>')
      + '<button id="appt-qb-book-btn" class="w-full" style="width:100%;padding:16px;border:none;border-radius:16px;background:#4f46e5;color:#fff;font-weight:900;text-transform:uppercase;font-size:13px;letter-spacing:.04em;cursor:pointer;box-shadow:0 10px 24px rgba(79,70,229,.35)" '
      + 'onclick="PrismAppt.qbBook()">' + (q.existingId ? 'Save New Time' : 'Book Appointment') + ' · ' + esc(fmtDate(q.date)) + ' ' + esc(fmtTime(q.time)) + '</button>'
      + '<p class="text-center text-[11px] font-black text-emerald-600 mt-2.5">One click — WhatsApp confirmation opens automatically</p>'
      + '</div>';
    document.body.appendChild(el);
    var inp = document.getElementById('appt-qb-search');
    if (inp && document.activeElement !== inp && !q.patient) inp.focus();
  }
  function qbBook(){
    var q = state.qb;
    if (!q || !q.patient) { toast('Select a patient first.', 'warning'); return; }
    var cand = {date:q.date, time:q.time, doctor:q.doctor};
    var conflicts = slotConflicts(state.list, cand, q.existingId);
    if (conflicts.length && !window.confirm('This slot is already booked for ' + q.doctor + ' (' + conflicts[0].patientName + '). Book anyway?')) return;
    var dup = state.list.some(function(a){
      return a.id !== q.existingId && !/cancel/i.test(a.status||'') &&
        normId(a.patientId) === normId(q.patient.id) && a.date === q.date && a.time === q.time;
    });
    if (dup) { toast('This patient already has an appointment at this time.', 'warning'); return; }
    var btn = document.getElementById('appt-qb-book-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Booking…'; }
    var base = {
      patientId: q.patient.id || '', patientName: q.patient.name,
      phone: phone10(q.patient.phone), doctor: q.doctor, type: q.type,
      time: q.time, status: 'Booked'
    };
    var done = function(firstAppt){
      closeModal('appt-qb-modal');
      toast('Appointment booked for ' + base.patientName + '.', 'success');
      load(true).then(function(){
        if (firstAppt) waOpen(base.phone, waText('confirm', firstAppt));
      });
    };
    var fail = function(err){
      if (btn) { btn.disabled = false; }
      toast('Booking failed: ' + (err.message || err), 'error');
      renderQuickBook();
    };
    if (q.existingId) {
      backend({action:'updateAppointment', id:q.existingId, date:q.date, time:q.time,
               doctor:q.doctor, type:q.type, status:'Booked'})
        .then(function(){ done(Object.assign({}, base, {date:q.date})); }).catch(fail);
      return;
    }
    var dates = q.repeat ? buildRepeatDates(q.date, 6, 1) : [q.date];
    var items = dates.map(function(d){ return Object.assign({}, base, {date:d}); });
    backend({action:'createAppointment', appointments:items})
      .then(function(res){
        var data = (res && res.data) ? res.data : res;
        done((data && data.appointments && data.appointments[0]) || items[0]);
      }).catch(fail);
  }

  /* ---------- detail ---------- */
  function openDetail(id){
    var a = enriched().filter(function(x){ return x.id === id; })[0];
    if (!a) return;
    state.detailId = id;
    closeModal('appt-detail-modal');
    var el = document.createElement('div');
    el.id = 'appt-detail-modal'; el.className = 'appt-modal';
    el.onclick = function(e){ if (e.target === el) closeModal('appt-detail-modal'); };
    el.innerHTML = '<div class="appt-sheet">'
      + '<div class="flex items-start justify-between mb-3"><div>'
      + '<h3 class="text-lg font-black text-slate-900">' + esc(a.patientName) + '</h3>'
      + '<div class="flex gap-2 mt-1.5"><span class="appt-pill" style="background:#f5f3ff;color:#7c3aed">' + esc(a.type||'Session') + '</span>' + statusChip(a._status) + '</div></div>'
      + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.closeDetail()">✕</button></div>'
      + '<div class="space-y-1.5 text-sm font-bold text-slate-600 mb-4">'
      + '<div>Patient ID: <span class="text-slate-900">' + esc(a.patientId||'—') + '</span></div>'
      + '<div>Phone: <span class="text-slate-900">' + esc(a.phone||'—') + '</span></div>'
      + '<div>Diagnosis: <span class="text-slate-900">' + esc((a._patient && a._patient.diag) || '—') + '</span></div>'
      + '<div>Doctor: <span class="text-slate-900">' + esc(a.doctor||'—') + '</span></div>'
      + '<div>Time: <span class="text-slate-900">' + esc(fmtDate(a.date)) + ', ' + esc(fmtTime(a.time)) + ' (45 min)</span></div>'
      + '<div class="text-[11px] text-slate-400">Arrived ✓ auto when session is logged · Missed ✕ auto if no log after time</div></div>'
      + '<div class="grid grid-cols-2 gap-2">'
      + '<button class="appt-btn" style="background:#22c55e;color:#fff" onclick="PrismAppt.sendReminder(\'' + esc(a.id) + '\')">WhatsApp Reminder</button>'
      + '<button class="appt-btn" style="background:#f1f5f9;color:#334155" onclick="PrismAppt.callPatient(\'' + esc(a.phone||'') + '\')">Call</button>'
      + '<button class="appt-btn" style="background:#059669;color:#fff" onclick="PrismAppt.markArrived(\'' + esc(a.id) + '\')">Mark Arrived</button>'
      + '<button class="appt-btn" style="background:#eef2ff;color:#4338ca" onclick="PrismAppt.reschedule(\'' + esc(a.id) + '\')">Reschedule</button>'
      + '<button class="appt-btn" style="background:#4f46e5;color:#fff" onclick="PrismAppt.closeDetail();PrismAppt.openQuickBook(\'' + esc(a.patientId) + '\')">Book Next</button>'
      + '<button class="appt-btn" style="background:#fff1f2;color:#be123c" onclick="PrismAppt.cancelAppt(\'' + esc(a.id) + '\')">Cancel</button>'
      + '</div></div>';
    document.body.appendChild(el);
  }
  function updateStatus(id, status){
    return backend({action:'updateAppointment', id:id, status:status})
      .then(function(){ closeModal('appt-detail-modal'); return load(true); })
      .catch(function(err){ toast('Update failed: ' + (err.message||err), 'error'); });
  }

  /* ---------- public actions ---------- */
  window.PrismAppt = {
    openQuickBook: openQuickBook,
    closeQuickBook: function(){ closeModal('appt-qb-modal'); },
    openDetail: openDetail,
    closeDetail: function(){ closeModal('appt-detail-modal'); },
    shiftWeek: function(n){ state.weekStart = new Date(addDays(ymd(state.weekStart), n) + 'T00:00:00'); render(); },
    goToday: function(){ state.weekStart = startOfDay(new Date()); render(); },
    qbSet: function(k, v){ state.qb[k] = v; renderQuickBook();
      var inp = document.getElementById('appt-qb-search'); if (inp) inp.value = state.qb.query; },
    qbSearch: function(v){
      state.qb.query = v;
      if (state.qb.patient && state.qb.patient.name !== v) state.qb.patient = null;
      var pos = null, inp = document.getElementById('appt-qb-search');
      if (inp) pos = inp.selectionStart;
      renderQuickBook();
      inp = document.getElementById('appt-qb-search');
      if (inp) { inp.focus(); if (pos != null) try { inp.setSelectionRange(pos, pos); } catch(e){} }
    },
    qbPick: function(id){
      var p = patientById(id); if (!p) return;
      state.qb.patient = p; state.qb.query = p.name;
      if (p.doctor) state.qb.doctor = p.doctor;
      renderQuickBook();
    },
    qbBook: qbBook,
    markArrived: function(id){ updateStatus(id, 'Arrived'); },
    cancelAppt: function(id){ if (window.confirm('Cancel this appointment?')) updateStatus(id, 'Cancelled'); },
    reschedule: function(id){ closeModal('appt-detail-modal'); openQuickBook(null, null, null, null, id); },
    callPatient: function(phone){
      var d = phone10(phone); if (!d) { toast('Mobile number not available.', 'warning'); return; }
      window.location.href = 'tel:' + d;
    },
    sendReminder: function(id){
      var a = state.list.filter(function(x){ return x.id===id; })[0]; if (!a) return;
      waOpen(a.phone, waText('reminder', a));
      backend({action:'updateAppointment', id:id, reminderSent:true})
        .then(function(){ a.reminderSent = true; render(); }).catch(function(){});
    },
    waMissed: function(id){
      var a = state.list.filter(function(x){ return x.id===id; })[0];
      if (a) waOpen(a.phone, waText('missed', a));
    },
    waReassess: function(pid){
      var p = patientById(pid); if (p) waOpen(p.phone, waText('reassess', {patientName:p.name}));
    },
    waInactive: function(pid){
      var p = patientById(pid);
      if (p) waOpen(p.phone, 'Hello ' + p.name + ', we have not seen you for some days. Please reply to book your next physiotherapy session at Prism Physiotherapy.\n\nWarm regards,\nTeam *Prism Physiotherapy*');
    },
    render: render, load: load
  };

  /* ---------- Overview + Book Appointment button beside New Patient / Log Session ---------- */
  function injectOverviewButton(){
    var existing = document.getElementById('dash-book-appt-btn');
    var logBtn = document.getElementById('dash-log-session-btn');
    var quick = document.getElementById('dash-quick-actions');
    if (existing && quick) {
      if (existing.parentElement !== quick) quick.appendChild(existing);
      return true;
    }
    if (existing) return false;
    if (logBtn && quick) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'dash-book-appt-btn';
      b.className = logBtn.className;
      b.style.background = 'linear-gradient(135deg,#4f46e5,#2563eb)';
      b.style.color = '#fff';
      b.innerHTML = '<span style="font-weight:900">+ Book Appointment</span>';
      b.addEventListener('click', function(){ openQuickBook(); });
      quick.appendChild(b);
      return true;
    }
    return false;
  }
  var tries = 0;
  var iv = setInterval(function(){
    tries++;
    if (injectOverviewButton() || tries > 40) {
      clearInterval(iv);
      if (false && !document.getElementById('dash-book-appt-btn')) {
        var greet = document.getElementById('overview-greeting-card');
        if (greet) {
          var b2 = document.createElement('button');
          b2.type = 'button'; b2.id = 'dash-book-appt-btn';
          b2.className = 'appt-btn';
          b2.style.cssText = 'background:#4f46e5;color:#fff;margin-left:auto';
          b2.textContent = '+ Book Appointment';
          b2.addEventListener('click', function(){ openQuickBook(); });
          greet.appendChild(b2);
        }
      }
    }
  }, 500);

  /* ---------- switchTab hook ---------- */
  function hookSwitchTab(){
    if (typeof window.switchTab !== 'function' || window.switchTab._apptHooked) return;
    var orig = window.switchTab;
    var wrapped = function(id, btn, isBack){
      var r = orig.apply(this, arguments);
      if (String(id).replace(/^tab-/, '') === 'appointments') {
        var t = document.getElementById('tab-title');
        if (t) t.innerText = 'APPOINTMENTS';
        document.title = 'Prism ClinioSphere | Appointments';
        render();
        load(false);
      }
      return r;
    };
    wrapped._apptHooked = true;
    window.switchTab = wrapped;
  }
  hookSwitchTab();
  setTimeout(hookSwitchTab, 1500);
  setTimeout(hookSwitchTab, 4000);
  document.addEventListener('DOMContentLoaded', function(){ injectStyles(); hookSwitchTab(); });
})();
