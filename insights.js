(function () {
'use strict';
function num(v) { var n = Number(String(v == null ? '' : v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function money(n) { return '₹' + Math.round(num(n)).toLocaleString('en-IN'); }
function ymd(v) {
  if (!v) return '';
  var s = String(v).trim();
  var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + '-' + m[2] + '-' + m[3];
  m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (m) return m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  var d = new Date(s);
  if (isNaN(d.getTime())) return '';
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}
function todayYmd(now) { now = now || new Date(); return now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2); }
function branchOf(p) {
  var id = String((p && (p.id || p.patientId)) || '').toUpperCase();
  if (id.indexOf('PHC') === 0) return 'PHC';
  if (id.indexOf('POC') === 0) return 'POC';
  var b = String((p && p.branch) || '').toUpperCase();
  if (b.indexOf('PHC') >= 0) return 'PHC';
  if (b.indexOf('POC') >= 0) return 'POC';
  return 'Other';
}
function paidOfLog(l) {
  if (!l) return 0;
  var t = String(l[7] || '').toLowerCase();
  var mode = String(l[13] || '').toLowerCase();
  if (mode.indexOf('complimentary') >= 0 || mode.indexOf('pending') >= 0) return 0;
  if (t.indexOf('refund') >= 0) return -Math.abs(num(l[11]) || num(l[15]) || num(l[9]));
  var isPay = t.indexOf('due') >= 0 || t.indexOf('topup') >= 0 || t.indexOf('package') >= 0 || t.indexOf('enrollment') >= 0;
  if (mode.indexOf('wallet') >= 0 && !isPay) return 0;
  if (num(l[11]) > 0) return num(l[11]);
  if (num(l[15]) > 0) return num(l[15]);
  if ((mode.indexOf('cash') >= 0 || mode.indexOf('upi') >= 0 || mode.indexOf('card') >= 0 || mode === '') && num(l[9]) > 0 && !isPay) return num(l[9]);
  return 0;
}
function modeOf(l) {
  var m = String(l[13] || '').toLowerCase();
  if (m.indexOf('upi') >= 0) return 'UPI';
  if (m.indexOf('card') >= 0) return 'Card';
  if (m.indexOf('cash') >= 0) return 'Cash';
  if (m.indexOf('split') >= 0) return 'Split';
  return 'Other';
}
function isSession(l) {
  var t = String(l[7] || '').toLowerCase();
  return (t.indexOf('session') >= 0 || t.indexOf('rehab') >= 0 || t.indexOf('visit') >= 0) && t.indexOf('enrollment') < 0;
}
function topList(map, limit) {
  return Object.keys(map).map(function (k) { return { name: k, count: map[k] }; }).sort(function (a, b) { return b.count - a.count; }).slice(0, limit || 8);
}
function compute(patients, opts) {
  opts = opts || {};
  var now = opts.now || new Date();
  var today = todayYmd(now);
  var monthKey = today.slice(0, 7);
  var lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  var lastMonthKey = todayYmd(lastMonthDate).slice(0, 7);
  var weekStart = todayYmd(new Date(now.getTime() - 6 * 86400000));
  var seen = {};
  var list = (patients || []).filter(function (p) {
    if (!p || !p.name) return false;
    var k = String(p.id || p.name).toUpperCase();
    if (seen[k]) return false;
    seen[k] = 1;
    return true;
  });
  var r = {
    total: list.length, active: 0, closed: 0, newThisMonth: 0, newLastMonth: 0,
    branch: {}, doctorPatients: {}, diagnoses: {}, gender: {}, ageGroups: {},
    collectionToday: 0, collectionWeek: 0, collectionMonth: 0, collectionLastMonth: 0,
    cashMonth: 0, upiMonth: 0, branchCollectionMonth: {}, doctorCollectionMonth: {}, doctorSessionsMonth: {},
    totalDue: 0, walletTotal: 0, refundMonth: 0, discountMonth: 0,
    sessionsToday: 0, sessionsMonth: 0, dayCounts: {}, slotCounts: {}, walkinMonth: 0, bookedMonth: 0,
    monthPatients: {}, monthCollection: {}, packageSizes: {}, renewals: 0, packagePatients: 0,
    topDue: [], inactive: [], packageEnding: [], alerts: [], totalPaidAll: 0
  };
  var phoneSeen = {};
  list.forEach(function (p) {
    var br = branchOf(p);
    r.branch[br] = (r.branch[br] || 0) + 1;
    if (p.closed) r.closed++; else r.active++;
    var enroll = ymd(p.enrollDate) || (p.enrollTime ? todayYmd(new Date(p.enrollTime)) : '');
    if (enroll.slice(0, 7) === monthKey) r.newThisMonth++;
    if (enroll.slice(0, 7) === lastMonthKey) r.newLastMonth++;
    if (enroll) r.monthPatients[enroll.slice(0, 7)] = (r.monthPatients[enroll.slice(0, 7)] || 0) + 1;
    var doc = String(p.doctor || 'Not assigned').trim() || 'Not assigned';
    r.doctorPatients[doc] = (r.doctorPatients[doc] || 0) + 1;
    var diag = String(p.diag || 'Not recorded').trim().slice(0, 60) || 'Not recorded';
    r.diagnoses[diag] = (r.diagnoses[diag] || 0) + 1;
    var g = String(p.gender || '').toLowerCase();
    var gk = g.indexOf('f') === 0 ? 'Female' : g.indexOf('m') === 0 ? 'Male' : 'Not recorded';
    r.gender[gk] = (r.gender[gk] || 0) + 1;
    var age = num(p.age);
    var ak = !age ? 'Not recorded' : age < 18 ? 'Under 18' : age < 40 ? '18-39' : age < 60 ? '40-59' : '60+';
    r.ageGroups[ak] = (r.ageGroups[ak] || 0) + 1;
    var due = num(p.outstandingDue);
    r.totalDue += due;
    if (due > 0) r.topDue.push({ name: p.name, id: p.id || '', due: due, branch: br });
    r.walletTotal += num(p.displayWallet != null ? p.displayWallet : p.walletBalance);
    var remaining = num(p.sessionsRemaining);
    if (!p.closed && remaining > 0 && remaining <= 3) r.packageEnding.push({ name: p.name, id: p.id || '', remaining: remaining });
    var phone = String(p.phone || '').replace(/\D/g, '').slice(-10);
    if (!phone || phone.length < 10) r.alerts.push('Wrong or missing phone: ' + p.name + ' (' + (p.id || '') + ')');
    else if (phoneSeen[phone]) r.alerts.push('Same phone on two records: ' + phoneSeen[phone] + ' and ' + p.name);
    else phoneSeen[phone] = p.name;
    var pkgCount = 0;
    var lastSession = '';
    (p.logs || []).forEach(function (l) {
      var d = ymd(l[8]) || ymd(l[0]);
      var t = String(l[7] || '').toLowerCase();
      var paid = paidOfLog(l);
      r.totalPaidAll += Math.max(0, paid);
      if (d) {
        r.monthCollection[d.slice(0, 7)] = (r.monthCollection[d.slice(0, 7)] || 0) + paid;
        if (d === today) r.collectionToday += paid;
        if (d >= weekStart && d <= today) r.collectionWeek += paid;
        if (d.slice(0, 7) === monthKey) {
          r.collectionMonth += paid;
          r.branchCollectionMonth[br] = (r.branchCollectionMonth[br] || 0) + paid;
          var ldoc = String(l[16] || p.doctor || 'Not assigned').trim() || 'Not assigned';
          if (/^\d+$/.test(ldoc)) ldoc = doc;
          r.doctorCollectionMonth[ldoc] = (r.doctorCollectionMonth[ldoc] || 0) + paid;
          var mode = modeOf(l);
          if (mode === 'Cash') r.cashMonth += paid;
          if (mode === 'UPI') r.upiMonth += paid;
          if (t.indexOf('refund') >= 0) r.refundMonth += Math.abs(paid);
          if (t.indexOf('walk') >= 0) r.walkinMonth++;
        }
        if (d.slice(0, 7) === lastMonthKey) r.collectionLastMonth += paid;
      }
      if ((t.indexOf('enrollment') >= 0 || t.indexOf('package') >= 0) && num(l[10]) > 1) {
        pkgCount++;
        r.packageSizes[String(num(l[10])) + ' sessions'] = (r.packageSizes[String(num(l[10])) + ' sessions'] || 0) + 1;
      }
      if (isSession(l) && d) {
        if (d > lastSession) lastSession = d;
        var dow = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(d + 'T00:00:00').getDay()];
        r.dayCounts[dow] = (r.dayCounts[dow] || 0) + 1;
        var ts = String(l[0] || '');
        var hm = ts.match(/T(\d{2}):/);
        if (hm) r.slotCounts[hm[1] + ':00'] = (r.slotCounts[hm[1] + ':00'] || 0) + 1;
        if (d === today) r.sessionsToday++;
        if (d.slice(0, 7) === monthKey) {
          r.sessionsMonth++;
          var sdoc = String(l[16] || p.doctor || 'Not assigned').trim() || 'Not assigned';
          if (/^\d+$/.test(sdoc)) sdoc = doc;
          r.doctorSessionsMonth[sdoc] = (r.doctorSessionsMonth[sdoc] || 0) + 1;
          if (paid <= 0 && String(l[13] || '').toLowerCase().indexOf('pending') >= 0) r.alerts.push('Session without payment: ' + p.name + ' on ' + d);
        }
      }
    });
    if (pkgCount > 0) r.packagePatients++;
    if (pkgCount > 1) r.renewals++;
    if (!p.closed && lastSession) {
      var days = Math.floor((new Date(today) - new Date(lastSession)) / 86400000);
      if (days >= 15) r.inactive.push({ name: p.name, id: p.id || '', last: lastSession, days: days });
    }
  });
  r.topDue.sort(function (a, b) { return b.due - a.due; });
  r.inactive.sort(function (a, b) { return b.days - a.days; });
  r.avgRevenue = r.total ? Math.round(r.totalPaidAll / r.total) : 0;
  r.renewalRate = r.packagePatients ? Math.round(r.renewals * 100 / r.packagePatients) : 0;
  r.monthKey = monthKey;
  r.lastMonthKey = lastMonthKey;
  var expenses = opts.expenses || [];
  r.expenseMonth = expenses.filter(function (x) { return ymd(x && x.date).slice(0, 7) === monthKey; }).reduce(function (s, x) { return s + num(x && (x.amount != null ? x.amount : x.value)); }, 0);
  var inquiries = opts.inquiries || [];
  r.inquiriesTotal = inquiries.length;
  r.inquiriesConfirmed = inquiries.filter(function (x) { return String((x && (x.status || x[7])) || '').toLowerCase().indexOf('confirm') >= 0; }).length;
  var appts = opts.appointments || [];
  r.apptTotal = appts.length;
  r.apptAttended = appts.filter(function (x) { return /attend|arriv|complete|done/i.test(String((x && (x.status || x[6])) || '')); }).length;
  r.apptNoShow = appts.filter(function (x) { return /no.?show|absent|miss/i.test(String((x && (x.status || x[6])) || '')); }).length;
  return r;
}
function arrow(now, before) {
  if (!before) return '';
  var pct = Math.round((now - before) * 100 / before);
  return (pct >= 0 ? '▲ ' : '▼ ') + Math.abs(pct) + '% vs last month';
}
function card(label, value, sub) {
  return '<div style="background:#fff;border:1px solid #dbeafe;border-top:4px solid #1e40af;border-radius:16px;padding:14px;min-width:0;box-shadow:0 6px 18px rgba(30,64,175,.08)"><div style="font-size:10px;font-weight:800;letter-spacing:.06em;color:#64748b;text-transform:uppercase">' + esc(label) + '</div><div style="font-size:24px;font-weight:800;color:#1e40af;margin-top:4px">' + esc(value) + '</div>' + (sub ? '<div style="font-size:11px;font-weight:700;color:#64748b;margin-top:2px">' + esc(sub) + '</div>' : '') + '</div>';
}
function table(title, rows) {
  if (!rows.length) return '';
  var html = '<div style="background:#fff;border:1px solid #dbeafe;border-radius:16px;padding:16px;box-shadow:0 6px 18px rgba(30,64,175,.06)"><h3 style="margin:0 0 10px;font-size:13px;font-weight:800;color:#1e40af;text-transform:uppercase;letter-spacing:.05em">' + esc(title) + '</h3>';
  rows.forEach(function (row) {
    html += '<div style="display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-top:1px solid #f1f5f9;font-size:13px"><span style="font-weight:700;color:#334155">' + esc(row[0]) + '</span><b style="color:#1e40af;white-space:nowrap">' + esc(row[1]) + '</b></div>';
  });
  return html + '</div>';
}
function bars(title, map) {
  var keys = Object.keys(map).sort().slice(-6);
  if (!keys.length) return '';
  var max = Math.max.apply(null, keys.map(function (k) { return map[k]; }).concat([1]));
  var html = '<div style="background:#fff;border:1px solid #dbeafe;border-radius:16px;padding:16px;box-shadow:0 6px 18px rgba(30,64,175,.06)"><h3 style="margin:0 0 12px;font-size:13px;font-weight:800;color:#1e40af;text-transform:uppercase;letter-spacing:.05em">' + esc(title) + '</h3><div style="display:flex;align-items:flex-end;gap:10px;height:120px">';
  keys.forEach(function (k) {
    var h = Math.max(4, Math.round(map[k] * 100 / max));
    html += '<div style="flex:1;text-align:center"><div style="font-size:10px;font-weight:800;color:#1e40af">' + esc(map[k] >= 1000 ? money(map[k]) : map[k]) + '</div><div style="height:' + h + 'px;background:#1e40af;border-radius:8px 8px 0 0;margin-top:4px"></div><div style="font-size:10px;font-weight:700;color:#64748b;margin-top:4px">' + esc(k) + '</div></div>';
  });
  return html + '</div></div>';
}
function summaryText(r) {
  var topDiag = topList(r.diagnoses, 1)[0];
  return 'Total ' + r.total + ' patients, ' + r.active + ' active and ' + r.closed + ' closed. ' +
    'POC branch has ' + (r.branch.POC || 0) + ' patients and PHC branch has ' + (r.branch.PHC || 0) + ' patients. ' +
    r.newThisMonth + ' new patients joined this month. Collection this month is ' + money(r.collectionMonth) +
    ' (Cash ' + money(r.cashMonth) + ', UPI ' + money(r.upiMonth) + '). Total due is ' + money(r.totalDue) +
    ' and money in wallets is ' + money(r.walletTotal) + '. ' + r.sessionsMonth + ' sessions were done this month. ' +
    (topDiag ? 'Most common diagnosis is ' + topDiag.name + ' with ' + topDiag.count + ' patients. ' : '') +
    r.inactive.length + ' active patients have not visited for 15 or more days and ' + r.packageEnding.length + ' patients have 3 or fewer sessions left.';
}
function answerQuestion(q, r) {
  q = String(q || '').toLowerCase();
  if (q.indexOf('phc') >= 0) return 'PHC branch has ' + (r.branch.PHC || 0) + ' patients. Collection this month from PHC is ' + money(r.branchCollectionMonth.PHC || 0) + '.';
  if (q.indexOf('poc') >= 0) return 'POC branch has ' + (r.branch.POC || 0) + ' patients. Collection this month from POC is ' + money(r.branchCollectionMonth.POC || 0) + '.';
  if (q.indexOf('due') >= 0) return r.topDue.length ? 'Total due is ' + money(r.totalDue) + '. Highest due is ' + r.topDue[0].name + ' with ' + money(r.topDue[0].due) + '.' : 'No due is pending.';
  if (q.indexOf('collection') >= 0 || q.indexOf('money') >= 0 || q.indexOf('income') >= 0) return 'Collection today is ' + money(r.collectionToday) + ', this week is ' + money(r.collectionWeek) + ' and this month is ' + money(r.collectionMonth) + '.';
  if (q.indexOf('inactive') >= 0 || q.indexOf('not come') >= 0 || q.indexOf('follow') >= 0) return r.inactive.length + ' active patients have not visited for 15 or more days.' + (r.inactive[0] ? ' Longest gap is ' + r.inactive[0].name + ' with ' + r.inactive[0].days + ' days.' : '');
  if (q.indexOf('new') >= 0) return r.newThisMonth + ' new patients joined this month. Last month it was ' + r.newLastMonth + '.';
  if (q.indexOf('doctor') >= 0 || q.indexOf('physio') >= 0) { var d = topList(r.doctorPatients, 1)[0]; return d ? d.name + ' has the most patients with ' + d.count + ' patients.' : 'Doctor data is not available.'; }
  var diagHit = Object.keys(r.diagnoses).filter(function (k) { return q.indexOf(k.toLowerCase().split(' ')[0]) >= 0 && k.length > 3; })[0];
  if (diagHit) return diagHit + ' has ' + r.diagnoses[diagHit] + ' patients.';
  if (q.indexOf('diagnos') >= 0 || q.indexOf('condition') >= 0) { var t = topList(r.diagnoses, 3); return 'Top diagnoses are ' + t.map(function (x) { return x.name + ' (' + x.count + ')'; }).join(', ') + '.'; }
  return summaryText(r);
}
function pct(part, total) { return total ? Math.round(part * 100 / total) + '%' : '0%'; }
function monthName(key) {
  var names = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var parts = String(key || '').split('-');
  return (names[Number(parts[1]) - 1] || '') + ' ' + (parts[0] || '');
}
function section(title, inner) {
  return '<section style="background:#fff;border:1px solid #dbeafe;border-radius:16px;padding:18px;margin:14px 0;box-shadow:0 6px 18px rgba(30,64,175,.06);page-break-inside:avoid">' +
    '<h2 style="margin:0 0 12px;font-size:14px;font-weight:800;color:#1e40af;text-transform:uppercase;letter-spacing:.06em;border-bottom:2px solid #dbeafe;padding-bottom:8px">' + esc(title) + '</h2>' + inner + '</section>';
}
function dataTable(headers, rows) {
  if (!rows.length) return '<p style="font-size:13px;color:#64748b;font-weight:600;margin:0">No data recorded for this period.</p>';
  var html = '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:420px"><thead><tr>';
  headers.forEach(function (h, i) {
    html += '<th style="text-align:' + (i === 0 ? 'left' : 'right') + ';padding:8px 10px;background:#1e40af;color:#fff;font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:.04em">' + esc(h) + '</th>';
  });
  html += '</tr></thead><tbody>';
  rows.forEach(function (row, ri) {
    html += '<tr style="background:' + (ri % 2 ? '#f8fafc' : '#fff') + '">';
    row.forEach(function (cell, i) {
      html += '<td style="text-align:' + (i === 0 ? 'left' : 'right') + ';padding:8px 10px;border-bottom:1px solid #e2e8f0;color:#334155;font-weight:' + (i === 0 ? '700' : '800') + '">' + esc(cell) + '</td>';
    });
    html += '</tr>';
  });
  return html + '</tbody></table></div>';
}
function findings(r) {
  var out = [];
  var net = r.collectionMonth - r.expenseMonth;
  out.push('Net position for ' + monthName(r.monthKey) + ' is ' + money(net) + ' after expenses of ' + money(r.expenseMonth) + ' against collection of ' + money(r.collectionMonth) + '.');
  if (r.collectionLastMonth) out.push('Collection is ' + arrow(r.collectionMonth, r.collectionLastMonth).replace(' vs last month', '') + ' compared with last month (' + money(r.collectionLastMonth) + ').');
  out.push(r.newThisMonth + ' new patients were registered this month' + (r.newLastMonth ? ' against ' + r.newLastMonth + ' last month.' : '.'));
  if (r.totalDue > 0) out.push('Outstanding due of ' + money(r.totalDue) + ' across ' + r.topDue.length + ' patients requires follow-up' + (r.topDue[0] ? '; the highest single due is ' + money(r.topDue[0].due) + ' (' + r.topDue[0].name + ').' : '.'));
  else out.push('No outstanding patient due is recorded.');
  if (r.inactive.length) out.push(r.inactive.length + ' active patients have not visited for 15 or more days and should be contacted.');
  if (r.packageEnding.length) out.push(r.packageEnding.length + ' patients have 3 or fewer package sessions remaining; renewal discussion is advised.');
  var topDiag = topList(r.diagnoses, 1)[0];
  if (topDiag) out.push('The most common recorded diagnosis is ' + topDiag.name + ' (' + topDiag.count + ' patients, ' + pct(topDiag.count, r.total) + ' of all patients).');
  return out;
}
function render(r) {
  var grid = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:14px 0';
  var now = new Date();
  var generated = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  var net = r.collectionMonth - r.expenseMonth;
  var html = '<div id="prism-insights-print" style="font-family:Inter,system-ui,-apple-system,sans-serif;color:#0f172a">';
  html += '<header style="background:linear-gradient(135deg,#1e40af,#172f7d);color:#fff;border-radius:18px;padding:22px;box-shadow:0 12px 28px rgba(30,64,175,.22)">' +
    '<div style="font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#bfdbfe">Prism Physiotherapy</div>' +
    '<div style="font-size:26px;font-weight:800;margin-top:4px">Clinic Performance Report</div>' +
    '<div style="font-size:13px;font-weight:700;color:#dbeafe;margin-top:6px">Reporting period: ' + esc(monthName(r.monthKey)) + ' &nbsp;·&nbsp; Generated on ' + esc(generated) + ' &nbsp;·&nbsp; For management review</div></header>';
  html += section('Executive Summary',
    '<p style="font-size:14px;line-height:1.7;color:#334155;margin:0 0 10px">' + esc(summaryText(r)) + '</p>' +
    '<ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.7;color:#334155;font-weight:600">' +
    findings(r).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>');
  html += '<div style="' + grid + '">' +
    card('Total Patients', r.total, r.active + ' active · ' + r.closed + ' closed') +
    card('New This Month', r.newThisMonth, arrow(r.newThisMonth, r.newLastMonth)) +
    card('Collection This Month', money(r.collectionMonth), arrow(r.collectionMonth, r.collectionLastMonth)) +
    card('Net After Expense', money(net), 'Expense ' + money(r.expenseMonth)) +
    card('Sessions This Month', r.sessionsMonth, r.sessionsToday + ' sessions today') +
    card('Total Due', money(r.totalDue), r.topDue.length + ' patients with due') +
    card('In Wallets', money(r.walletTotal), 'Patient wallet balance') +
    card('Average Revenue / Patient', money(r.avgRevenue), 'All time, per registered patient') +
    '</div>';
  html += section('Financial Performance', dataTable(['Item', 'Amount'], [
    ['Collection today', money(r.collectionToday)],
    ['Collection this week', money(r.collectionWeek)],
    ['Collection this month', money(r.collectionMonth)],
    ['Collection last month', money(r.collectionLastMonth)],
    ['Cash received this month', money(r.cashMonth)],
    ['UPI received this month', money(r.upiMonth)],
    ['Expense this month', money(r.expenseMonth)],
    ['Net after expense', money(net)],
    ['Refunds this month', money(r.refundMonth)],
    ['Outstanding patient due', money(r.totalDue)],
    ['Patient wallet balance', money(r.walletTotal)]
  ]));
  var branchRows = ['POC', 'PHC', 'Other'].filter(function (b) { return (r.branch[b] || 0) > 0; }).map(function (b) {
    return [b === 'Other' ? 'Other / Not recorded' : b + ' Branch', r.branch[b] || 0, pct(r.branch[b] || 0, r.total), money(r.branchCollectionMonth[b] || 0), pct(r.branchCollectionMonth[b] || 0, r.collectionMonth)];
  });
  html += section('Branch Performance', dataTable(['Branch', 'Patients', 'Patient Share', 'Collection This Month', 'Collection Share'], branchRows));
  var docNames = {};
  Object.keys(r.doctorPatients).forEach(function (k) { docNames[k] = 1; });
  Object.keys(r.doctorSessionsMonth).forEach(function (k) { docNames[k] = 1; });
  Object.keys(r.doctorCollectionMonth).forEach(function (k) { docNames[k] = 1; });
  var docRows = Object.keys(docNames).map(function (name) {
    var sessions = r.doctorSessionsMonth[name] || 0;
    var collection = r.doctorCollectionMonth[name] || 0;
    return [name, r.doctorPatients[name] || 0, sessions, money(collection), sessions ? money(collection / sessions) : '—'];
  }).sort(function (a, b) { return b[2] - a[2]; });
  html += section('Doctor Performance', dataTable(['Doctor', 'Patients', 'Sessions This Month', 'Collection This Month', 'Collection / Session'], docRows));
  html += '<div style="' + grid + '">' +
    table('Top Diagnoses', topList(r.diagnoses).map(function (x) { return [x.name, x.count + ' (' + pct(x.count, r.total) + ')']; })) +
    table('Age Groups', topList(r.ageGroups, 6).map(function (x) { return [x.name, x.count]; })) +
    table('Gender', topList(r.gender, 4).map(function (x) { return [x.name, x.count]; })) +
    table('Popular Packages', topList(r.packageSizes, 6).map(function (x) { return [x.name, x.count]; })) +
    table('Busiest Days', topList(r.dayCounts, 7).map(function (x) { return [x.name, x.count + ' sessions']; })) +
    table('Busiest Time Slots', topList(r.slotCounts, 6).map(function (x) { return [x.name, x.count + ' sessions']; })) +
    '</div>';
  html += '<div style="' + grid + '">' + bars('New Patients By Month', r.monthPatients) + bars('Collection By Month', r.monthCollection) + '</div>';
  var actions = [];
  r.topDue.slice(0, 10).forEach(function (x) { actions.push(['High', x.name + ' (' + x.id + ')', 'Outstanding due', money(x.due)]); });
  r.packageEnding.slice(0, 10).forEach(function (x) { actions.push(['Medium', x.name + ' (' + x.id + ')', 'Package ending', x.remaining + ' sessions left']); });
  r.inactive.slice(0, 10).forEach(function (x) { actions.push(['Medium', x.name + ' (' + x.id + ')', 'Follow-up due', x.days + ' days since last visit']); });
  html += section('Action List — Due, Package and Follow-up', dataTable(['Priority', 'Patient', 'Action Required', 'Detail'], actions));
  html += section('Operations Summary', dataTable(['Item', 'Count'], [
    ['Package patients', r.packagePatients],
    ['Package renewals', r.renewals],
    ['Renewal rate', r.renewalRate + '%'],
    ['Inquiries recorded', r.inquiriesTotal],
    ['Inquiries confirmed', r.inquiriesConfirmed],
    ['Appointments recorded', r.apptTotal],
    ['Appointments attended', r.apptAttended],
    ['No-show appointments', r.apptNoShow]
  ]));
  if (r.alerts.length) {
    html += '<div style="background:#fff1f2;border:1px solid #fecdd3;border-radius:16px;padding:16px;margin:14px 0;page-break-inside:avoid"><h3 style="margin:0 0 8px;font-size:13px;font-weight:800;color:#9f1239;text-transform:uppercase">Data Alerts</h3>' +
      r.alerts.slice(0, 20).map(function (a) { return '<div style="font-size:13px;font-weight:700;color:#881337;padding:4px 0">' + esc(a) + '</div>'; }).join('') + '</div>';
  }
  html += '<div id="prism-insights-ask-box" style="background:#fff;border:1px solid #dbeafe;border-radius:16px;padding:16px;box-shadow:0 6px 18px rgba(30,64,175,.06);margin:14px 0"><h3 style="margin:0 0 10px;font-size:13px;font-weight:800;color:#1e40af;text-transform:uppercase">Ask a Question</h3>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="prism-insights-q" placeholder="Example: PHC patients, highest due, collection this month" style="flex:1;min-width:220px;padding:12px;border:1px solid #cbd5e1;border-radius:12px;font-family:Inter,system-ui,-apple-system,sans-serif;font-size:14px">' +
    '<button id="prism-insights-ask" style="background:#1e40af;color:#fff;border:0;border-radius:12px;padding:12px 20px;font-weight:800;cursor:pointer;font-family:Inter,system-ui,-apple-system,sans-serif">Ask</button></div>' +
    '<p id="prism-insights-answer" style="font-size:14px;font-weight:700;color:#334155;line-height:1.6"></p></div>';
  html += '<footer style="font-size:11.5px;color:#64748b;font-weight:600;line-height:1.6;padding:4px 2px 10px">Source: Prism PMS records loaded at the time of generation. Figures are calculated from patient, session, payment and expense entries available in the system. Please verify any figure against the clinic register before external use.</footer>';
  html += '</div>';
  return html;
}
function reportDocument(r) {
  var body = render(r).replace(/<div id="prism-insights-ask-box"[\s\S]*?<\/div><footer/, '<footer');
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Prism Physiotherapy — Clinic Performance Report — ' + esc(monthName(r.monthKey)) + '</title>' +
    '<style>@page{size:A4;margin:14mm}body{margin:0;padding:24px;background:#f8fafc;font-family:Inter,system-ui,-apple-system,sans-serif}' +
    '@media print{body{background:#fff;padding:0}section,header{box-shadow:none!important}}</style></head><body>' + body + '</body></html>';
}
function collectPatients() {
  var src = (typeof window !== 'undefined' && window.patientLookup) || {};
  return Object.keys(src).map(function (k) { return src[k]; });
}
function open() {
  var old = document.getElementById('prism-insights-overlay');
  if (old) old.remove();
  var r = compute(collectPatients(), {
    expenses: window.financeExpenses || [],
    inquiries: window.inquiries || window.inquiryList || [],
    appointments: window.appointments || window.appointmentsList || []
  });
  var overlay = document.createElement('div');
  overlay.id = 'prism-insights-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,.65);overflow:auto;padding:16px;font-family:Inter,system-ui,-apple-system,sans-serif';
  overlay.innerHTML = '<div style="max-width:1180px;margin:0 auto;background:#f8fafc;border-radius:22px;padding:18px">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">' +
    '<div style="font-size:20px;font-weight:800;color:#1e40af">Insights — Formal Report</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button id="prism-insights-download" style="background:#1e40af;color:#fff;border:0;border-radius:12px;padding:10px 16px;font-weight:800;cursor:pointer;font-family:Inter,system-ui,-apple-system,sans-serif">Download Report</button>' +
    '<button id="prism-insights-print-btn" style="background:#16a34a;color:#fff;border:0;border-radius:12px;padding:10px 16px;font-weight:800;cursor:pointer;font-family:Inter,system-ui,-apple-system,sans-serif">Print Report</button>' +
    '<button id="prism-insights-close" aria-label="Close Insights" style="background:#dc2626;color:#fff;border:0;border-radius:12px;padding:10px 16px;font-weight:800;cursor:pointer;font-family:Inter,system-ui,-apple-system,sans-serif">Close &times;</button></div></div>' +
    render(r) + '</div>';
  document.body.appendChild(overlay);
  document.getElementById('prism-insights-close').onclick = function () { overlay.remove(); };
  overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('prism-insights-print-btn').onclick = function () {
    var w = window.open('', '_blank');
    if (!w) { window.print(); return; }
    w.document.write(reportDocument(r));
    w.document.close();
    w.focus();
    setTimeout(function () { w.print(); }, 350);
  };
  document.getElementById('prism-insights-download').onclick = function () {
    var blob = new Blob([reportDocument(r)], { type: 'text/html' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'prism-clinic-performance-report-' + r.monthKey + '.html';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  var ask = document.getElementById('prism-insights-ask');
  var input = document.getElementById('prism-insights-q');
  function doAsk() { document.getElementById('prism-insights-answer').textContent = answerQuestion(input.value, r); }
  ask.onclick = doAsk;
  input.onkeydown = function (e) { if (e.key === 'Enter') doAsk(); };
}
if (typeof window !== 'undefined') {
  window.PrismInsights = { open: open, compute: compute, answerQuestion: answerQuestion, summaryText: summaryText, render: render, reportDocument: reportDocument };
  window.openPrismInsights = open;
  window.openInsights = open;
}
if (typeof module !== 'undefined' && module.exports) module.exports = { compute: compute, answerQuestion: answerQuestion, summaryText: summaryText, branchOf: branchOf, render: render, reportDocument: reportDocument };
})();
