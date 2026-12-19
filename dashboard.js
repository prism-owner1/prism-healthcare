/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  var ICONS = {
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/></svg>',
    activity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h4l2.5-6 4 12L17 12h3"/></svg>',
    rupee:'<span class="dash-rupee-ico" aria-hidden="true">₹</span>',
    users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.4c1.6.7 2.6 2.2 3 4.6"/></svg>',
    warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 2.8 20h18.4Z"/><path d="M12 10v4.5M12 17.2v.3"/></svg>',
    chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };
  function $(id){ return document.getElementById(id); }
  function $$(sel, root){ return Array.prototype.slice.call((root||document).querySelectorAll(sel)); }
  function num(v){
    if (typeof toNum === "function") { try { return toNum(v) || 0; } catch(e){} }
    return Number(String(v == null ? "" : v).replace(/[^0-9.\-]/g,"")) || 0;
  }
  function inr(n){ return "₹" + Math.round(n || 0).toLocaleString("en-IN"); }
  function ymdOf(v){
    if (typeof normDateYMD === "function") { try { return normDateYMD(v) || ""; } catch(e){} }
    return String(v || "").slice(0,10);
  }
  function todayYMD(){
    if (typeof getLocalISOString === "function") { try { return getLocalISOString(); } catch(e){} }
    var d = new Date();
    return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  }
  function rows(){
    try { return (typeof globalData !== "undefined" && Array.isArray(globalData)) ? globalData : []; }
    catch(e){ return []; }
  }
  function rowKind(r){
    var type = String((r && r[7]) || "").trim().toLowerCase();
    var purchased = num(r && r[10]), adv = num(r && r[11]);
    var isDueOrTopup = type.indexOf("due") >= 0 || type.indexOf("balance credit") >= 0 ||
      type.indexOf("settlement") >= 0 || type.indexOf("topup") >= 0 || type.indexOf("wallet top") >= 0;
    var isPkg = type === "enrollment (package)" || type === "package added" ||
      (type === "enrollment" && (purchased > 1 || adv > 0));
    var excluded = type === "case closed" || type === "case restarted" || type === "bill issued";
    return { type:type, excluded:excluded, nonSession:(isDueOrTopup || isPkg) };
  }
  function isSessionFeeRow(r){
    if (!r) return false;
    var k = rowKind(r);
    return !k.excluded && !k.nonSession && num(r[9]) > 0;
  }
  function isSessionRow(r){
    if (!r) return false;
    var k = rowKind(r);
    if (k.excluded || k.nonSession) return false;
    return num(r[9]) > 0 || k.type.indexOf("session") >= 0 ||
      k.type.indexOf("rehab") >= 0 || k.type === "enrollment";
  }
  var selectedDashDate = "";
  function patientsForDate(dateYMD){
    var seen = {}, out = [];
    rows().forEach(function(r){
      if (!r || ymdOf(r[8]) !== dateYMD || !isSessionRow(r)) return;
      var name = String(r[2] || "").trim(); if (!name) return;
      var id = String(r[1] || "").trim();
      var key = (id.toUpperCase() || name.toUpperCase());
      if (seen[key]) return; seen[key] = 1;
      out.push({ name:name, id:id });
    });
    return out;
  }
  function todayPatients(){ return patientsForDate(todayYMD()); }
  function selectedPatientsDate(){
    var today = todayYMD();
    return (selectedDashDate && selectedDashDate < today) ? selectedDashDate : today;
  }
  function dashDateObj(ymd){
    var p = String(ymd || "").split("-");
    return new Date(Number(p[0]) || 1970, (Number(p[1]) || 1) - 1, Number(p[2]) || 1);
  }
  function dashDateTitle(ymd){
    var d = dashDateObj(ymd);
    var label = d.toLocaleDateString("en-GB", {weekday:"short"}) + ", " +
      d.toLocaleDateString("en-GB", {day:"numeric", month:"short"});
    if (d.getFullYear() !== new Date().getFullYear()) label += " " + d.getFullYear();
    return label;
  }
  function syncTodayDateControls(){
    var dateYMD = selectedPatientsDate(), isToday = dateYMD === todayYMD();
    var title = $("dash-today-title");
    if (title) title.textContent = isToday ? "Today's Patients" : "Patients \u2014 " + dashDateTitle(dateYMD);
    var hint = $("dash-today-hint");
    if (hint) hint.textContent = dashDateObj(dateYMD).toLocaleDateString("en-GB",
      {weekday:"long", day:"numeric", month:"short"});
    var input = $("dash-today-dateinput");
    if (input){
      input.max = todayYMD();
      if (document.activeElement !== input && input.value !== dateYMD) input.value = dateYMD;
    }
    var backRow = $("dash-today-backrow");
    if (backRow) backRow.classList.toggle("show", !isToday);
    var viewAll = $("dash-today-viewall");
    if (viewAll) viewAll.textContent = isToday
      ? "View all patients today \u2192"
      : "View all patients on " + dashDateObj(dateYMD).toLocaleDateString("en-GB",
          {day:"numeric", month:"short"}) + " \u2192";
    var card = $("dash-today-card");
    if (card) card.setAttribute("aria-label",
      isToday ? "Today's patients" : "Patients on " + dashDateTitle(dateYMD));
  }

  var chartPeriod = "week", chartSignature = "", todaySignature = "";
  function chartData(period){
    var now = new Date(), buckets = [], byKey = {};
    function add(key,label,title){
      var b = {key:key,label:label,title:title || label,period:period,poc:0,phc:0};
      buckets.push(b); byKey[key]=b;
    }
    if (period === "week"){
      for (var i=6;i>=0;i--){
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate()-i);
        var key = d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
        add(key, d.toLocaleDateString("en-GB",{weekday:"short"}),
            d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}));
      }
    } else if (period === "month"){
      for (var m=5;m>=0;m--){
        var md = new Date(now.getFullYear(), now.getMonth()-m, 1);
        add(md.getFullYear()+"-"+String(md.getMonth()+1).padStart(2,"0"),
            md.toLocaleDateString("en-GB",{month:"short"}),
            md.toLocaleDateString("en-GB",{month:"long",year:"numeric"}));
      }
    } else {
      for (var y=3;y>=0;y--) add(String(now.getFullYear()-y), String(now.getFullYear()-y));
    }
    rows().forEach(function(r){
      if (!isSessionFeeRow(r)) return;
      var date = ymdOf(r[8]); if (!date) return;
      var key = period === "week" ? date : (period === "month" ? date.slice(0,7) : date.slice(0,4));
      var b = byKey[key]; if (!b) return;
      var id = String(r[1] || "");
      if (id.indexOf("POC") === 0) b.poc += num(r[9]);
      else if (id.indexOf("PHC") === 0) b.phc += num(r[9]);
    });
    return buckets;
  }
  function fmtShort(n){
    n = Math.round(n || 0);
    if (n >= 100000) return "₹" + (n/100000).toFixed(n % 100000 ? 1 : 0).replace(/\.0$/,"") + "L";
    if (n >= 1000) return "₹" + (n/1000).toFixed(1).replace(/\.0$/,"") + "k";
    return "₹" + n;
  }
  function drawChart(force){
    var svg = $("dash-collection-chart"); if (!svg) return;
    var data = chartData(chartPeriod);
    var sig = chartPeriod + "|" + data.map(function(b){return b.poc+":"+b.phc;}).join(",");
    if (!force && sig === chartSignature) return;
    chartSignature = sig;
    var NS = "http://www.w3.org/2000/svg";
    function el(tag, attrs, text){
      var n = document.createElementNS(NS, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (text != null) n.textContent = text;
      return n;
    }
    var W=720,H=300,padL=58,padR=14,padT=30,padB=36,plotW=W-padL-padR,plotH=H-padT-padB;
    var totals = data.map(function(b){return b.poc+b.phc;});
    var max = Math.max.apply(null, totals.concat([1])) * 1.18;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    for (var g=0;g<=4;g++){
      var y = padT + plotH - (plotH*g/4);
      svg.appendChild(el("line",{x1:padL,x2:W-padR,y1:y,y2:y,stroke:"#e8eef5","stroke-width":1}));
      svg.appendChild(el("text",{x:padL-9,y:y+4,"text-anchor":"end","font-size":12,"font-weight":600,fill:"#8a99b0"},
        fmtShort(Math.round(max*g/4))));
    }
    var defs = el("defs",{});
    [["dash-stripe-poc","#037fc0","#2b97cf"],["dash-stripe-phc","#f08a24","#f6a24d"]].forEach(function(p){
      var pat = el("pattern",{id:p[0],width:11,height:11,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"});
      pat.appendChild(el("rect",{x:0,y:0,width:11,height:11,fill:p[1]}));
      pat.appendChild(el("rect",{x:0,y:0,width:2.2,height:11,fill:p[2]}));
      defs.appendChild(pat);
    });
    svg.appendChild(defs);
    var slot = plotW/data.length, barW = Math.min(64, slot*0.52);
    var maxIdx = totals.indexOf(Math.max.apply(null, totals));
    data.forEach(function(b,i){
      var cx = padL + slot*i + slot/2, x = cx - barW/2, base = padT + plotH;
      var hPoc = plotH*b.poc/max, hPhc = plotH*b.phc/max;
      var r = barW/2, topY = base-hPoc-hPhc;
      var gEl = el("g",{"class":"dash-bar",tabindex:"0",role:"button",
        "aria-label":(b.title || b.label)+" collection details, total "+inr(totals[i]),
        "data-dash-period-key":b.key,"data-dash-period-type":b.period});
      gEl.appendChild(el("title",{}, b.label+" — POC "+inr(b.poc)+" · PHC "+inr(b.phc)+" · Total "+inr(totals[i])));
      gEl.appendChild(el("rect",{"class":"dash-bar-hit",x:padL+slot*i,y:padT,
        width:slot,height:plotH,rx:10}));
      (function(bucket){
        gEl.addEventListener("click", function(){ openPeriodDetail(bucket); });
        gEl.addEventListener("keydown", function(ev){
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openPeriodDetail(bucket);
          }
        });
      })(b);
      gEl.appendChild(el("rect",{x:x,y:padT,width:barW,height:plotH,rx:r,fill:"#e9edeb"}));
      if (hPoc > 0){
        var pocTop = base-hPoc, pocRx = hPhc > 0 ? 0 : r;
        gEl.appendChild(el("path",{d:"M"+x+" "+(base-r)+" Q"+x+" "+base+" "+(x+r)+" "+base+
          " H"+(x+barW-r)+" Q"+(x+barW)+" "+base+" "+(x+barW)+" "+(base-r)+
          " V"+(pocTop+pocRx)+(pocRx?" Q"+(x+barW)+" "+pocTop+" "+(x+barW-r)+" "+pocTop+
          " H"+(x+r)+" Q"+x+" "+pocTop+" "+x+" "+(pocTop+pocRx):" H"+x)+" Z",fill:"url(#dash-stripe-poc)"}));
      }
      if (hPhc > 0)
        gEl.appendChild(el("path",{d:"M"+x+" "+(base-hPoc)+" V"+(topY+r)+" Q"+x+" "+topY+" "+(x+r)+" "+topY+
          " H"+(x+barW-r)+" Q"+(x+barW)+" "+topY+" "+(x+barW)+" "+(topY+r)+" V"+(base-hPoc)+" Z",fill:"url(#dash-stripe-phc)"}));
      if (totals[i] > 0){
        gEl.appendChild(el("circle",{cx:cx,cy:topY,r:8,fill:hPhc>0?"#f08a24":"#037fc0",stroke:"#fff","stroke-width":3.5}));
        if (i === maxIdx){
          var tw = 118, tx = Math.max(padL, Math.min(cx-tw/2, W-padR-tw)), ty = Math.max(2, topY-58);
          gEl.appendChild(el("path",{d:"M"+(cx-7)+" "+(ty+44)+" L"+cx+" "+(ty+54)+" L"+(cx+7)+" "+(ty+44)+" Z",fill:"#0b3d3a"}));
          gEl.appendChild(el("rect",{x:tx,y:ty,width:tw,height:46,rx:13,fill:"#0b3d3a"}));
          gEl.appendChild(el("text",{x:tx+tw/2,y:ty+18,"text-anchor":"middle","font-size":11,"font-weight":600,fill:"#bfe3dd"},b.label));
          gEl.appendChild(el("text",{x:tx+tw/2,y:ty+38,"text-anchor":"middle","font-size":16,"font-weight":800,fill:"#fff"},fmtShort(totals[i])));
        } else {
          gEl.appendChild(el("text",{x:cx,y:topY-16,"text-anchor":"middle","font-size":12.5,"font-weight":800,fill:"#16233a"},fmtShort(totals[i])));
        }
      }
      gEl.appendChild(el("text",{x:cx,y:base+23,"text-anchor":"middle","font-size":13,"font-weight":650,fill:"#6b7a90"},b.label));
      svg.appendChild(gEl);
    });
    var hints = {week:"Last 7 days · POC + PHC combined",month:"Last 6 months · POC + PHC combined",year:"Last 4 years · POC + PHC combined"};
    if ($("dash-chart-hint")) $("dash-chart-hint").textContent = hints[chartPeriod];
    if ($("dash-chart-total")) $("dash-chart-total").textContent =
      "Total " + inr(totals.reduce(function(a,b){return a+b;},0));
  }

  function periodDateMatches(period, key, date){
    if (!date) return false;
    if (period === "week") return date === key;
    if (period === "month") return date.slice(0,7) === key;
    return date.slice(0,4) === key;
  }
  function paymentAmount(r){
    try { if (typeof paidOfLog === "function") return num(paidOfLog(r)); } catch(e){}
    var mode = String((r && r[13]) || "").trim().toLowerCase();
    if (mode === "pending" || mode === "complimentary") return 0;
    var a = num(r && r[11]); if (a > 0) return a;
    a = num(r && r[15]); if (a > 0) return a;
    a = num(r && r[16]); return a > 0 ? a : 0;
  }
  /* Due / wallet top-up / package payments are excluded from Actual
     Payment (session-fee basis), so they are shown separately and
     Total Received = Actual Payment + Total Other Payments. */
  function otherPaymentsFor(bucket){
    var due = 0, wallet = 0, pkg = 0;
    rows().forEach(function(r){
      if (!r || !periodDateMatches(bucket.period, bucket.key, ymdOf(r[8]))) return;
      var k = rowKind(r);
      if (k.excluded) return;
      var amt = paymentAmount(r);
      if (!(amt > 0)) return;
      var t = k.type;
      if (t.indexOf("topup") >= 0 || t.indexOf("wallet top") >= 0) wallet += amt;
      else if (t === "enrollment (package)" || t === "package added" ||
               (t === "enrollment" && (num(r[10]) > 1 || num(r[11]) > 0))) pkg += amt;
      else if (t.indexOf("due") >= 0 || t.indexOf("balance credit") >= 0 ||
               t.indexOf("settlement") >= 0) due += amt;
    });
    return { due: due, wallet: wallet, pkg: pkg, total: due + wallet + pkg };
  }
  function periodFinance(bucket){
    var actual = (bucket.poc || 0) + (bucket.phc || 0);
    var fin = window.__dashFinance || {};
    var commission = 0, commissionPaid = 0, expenditure = 0, financeReady = false;
    try {
      if (bucket.period === "month" && typeof fin.month === "function") {
        var mt = fin.month(bucket.key) || {};
        commission = num(mt.commission);
        commissionPaid = num(mt.commissionPaid);
        expenditure = num(mt.expenditure);
        financeReady = true;
      } else if (bucket.period === "year" && typeof fin.year === "function") {
        var yt = fin.year(bucket.key) || {};
        commissionPaid = num(yt.commissionPaid);
        expenditure = num(yt.expenditure);
        /* Sum Finance monthly commission so year uses the same eligibility
           rule as the Finance month screen. */
        if (typeof fin.month === "function") {
          for (var mm = 1; mm <= 12; mm++) {
            var mk = bucket.key + "-" + String(mm).padStart(2, "0");
            commission += num((fin.month(mk) || {}).commission);
          }
        } else {
          commission = num(yt.commission);
        }
        financeReady = true;
      } else {
        if (bucket.period === "week" && typeof fin.daily === "function") {
          commission = num((fin.daily(bucket.key) || {}).totalCommission);
          financeReady = true;
        }
        (window.financeExpenses || []).forEach(function(x){
          if (!periodDateMatches(bucket.period, bucket.key, ymdOf(x && x.date))) return;
          var amount = num(x && x.amount);
          expenditure += amount;
          var isCommission = typeof fin.isCommissionExpense === "function"
            ? fin.isCommissionExpense(x)
            : String((x && x.category) || "").trim().toLowerCase() === "commission";
          if (isCommission) commissionPaid += amount;
        });
      }
    } catch(e) { /* show zeroes below, never invented numbers */ }
    var otherExpenses = expenditure - commissionPaid;
    var other = otherPaymentsFor(bucket);
    return {
      other: other,
      totalReceived: actual + other.total,
      actual: actual,
      poc: bucket.poc || 0,
      phc: bucket.phc || 0,
      commission: commission,
      commissionPaid: commissionPaid,
      commissionPayable: commission - commissionPaid,
      otherExpenses: otherExpenses,
      expenditure: expenditure,
      saving: actual - expenditure,
      financeReady: financeReady
    };
  }
  function periodRow(label, value, cls){
    return '<div class="dash-period-row ' + (cls || "") + '"><span>' + esc(label) +
      '</span><b>' + esc(inr(value)) + '</b></div>';
  }
  /* Expenditure rows: simple negative format, e.g. Commission Paid \u2212\u20B9200. */
  function periodRowNeg(label, value, cls){
    var v = num(value);
    var txt = v >= 0 ? "\u2212" + inr(v) : "+" + inr(-v);
    return '<div class="dash-period-row expense ' + (cls || "") + '"><span>' +
      esc(label) + '</span><b>' + esc(txt) + '</b></div>';
  }
  function renderPeriodDetail(bucket){
    var body = $("dash-period-body"); if (!body) return;
    var d = periodFinance(bucket);
    $("dash-period-title").textContent = bucket.title || bucket.label;
    $("dash-period-subtitle").textContent =
      "Actual payment, branch income, other payments, commission and net saving";
    /* Zero rows are never shown. Other Payments section and Total
       Received appear only when other payments exist. Expenditure is
       a simple negative list, no separate commission/expense section. */
    var branches = "";
    if (d.poc > 0)
      branches += '<div class="dash-period-branch poc"><small>POC Branch</small><b>' +
        esc(inr(d.poc)) + '</b></div>';
    if (d.phc > 0)
      branches += '<div class="dash-period-branch phc"><small>PHC Branch</small><b>' +
        esc(inr(d.phc)) + '</b></div>';
    var rowsHtml = "";
    if (d.other.total > 0) {
      rowsHtml += '<div class="dash-period-section">Other Payments Received</div>';
      if (d.other.due > 0) rowsHtml += periodRow("Due Payment Received", d.other.due);
      if (d.other.wallet > 0) rowsHtml += periodRow("Wallet Top-up Received", d.other.wallet);
      if (d.other.pkg > 0) rowsHtml += periodRow("Package Payment Received", d.other.pkg);
      rowsHtml += periodRow("Total Other Payments", d.other.total, "subtotal");
      rowsHtml += periodRow("Total Received", d.totalReceived, "subtotal total");
    }
    if (d.commissionPaid !== 0)
      rowsHtml += periodRowNeg("Commission Paid", d.commissionPaid);
    if (d.otherExpenses !== 0)
      rowsHtml += periodRowNeg("Other Expenses", d.otherExpenses);
    if (d.expenditure !== 0)
      rowsHtml += periodRowNeg("Total Expenditure", d.expenditure, "subtotal");
    rowsHtml += periodRow("Net Saving", d.saving,
      "saving" + (d.saving < 0 ? " negative" : ""));
    var note = "Net Saving = Actual Payment \u2212 Total Expenditure.";
    if (d.other.total > 0)
      note += " Other Payments Received are not included in Actual Payment " +
        "(session-fee basis), so Total Received = Actual Payment + Total Other Payments.";
    if (!d.financeReady)
      note += " Finance data could not be loaded, so commission and expenses are not shown.";
    body.innerHTML =
      '<div class="dash-period-hero">' +
        '<div class="dash-period-actual"><small>Actual Payment Received</small><b>' +
          esc(inr(d.actual)) + '</b><span>Session-fee collection basis, same as the Finance screen</span></div>' +
        (branches
          ? '<div class="dash-period-branches' +
            ((d.poc > 0 && d.phc > 0) ? "" : " single") + '">' + branches + '</div>'
          : "") +
      '</div>' +
      '<div class="dash-period-rows">' + rowsHtml +
        '<p class="dash-period-note">' + esc(note) + '</p>' +
      '</div>';
    body.scrollTop = 0;
  }
  function closePeriodDetail(){
    var modal = $("dash-period-modal"); if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
  }
  function openPeriodDetail(bucket){
    var modal = $("dash-period-modal"), body = $("dash-period-body");
    if (!modal || !body || !bucket) return;
    if (hideFinancials()) {
      if (typeof showToast === "function") showToast("Collection details are admin access only", "info");
      return;
    }
    $("dash-period-title").textContent = bucket.title || bucket.label;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    var closeBtn = $("dash-period-close");
    if (closeBtn) closeBtn.focus();
    var fin = window.__dashFinance || {};
    if (!window.financeBackendReady && typeof fin.load === "function") {
      body.innerHTML = '<div class="dash-period-loading">Loading commission and expenses…</div>';
      Promise.resolve()
        .then(function(){ return fin.load(); })
        .catch(function(){})
        .then(function(){
          if (modal.classList.contains("open")) renderPeriodDetail(bucket);
        });
    } else {
      renderPeriodDetail(bucket);
    }
  }
  window.openDashboardPeriodDetail = openPeriodDetail;
  window.closeDashboardPeriodDetail = closePeriodDetail;

  function renderTodayNames(){
    var list = $("dash-today-names"); if (!list) return 0;
    var dateYMD = selectedPatientsDate();
    var patients = patientsForDate(dateYMD);
    var sig = dateYMD + "|" + patients.map(function(p){ return p.id+"|"+p.name; }).join(";");
    if (sig !== todaySignature){
      todaySignature = sig;
      list.innerHTML = "";
      patients.forEach(function(p){
        var li = document.createElement("li");
        li.textContent = p.name;
        li.setAttribute("data-patient-id", p.id);
        li.setAttribute("data-patient-name", p.name);
        li.setAttribute("tabindex","0");
        li.setAttribute("role","button");
        li.setAttribute("aria-label","View details for " + p.name);
        li.title = "View patient details";
        list.appendChild(li);
      });
    }
    var count = $("dash-today-count"); if (count) count.textContent = patients.length;
    var empty = $("dash-today-empty");
    if (empty){
      empty.style.display = patients.length ? "none" : "block";
      if (!patients.length) empty.textContent = dateYMD === todayYMD()
        ? "No patient sessions logged today."
        : "No patient sessions logged on " + dashDateTitle(dateYMD) + ".";
    }
    syncTodayDateControls();
    return patients.length;
  }

  function fitTodayCard(){
    var chart = $("dash-chart-card"), today = $("dash-today-card");
    if (!chart || !today) return;
    if (window.innerWidth <= 1280) { today.style.height = ""; return; }
    today.style.height = "0px";
    var h = chart.getBoundingClientRect().height;
    today.style.height = h > 0 ? h + "px" : "";
  }

  function syncDashboard(){
    try {
      var today = todayYMD(), month = today.slice(0,7), year = today.slice(0,4);
      var todaySessions=0, monthSessions=0, pocYear=0, prevYear=0, thisYear=0;
      rows().forEach(function(r){
        var d = ymdOf(r[8]); if (!d) return;
        if (isSessionRow(r)){
          if (d === today) todaySessions++;
          if (d.slice(0,7) === month) monthSessions++;
        }
        if (isSessionFeeRow(r)){
          var fee = num(r[9]), id = String(r[1] || "");
          if (d.slice(0,4) === year){ thisYear += fee; if (id.indexOf("POC")===0) pocYear += fee; }
          if (d.slice(0,4) === String(Number(year)-1)) prevYear += fee;
        }
      });
      renderTodayNames();
      var names = todayPatients().length;
      var sub = $("dash-greet-sub");
      if (sub) sub.textContent = new Date().toLocaleDateString("en-GB",
        {weekday:"long",day:"numeric",month:"long",year:"numeric"});
      if ($("dash-delta-collection"))
        $("dash-delta-collection").textContent = prevYear > 0
          ? (thisYear >= prevYear ? "▲ " : "▼ ") + Math.abs(Math.round((thisYear-prevYear)/prevYear*100)) + "% this year"
          : "This year";
      var poc = num(($("stat-poc-revenue")||{}).textContent),
          phc = num(($("stat-phc-revenue")||{}).textContent);
      var bars = $$("#dash-splitbar i");
      if (bars.length === 2){
        var tot = poc + phc;
        bars[0].style.width = (tot ? poc/tot*100 : 50) + "%";
        bars[1].style.width = (tot ? phc/tot*100 : 50) + "%";
      }
      var lookup = window.patientLookup || {}, seen = {}, newMonth = 0, dueCount = 0, highestDue = 0;
      Object.keys(lookup).forEach(function(k){
        var p = lookup[k]; if (!p) return;
        var key = String(p.id || p.name || k).toUpperCase();
        if (seen[key]) return; seen[key] = 1;
        if (ymdOf(p.enrollDate).slice(0,7) === month) newMonth++;
        var due = Number(p.outstandingDue) || 0;
        if (due > 0){ dueCount++; if (due > highestDue) highestDue = due; }
      });
      if ($("dash-delta-registered")) $("dash-delta-registered").textContent = "+" + newMonth + " this month";
      if ($("dash-delta-sessions")) $("dash-delta-sessions").textContent = todaySessions + " today";
      if ($("dash-sub-sessions")) $("dash-sub-sessions").textContent =
        monthSessions.toLocaleString("en-IN") + " sessions this month";
      if ($("dash-delta-dues")) $("dash-delta-dues").textContent = dueCount + " patients";
      if ($("dash-sub-dues")) $("dash-sub-dues").textContent = highestDue > 0
        ? "Highest due " + inr(highestDue) + " · follow up today" : "No pending dues";
      if ($("dash-coll-year-sub"))
        $("dash-coll-year-sub").textContent = ($("stat-total") ? $("stat-total").textContent : "0") +
          " sessions · POC " + inr(pocYear);
      /* Dues card may be role-hidden; keep the grid filled, no empty column. */
      var stats = $("dash-stats");
      if (stats){
        var visibleCards = $$(":scope > .dash-stat", stats).filter(function(c){
          return c.style.display !== "none" && !c.classList.contains("hidden");
        }).length;
        stats.setAttribute("data-visible-cards", String(visibleCards));
        if (window.innerWidth > 1280 && visibleCards > 0)
          stats.style.gridTemplateColumns = "repeat(" + visibleCards + ",minmax(0,1fr))";
        else stats.style.gridTemplateColumns = "";
      }
      drawChart(false);
      fitTodayCard();
    } catch(e) { /* dashboard sync must never break the app */ }
  }

  /* ---- Today patient payment-details popup ---- */
  function esc(v){
    return String(v == null ? "" : v).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function money(v){
    return (typeof v === "number" && !isNaN(v)) ? inr(v) : "—";
  }
  function text(v){ return (v === null || v === undefined || String(v).trim() === "") ? "—" : String(v).trim(); }
  function dateText(v){
    if (!v) return "—";
    if (typeof formatDateDMY === "function") {
      try { return formatDateDMY(v) || text(v); } catch(e){}
    }
    return text(v);
  }
  function item(label, value, cls){
    return '<div class="today-patient-item ' + (cls || "") + '"><small>' + esc(label) +
      '</small><b>' + esc(value) + '</b></div>';
  }
  function patientKey(p){
    var lookup = window.patientLookup || {};
    var keys = Object.keys(lookup);
    for (var i=0;i<keys.length;i++) if (lookup[keys[i]] === p) return keys[i];
    return p && p.name ? p.name : "";
  }
  function findTodayPatient(id, name){
    var lookup = window.patientLookup || {};
    if (id && lookup[id]) return lookup[id];
    if (typeof findPatient === "function") {
      return findPatient(id || name) || findPatient(name);
    }
    return lookup[name] || null;
  }
  function lastPayment(p){
    var logs = Array.isArray(p && p.logs) ? p.logs.slice() : [];
    logs.sort(function(a,b){
      return new Date(b[8] || b[0] || 0) - new Date(a[8] || a[0] || 0);
    });
    for (var i=0;i<logs.length;i++){
      var l = logs[i], adv = num(l[11]), parsed = null, paid = 0;
      if (typeof parseDbRowPayment === "function") {
        try { parsed = parseDbRowPayment(l); } catch(e){}
      }
      if (parsed && parsed.explicitPaid !== null && parsed.explicitPaid !== undefined) paid = num(parsed.explicitPaid);
      var type = String(l[7] || "").trim().toLowerCase();
      var isDaily = type === "rehab" || type.indexOf("session") >= 0;
      if ((adv > 0 && !isDaily) || paid > 0 || (adv > 0 && type.indexOf("enroll") >= 0)) {
        var amount = adv > 0 ? adv : paid;
        var mode = parsed && parsed.mode ? parsed.mode : "";
        return money(amount) + (mode ? " · " + mode : "") + " · " + dateText(l[8] || l[0]);
      }
    }
    return "No payments yet";
  }
  function closeTodayPatient(){
    var modal = $("today-patient-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
  }
  function openTodayPatient(id, name){
    var p = findTodayPatient(id, name);
    var modal = $("today-patient-modal"), body = $("today-patient-body");
    if (!modal || !body) return;
    var displayName = p && p.name ? p.name : name;
    $("today-patient-title").textContent = displayName || "Patient";
    $("today-patient-subtitle").textContent =
      p && p.id ? p.id + " · Basic & payment details" : "Basic & payment details";
    if (!p) {
      body.innerHTML = '<div class="today-patient-item"><small>Patient</small><b>Details could not be loaded. Please check from the full profile.</b></div>' +
        '<div class="today-patient-actions"><button type="button" class="today-patient-cancel" data-today-close>Close</button></div>';
    } else {
      var pkg = null;
      if (typeof window.getPatientPackageStatus === "function") {
        try { pkg = window.getPatientPackageStatus(p); } catch(e){}
      }
      var remaining = pkg && pkg.remaining !== null && pkg.remaining !== undefined
        ? pkg.remaining : (typeof p.sessionsRemaining === "number" ? p.sessionsRemaining : null);
      var packageText = remaining === null ? "—" : remaining + " sessions left";
      if (pkg && pkg.purchased) packageText += " of " + pkg.purchased;
      var expiryText = pkg && pkg.expiryDate ? dateText(pkg.expiryDate) : "—";
      if (pkg && pkg.daysLeft !== null && pkg.daysLeft !== undefined) {
        expiryText += pkg.daysLeft < 0 ? " · Expired " + Math.abs(pkg.daysLeft) + "d ago"
          : pkg.daysLeft === 0 ? " · Expires today" : " · " + pkg.daysLeft + "d left";
      }
      var hideFin = typeof window.shouldHideFinancialsForCurrentUser === "function" &&
        window.shouldHideFinancialsForCurrentUser();
      var wallet = typeof getFetchedWallet === "function" ? getFetchedWallet(p) : 0;
      var expired = typeof getFetchedExpiredBalance === "function" ? getFetchedExpiredBalance(p) : 0;
      var usedText = (typeof p.usedSessions === "number" || typeof p.usedValue === "number")
        ? ((typeof p.usedSessions === "number" ? p.usedSessions + " sessions" : "—") +
           (typeof p.usedValue === "number" ? " · " + money(p.usedValue) : ""))
        : "—";
      // UIFIX7: hide empty cards — wallet/due/expired only when they have
      // a value, so the grid reflows with no blank boxes.
      var dueAmt = Number(p.outstandingDue) || 0;
      var paymentHtml = hideFin
        ? '<div class="today-patient-item"><small>Payment details</small><b>Admin access only</b></div>'
        : '<div class="today-patient-grid">' +
            (wallet > 0 ? item("Wallet Balance", money(wallet), "wallet") : "") +
            (expired > 0 ? item("Expired Balance", money(expired), "expired") : "") +
            (dueAmt > 0 ? item("Outstanding Due", money(dueAmt), "due") : "") +
            item("Paid In", typeof p.paidIn === "number" ? money(p.paidIn) : "—") +
            item("Used", usedText) +
            item("Last Payment", lastPayment(p)) +
          '</div>';
      body.innerHTML =
        '<div class="today-patient-section"><h3>Basic Details</h3><div class="today-patient-grid">' +
          item("Patient ID", text(p.id)) +
          item("Age / Gender", text(p.age) + " / " + text(p.gender)) +
          item("Phone", text(p.phone)) +
          item("Diagnosis", text(p.diag)) +
          item("Doctor", text(p.doctor)) +
          ((pkg && pkg.purchased) || remaining !== null
            ? item("Package Remaining", packageText) + item("Package Expiry", expiryText)
            : "") +
        '</div></div>' +
        '<div class="today-patient-section"><h3>Payment Details</h3>' + paymentHtml + '</div>' +
        '<div class="today-patient-actions">' +
          '<button type="button" class="today-patient-open" id="today-patient-open-full">Open full profile</button>' +
          '<button type="button" class="today-patient-cancel" data-today-close>Close</button>' +
        '</div>';
      var openBtn = $("today-patient-open-full");
      if (openBtn) openBtn.addEventListener("click", function(){
        var key = patientKey(p);
        closeTodayPatient();
        if (key && typeof viewPatientDetail === "function") viewPatientDetail(key);
      });
    }
    $$("[data-today-close]", body).forEach(function(btn){
      btn.addEventListener("click", closeTodayPatient);
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    var closeBtn = $("today-patient-close");
    if (closeBtn) closeBtn.focus();
  }
  window.openTodayPatientPopup = openTodayPatient;
  window.closeTodayPatientPopup = closeTodayPatient;

  /* ---- Dashboard card popups: dues + active patients ---- */
  function uniquePatients(){
    var lookup = window.patientLookup || {}, seen = {}, out = [];
    Object.keys(lookup).forEach(function(key){
      var p = lookup[key]; if (!p) return;
      var idKey = String(p.id || "").trim().toUpperCase();
      var nameKey = String(p.name || key).trim().toUpperCase()
        .replace(/^(MR\.?|MRS\.?|MS\.?|MISS|DR\.?)\s+/, "");
      var dedupe = idKey || nameKey;
      if (!dedupe || seen[dedupe]) return;
      seen[dedupe] = 1;
      out.push({ key:key, p:p });
    });
    return out;
  }
  function duePatients(){
    return uniquePatients()
      .filter(function(x){ return (Number(x.p.outstandingDue) || 0) > 0; })
      .sort(function(a,b){ return (Number(b.p.outstandingDue)||0) - (Number(a.p.outstandingDue)||0); });
  }
  function isActivePatient(p){
    if (!p || p.closed) return false;
    return String(p.caseStatus || "Active").trim().toLowerCase() !== "closed";
  }
  function activePatients(){
    return uniquePatients()
      .filter(function(x){ return isActivePatient(x.p); })
      .sort(function(a,b){
        return String(a.p.name || a.key).localeCompare(String(b.p.name || b.key));
      });
  }
  function hideFinancials(){
    return typeof window.shouldHideFinancialsForCurrentUser === "function" &&
      window.shouldHideFinancialsForCurrentUser();
  }


  /* ---- Branch income line inside Total Income breakdown popup ---- */
  function timBranchMonthly(branch){
    /* Aggregation mirrors openTotalIncomeModal exactly, so the branch line
       amounts equal the breakdown table POC/PHC column sums and the
       month-wise rows sum to the branch total. */
    var monthly = {}, total = 0, sessions = 0;
    rows().forEach(function(r){
      if (!r) return;
      var id = String(r[1] || "").trim().toUpperCase();
      if (id.indexOf(branch) !== 0) return;
      var type = String(r[7] || "").trim().toLowerCase();
      var dateStr = r[8];
      var fee = num(r[9]);
      var nonSession = ["enrollment (package)","package added","due payment",
        "wallet topup","topup","case closed","case restarted","bill issued"]
        .indexOf(type) >= 0 || type.indexOf("due payment") >= 0;
      if (nonSession || !dateStr) return;
      var isSession = fee > 0 || type.indexOf("session") >= 0 ||
        type.indexOf("rehab") >= 0 || type === "enrollment";
      if (!isSession && fee <= 0) return;
      var mKey = String(dateStr).substring(0, 7);
      if (!/^\d{4}-\d{2}$/.test(mKey)) return;
      if (!monthly[mKey]) monthly[mKey] = { fee:0, count:0 };
      if (fee > 0) { monthly[mKey].fee += fee; total += fee; }
      if (isSession) { monthly[mKey].count++; sessions++; }
    });
    var months = Object.keys(monthly).sort().reverse().map(function(mKey){
      var parts = mKey.split("-");
      var d = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
      return {
        key: mKey,
        label: d.toLocaleDateString("en-GB", { month:"long", year:"numeric" }),
        fee: monthly[mKey].fee,
        count: monthly[mKey].count
      };
    });
    return { months:months, total:total, sessions:sessions };
  }
  function renderTimBranchLine(){
    var poc = timBranchMonthly("POC"), phc = timBranchMonthly("PHC");
    var pocAmt = $("tim-branch-poc-amt"), phcAmt = $("tim-branch-phc-amt");
    if (pocAmt) pocAmt.textContent = inr(poc.total);
    if (phcAmt) phcAmt.textContent = inr(phc.total);
    var total = poc.total + phc.total;
    var segs = $$("#tim-branch-bar .tim-branch-seg");
    if (segs.length === 2 && total > 0) {
      var pocPct = Math.max(4, Math.min(96, (poc.total / total) * 100));
      segs[0].style.width = pocPct + "%";
      segs[1].style.width = (100 - pocPct) + "%";
    }
    return { poc:poc, phc:phc };
  }
  function openTimBranch(branch){
    var modal = $("branch-detail-modal"); if (!modal) return;
    if (hideFinancials()) {
      if (typeof showToast === "function") showToast("Branch income is admin access only", "info");
      return;
    }
    var labels = { POC:"Prism Orthocare (POC)", PHC:"Homecare (PHC)" };
    var data = timBranchMonthly(branch);
    var title = $("bd-title"), totalEl = $("bd-total"), tbody = $("bd-table-body");
    if (title) title.textContent = labels[branch] || branch;
    if (totalEl) totalEl.textContent = "Total: " + inr(data.total) +
      " · " + data.sessions.toLocaleString("en-IN") + " sessions";
    var amtCls = branch === "PHC" ? "text-emerald-600" : "text-blue-600";
    if (tbody) {
      tbody.innerHTML = data.months.length
        ? data.months.map(function(m){
            return '<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">' +
              '<td class="p-4 font-black text-slate-700 dark:text-slate-200">' + esc(m.label) + '</td>' +
              '<td class="p-4 text-center font-bold text-slate-600 dark:text-slate-400">' +
                m.count.toLocaleString("en-IN") + '</td>' +
              '<td class="p-4 text-right font-black ' + amtCls + '">' + esc(inr(m.fee)) + '</td></tr>';
          }).join("") +
          '<tr class="bg-slate-100/80 dark:bg-slate-800/90 font-black border-t-2 border-slate-200 dark:border-slate-700">' +
            '<td class="p-4 text-slate-900 dark:text-white uppercase tracking-wider">Total</td>' +
            '<td class="p-4 text-center text-slate-900 dark:text-white">' +
              data.sessions.toLocaleString("en-IN") + '</td>' +
            '<td class="p-4 text-right ' + amtCls + '">' + esc(inr(data.total)) + '</td></tr>'
        : '<tr><td colspan="3" class="p-10 text-center text-slate-600 italic">No revenue recorded for this branch yet.</td></tr>';
    }
    /* Back button: returns to the breakdown popup underneath. */
    var backBtn = $("bd-back-btn");
    if (!backBtn && title && title.parentElement) {
      backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.id = "bd-back-btn";
      backBtn.textContent = "‹ Back";
      backBtn.className = "text-sm font-extrabold text-indigo-600 dark:text-indigo-400 " +
        "hover:text-indigo-800 dark:hover:text-indigo-200 cursor-pointer flex-none mr-1";
      backBtn.setAttribute("aria-label", "Back to Total Income breakdown");
      backBtn.addEventListener("click", closeTimBranch);
      title.parentElement.insertBefore(backBtn, title);
    }
    if (backBtn) backBtn.style.display = "";
    modal.style.zIndex = "210";
    modal.classList.remove("hidden");
    if (window.lucide && typeof lucide.createIcons === "function") lucide.createIcons();
  }
  function closeTimBranch(){
    var modal = $("branch-detail-modal"); if (!modal) return;
    modal.classList.add("hidden");
    modal.style.zIndex = "";
    var backBtn = $("bd-back-btn");
    if (backBtn) backBtn.style.display = "none";
  }
  window.openTimBranchPopup = openTimBranch;
  window.closeTimBranchPopup = closeTimBranch;
  document.addEventListener("click", function(ev){
    var el = ev.target && ev.target.closest ? ev.target.closest("[data-tim-branch]") : null;
    if (el) {
      ev.preventDefault(); ev.stopPropagation();
      openTimBranch(el.getAttribute("data-tim-branch"));
      return;
    }
    var branchModal = $("branch-detail-modal");
    if (branchModal && ev.target === branchModal) closeTimBranch();
  });
  document.addEventListener("keydown", function(ev){
    var el = ev.target && ev.target.closest ? ev.target.closest("[data-tim-branch]") : null;
    if (el && (ev.key === "Enter" || ev.key === " ")) {
      ev.preventDefault(); ev.stopPropagation();
      openTimBranch(el.getAttribute("data-tim-branch"));
    }
  });
  /* Refresh branch line every time the breakdown popup opens. */
  if (typeof window.openTotalIncomeModal === "function" && !window._timBranchWrapped) {
    window._timBranchWrapped = true;
    var _origOpenTotalIncomeModal = window.openTotalIncomeModal;
    window.openTotalIncomeModal = function(){
      var result = _origOpenTotalIncomeModal.apply(this, arguments);
      try { renderTimBranchLine(); } catch(e) {}
      return result;
    };
  }

  var duesWidgetHome = null, duesObserver = null, duesSummaryTimer = null;
  function updateDuesSummary(){
    var list = duePatients();
    var total = list.reduce(function(sum,x){ return sum + (Number(x.p.outstandingDue) || 0); }, 0);
    if ($("dash-dues-total")) $("dash-dues-total").textContent = inr(total);
    if ($("dash-dues-count")) $("dash-dues-count").textContent = list.length;
    var snoozed = 0;
    try {
      var set = (typeof getSnoozedDues === "function") ? getSnoozedDues() : null;
      if (set) list.forEach(function(x){ if (set.has(x.p.id)) snoozed++; });
    } catch(e){}
    var wrap = $("dash-dues-snoozed-wrap");
    if (wrap) wrap.style.display = snoozed ? "" : "none";
    if ($("dash-dues-snoozed")) $("dash-dues-snoozed").textContent = snoozed;
  }
  function openDashboardDues(){
    var modal = $("dash-dues-modal"), slot = $("dash-dues-slot"), widget = $("dues-widget-card");
    if (!modal || !slot) return;
    if (hideFinancials()) {
      if (typeof showToast === "function") showToast("Dues are admin access only", "info");
      return;
    }
    if (widget && widget.parentElement !== slot) {
      duesWidgetHome = { parent: widget.parentElement, next: widget.nextSibling };
      slot.appendChild(widget);
    }
    if (typeof renderDuesWidget === "function") {
      try { renderDuesWidget(); } catch(e){}
    }
    updateDuesSummary();
    if (window.MutationObserver && !duesObserver) {
      duesObserver = new MutationObserver(function(){
        clearTimeout(duesSummaryTimer);
        duesSummaryTimer = setTimeout(updateDuesSummary, 120);
      });
      duesObserver.observe(slot, { childList:true, subtree:true });
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    var closeBtn = $("dash-dues-close");
    if (closeBtn) closeBtn.focus();
  }
  function closeDashboardDues(){
    var modal = $("dash-dues-modal"), slot = $("dash-dues-slot"), widget = $("dues-widget-card");
    if (duesObserver) { duesObserver.disconnect(); duesObserver = null; }
    if (widget && slot && widget.parentElement === slot && duesWidgetHome && duesWidgetHome.parent) {
      if (duesWidgetHome.next && duesWidgetHome.next.parentElement === duesWidgetHome.parent)
        duesWidgetHome.parent.insertBefore(widget, duesWidgetHome.next);
      else duesWidgetHome.parent.appendChild(widget);
    }
    duesWidgetHome = null;
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
  }
  window.openDashboardDuesPopup = openDashboardDues;
  window.closeDashboardDuesPopup = closeDashboardDues;

  function initials(name){
    var clean = String(name || "").replace(/^(Mr\.?|Mrs\.?|Ms\.?|Miss|Dr\.?)\s+/i, "").trim();
    var parts = clean.split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length-1][0] : "")).toUpperCase();
  }
  function renderActivePatients(){
    var listEl = $("dash-active-list"); if (!listEl) return;
    var q = String(($("dash-active-search") || {}).value || "").trim().toLowerCase();
    var all = activePatients();
    var list = all.filter(function(x){
      if (!q) return true;
      return String(x.p.name || x.key).toLowerCase().indexOf(q) >= 0 ||
        String(x.p.id || "").toLowerCase().indexOf(q) >= 0 ||
        String(x.p.diag || "").toLowerCase().indexOf(q) >= 0;
    });
    listEl.innerHTML = list.map(function(x){
      var p = x.p;
      var meta = [p.id, p.diag, p.doctor].filter(function(v){
        return v !== null && v !== undefined && String(v).trim() !== "";
      }).join(" · ");
      return '<li class="dash-active-row">' +
        '<span class="dash-active-avatar" aria-hidden="true">' + esc(initials(p.name || x.key)) + '</span>' +
        '<span class="dash-active-main"><span class="dash-active-name">' + esc(p.name || x.key) + '</span>' +
        '<span class="dash-active-meta">' + esc(meta || "—") + '</span></span>' +
        '<span class="dash-active-badge">Active</span>' +
        '<button type="button" class="dash-active-view" data-active-view="' +
          esc(encodeURIComponent(x.key)) + '">View Patient</button></li>';
    }).join("");
    var empty = $("dash-active-empty");
    if (empty) {
      empty.style.display = list.length ? "none" : "block";
      empty.textContent = q ? "No active patients matching your search."
                            : "No active patients right now.";
    }
    if ($("dash-active-count"))
      $("dash-active-count").textContent = "Showing " + list.length + " of " + all.length;
    if ($("dash-active-subtitle"))
      $("dash-active-subtitle").textContent = all.length + " active patient" +
        (all.length === 1 ? "" : "s") + " currently under treatment";
  }
  function openDashboardActive(){
    var modal = $("dash-active-modal"); if (!modal) return;
    renderActivePatients();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    var search = $("dash-active-search");
    if (search) search.focus();
  }
  function closeDashboardActive(){
    var modal = $("dash-active-modal"); if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
  }
  window.openDashboardActivePopup = openDashboardActive;
  window.closeDashboardActivePopup = closeDashboardActive;
  function higherModalOpen(){
    var ids = ["batch-reminder-modal","markpaid-modal","patient-detail-modal"];
    for (var i=0;i<ids.length;i++){
      var el = $(ids[i]);
      if (el && !el.classList.contains("hidden")) return true;
    }
    return !!$("due-sessions-modal");
  }

  function makeStat(node, color, icon, deltaId, label, valueEl, subBuilder, withSplit){
    if (!node || !valueEl) return null;
    node.className = "dash-stat " + color;
    node.removeAttribute("style");
    node.innerHTML =
      '<div class="dash-stat-top"><span class="dash-stat-ico">' + ICONS[icon] + '</span>' +
      '<span class="dash-delta" id="' + deltaId + '"></span>' +
      '<span class="dash-stat-dots" aria-hidden="true">\u2022\u2022\u2022</span></div>' +
      '<div class="dash-stat-label">' + label + '</div>';
    valueEl.className = "dash-stat-value";
    node.appendChild(valueEl);
    if (withSplit){
      var split = document.createElement("div");
      split.className = "dash-splitbar"; split.id = "dash-splitbar";
      split.setAttribute("aria-hidden","true");
      split.innerHTML = '<i style="width:50%"></i><i style="width:50%"></i>';
      node.appendChild(split);
    }
    var sub = document.createElement("div");
    sub.className = "dash-stat-sub";
    if (subBuilder) subBuilder(sub);
    node.appendChild(sub);
    var mini = document.createElement("div");
    mini.className = "dash-stat-mini"; mini.setAttribute("aria-hidden","true");
    mini.innerHTML = [22,34,28,44,38,52,16].map(function(h,i){
      return '<i class="' + (i===6 ? "dark" : "") + '" style="height:' + h + 'px"></i>';
    }).join("");
    node.appendChild(mini);
    return node;
  }

  function transform(){
    var overview = $("tab-overview");
    if (!overview || overview.classList.contains("dash-only-done")) return;
    overview.classList.add("dash-only-done");

    /* Greeting + quick actions (existing greeting text node preserved) */
    var greet = $("overview-greeting-card");
    if (greet){
      greet.classList.add("dash-greet");
      var iconWrap = greet.querySelector(":scope > div:first-child");
      if (iconWrap) iconWrap.classList.add("dash-greet-icon");
      var sess = $("overview-session-badge");
      if (sess && sess.parentElement) sess.parentElement.classList.add("dash-greet-session");
      var greetText = $("overview-greeting-text");
      if (greetText && !$("dash-greet-sub")){
        var sub = document.createElement("p");
        sub.className = "dash-greet-sub"; sub.id = "dash-greet-sub";
        greetText.parentElement.parentElement.appendChild(sub);
      }
      if (!$("dash-quick-actions")){
        var quick = document.createElement("div");
        quick.className = "dash-quick"; quick.id = "dash-quick-actions";
        quick.innerHTML =
          '<button type="button" class="dash-btn teal" id="dash-new-patient-btn">' + ICONS.plus + '<span>New Patient</span></button>' +
          '<button type="button" class="dash-btn green" id="dash-log-session-btn">' + ICONS.activity + '<span>Log Session</span></button>';
        greet.appendChild(quick);
        $("dash-new-patient-btn").addEventListener("click", function(){
          if (typeof switchTab === "function") switchTab("enroll");
        });
        $("dash-log-session-btn").addEventListener("click", function(){
          if (typeof switchTab === "function") switchTab("log-session");
        });
      }
    }

    /* Stat cards: existing live value nodes moved into screenshot cards */
    var stats = document.createElement("div");
    stats.className = "dash-stats"; stats.id = "dash-stats";
    stats.setAttribute("aria-label","Key numbers");
    if (greet) greet.after(stats); else overview.insertBefore(stats, overview.firstChild);

    var pocEl = $("stat-poc-revenue"), phcEl = $("stat-phc-revenue");
    var collection = makeStat($("overview-hero-collection-btn"), "teal", "rupee",
      "dash-delta-collection", "Total Collection", $("stat-revenue"), function(sub){
        sub.appendChild(document.createTextNode("POC "));
        if (pocEl) sub.appendChild(pocEl);
        sub.appendChild(document.createTextNode(" · PHC "));
        if (phcEl) sub.appendChild(phcEl);
      }, true);
    var activeEl = $("stat-active-count");
    var registeredCard = $("stat-registered") ? $("stat-registered").closest(".glass-card") : null;
    var registered = makeStat(registeredCard, "blue", "users",
      "dash-delta-registered", "Registered Patients", $("stat-registered"), function(sub){
        if (activeEl) sub.appendChild(activeEl);
        sub.appendChild(document.createTextNode(" active cases under treatment"));
      }, false);
    var sessionsCard = $("stat-total") ? $("stat-total").closest(".glass-card") : null;
    var sessions = makeStat(sessionsCard, "green", "activity",
      "dash-delta-sessions", "Total Sessions", $("stat-total"), function(sub){
        var s = document.createElement("span"); s.id = "dash-sub-sessions"; sub.appendChild(s);
      }, false);
    var duesCard = $("stat-dues-card");
    var dues = makeStat(duesCard, "red", "warn",
      "dash-delta-dues", "Outstanding Dues", $("stat-outstanding"), function(sub){
        var s = document.createElement("span"); s.id = "dash-sub-dues"; sub.appendChild(s);
      }, false);
    if (registered){
      registered.classList.add("dash-clickable");
      registered.setAttribute("role","button");
      registered.setAttribute("tabindex","0");
      registered.setAttribute("title","View active patients");
      registered.setAttribute("aria-label","Registered Patients — view active patients");
      registered.addEventListener("click", openDashboardActive);
      registered.addEventListener("keydown", function(ev){
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openDashboardActive(); }
      });
    }
    if (duesCard){
      /* Dues card opens the dues popup (existing dues widget inside). */
      duesCard.removeAttribute("onclick");
      duesCard.classList.add("dash-clickable");
      duesCard.setAttribute("title","View patients with outstanding dues");
      duesCard.setAttribute("aria-label","Outstanding Dues — view patients with dues");
      duesCard.addEventListener("click", openDashboardDues);
    }
    [collection, registered, sessions, dues].forEach(function(card){
      if (card) stats.appendChild(card);
    });

    /* Collection chart + Today's Patients */
    var grid = document.createElement("div");
    grid.className = "dash-grid"; grid.id = "dash-grid";
    stats.after(grid);

    var chartCard = document.createElement("div");
    chartCard.className = "dash-card"; chartCard.id = "dash-chart-card";
    chartCard.setAttribute("aria-label","Collection chart");
    chartCard.innerHTML =
      '<div class="dash-card-head"><div><h2><span class="dash-head-ico teal">' + ICONS.chart +
      '</span>Collection</h2><div class="dash-hint" id="dash-chart-hint">Last 7 days · POC + PHC combined</div></div>' +
      '<div class="dash-seg" role="tablist" aria-label="Collection period">' +
      '<button type="button" class="active" data-dash-period="week">Week</button>' +
      '<button type="button" data-dash-period="month">Month</button>' +
      '<button type="button" data-dash-period="year">Year</button></div></div>' +
      '<div class="dash-legend"><span><i class="dash-dot" style="background:#037fc0"></i>POC collection</span>' +
      '<span><i class="dash-dot" style="background:#f08a24"></i>PHC collection</span>' +
      '<span style="margin-left:auto" id="dash-chart-total">Total ₹0</span></div>' +
      '<div class="dash-chart-wrap"><svg id="dash-collection-chart" viewBox="0 0 720 300" role="img" ' +
      'aria-label="Bar chart of POC and PHC collection"></svg></div>' +
      '<div class="dash-coll-strip" id="dash-coll-strip"></div>';
    grid.appendChild(chartCard);
    $$("[data-dash-period]", chartCard).forEach(function(btn){
      btn.addEventListener("click", function(){
        $$("[data-dash-period]", chartCard).forEach(function(b){ b.classList.remove("active"); });
        btn.classList.add("active");
        chartPeriod = btn.getAttribute("data-dash-period");
        drawChart(true);
      });
    });
    var strip = $("dash-coll-strip");
    [["overview-vel-today","today","Today","stat-daily","stat-daily-sessions"],
     ["overview-vel-month","month","This Month","stat-monthly","stat-monthly-compare"],
     ["overview-vel-year","year","This Year","stat-yearly",null]].forEach(function(def){
      var node = $(def[0]); if (!node || !strip) return;
      var valueEl = $(def[3]), subEl = def[4] ? $(def[4]) : null;
      node.className = "dash-coll " + def[1];
      node.removeAttribute("style");
      node.innerHTML = "<small>" + def[2] + "</small>";
      if (valueEl){ valueEl.className = "dash-coll-value"; node.appendChild(valueEl); }
      if (subEl){ subEl.className = "dash-coll-sub"; node.appendChild(subEl); }
      else {
        var s = document.createElement("span");
        s.className = "dash-coll-sub"; s.id = "dash-coll-year-sub";
        node.appendChild(s);
      }
      strip.appendChild(node);
    });

    var todayCard = document.createElement("div");
    todayCard.className = "dash-card dash-today-card"; todayCard.id = "dash-today-card";
    todayCard.setAttribute("aria-label","Today's patients");
    todayCard.innerHTML =
      '<div class="dash-card-head"><div class="dash-today-datewrap"><h2>' +
      '<button type="button" class="dash-head-ico purple dash-today-calbtn" id="dash-today-calbtn" ' +
      'aria-label="Select date" title="Select date">' + ICONS.calendar + '</button>' +
      '<span id="dash-today-title">Today\'s Patients</span></h2>' +
      '<button type="button" class="dash-hint dash-today-hintbtn" id="dash-today-hint" ' +
      'title="Select date"></button>' +
      '<input type="date" class="dash-today-dateinput" id="dash-today-dateinput" ' +
      'aria-label="Select patient date"></div>' +
      '<span class="dash-today-count" id="dash-today-count">0</span></div>' +
      '<div class="dash-today-backrow" id="dash-today-backrow">' +
      '<button type="button" class="dash-today-back" id="dash-today-back">\u2190 Back to Today</button></div>' +
      '<ul class="dash-today-names" id="dash-today-names"></ul>' +
      '<div class="dash-today-empty" id="dash-today-empty">Loading today\'s patients…</div>' +
      '<button type="button" class="dash-viewall" id="dash-today-viewall">View all patients today →</button>';
    grid.appendChild(todayCard);
    function openDashDatePicker(){
      var input = $("dash-today-dateinput"); if (!input) return;
      input.max = todayYMD();
      if (!input.value) input.value = selectedPatientsDate();
      try {
        if (typeof input.showPicker === "function") { input.showPicker(); return; }
      } catch(e) { /* fall through to focus/click */ }
      input.focus();
      input.click();
    }
    $("dash-today-calbtn").addEventListener("click", openDashDatePicker);
    $("dash-today-hint").addEventListener("click", openDashDatePicker);
    $("dash-today-dateinput").addEventListener("change", function(){
      var v = this.value, today = todayYMD();
      /* Future dates are blocked by max; clamp here too so a typed or
         scripted future value can never select a future day. */
      selectedDashDate = (v && v < today) ? v : "";
      todaySignature = "";
      renderTodayNames();
      fitTodayCard();
    });
    $("dash-today-back").addEventListener("click", function(){
      selectedDashDate = "";
      todaySignature = "";
      renderTodayNames();
      fitTodayCard();
    });
    $("dash-today-viewall").addEventListener("click", function(){
      if (typeof switchTab === "function") switchTab("visit-registry");
      var rdi = $("registry-date-input");
      if (rdi){
        rdi.value = selectedPatientsDate();
        if (typeof renderDailyRegistry === "function") renderDailyRegistry();
      }
    });

    /* Role panel (therapist/front-desk) stays available below the demo grid;
       every other legacy dashboard block is hidden, IDs preserved. */
    var rolePanel = $("role-dashboard-panel");
    if (rolePanel) grid.after(rolePanel);
    var legacy = document.createElement("div");
    legacy.className = "dash-legacy"; legacy.id = "dash-legacy";
    legacy.setAttribute("aria-hidden","true");
    overview.appendChild(legacy);
    $$(":scope > *", overview).forEach(function(el){
      if (el === greet || el === stats || el === grid || el === rolePanel || el === legacy) return;
      legacy.appendChild(el);
    });

    /* Navigation guard: dashboard blocks are divs, but clear any stray
       section-hidden inside overview whenever it becomes visible again. */
    function fixDashboard(){
      var ov = $("tab-overview");
      if (ov && !ov.classList.contains("section-hidden")){
        $$(".section-hidden", ov).forEach(function(el){ el.classList.remove("section-hidden"); });
      }
    }
    if (typeof window.switchTab === "function" && !window.__dashOnlySwitchWrapped){
      var origSwitch = window.switchTab;
      window.switchTab = function(){
        var out = origSwitch.apply(this, arguments);
        fixDashboard();
        setTimeout(function(){ fixDashboard(); syncDashboard(); }, 60);
        return out;
      };
      window.__dashOnlySwitchWrapped = true;
    }
    syncDashboard();
    setInterval(syncDashboard, 1000);
    document.addEventListener("click", function(){ setTimeout(syncDashboard, 650); });
    window.addEventListener("resize", function(){ syncDashboard(); });
  }

  document.addEventListener("click", function(ev){
    var li = ev.target && ev.target.closest ? ev.target.closest("#dash-today-names li") : null;
    if (li) {
      openTodayPatient(li.getAttribute("data-patient-id") || "",
        li.getAttribute("data-patient-name") || li.textContent.trim());
      return;
    }
    var modal = $("today-patient-modal");
    if (modal && ev.target === modal) closeTodayPatient();
    var duesModal = $("dash-dues-modal");
    if (duesModal && ev.target === duesModal) closeDashboardDues();
    var activeModal = $("dash-active-modal");
    if (activeModal && ev.target === activeModal) closeDashboardActive();
    var periodModal = $("dash-period-modal");
    if (periodModal && ev.target === periodModal) closePeriodDetail();
    var viewBtn = ev.target && ev.target.closest ? ev.target.closest("[data-active-view]") : null;
    if (viewBtn) {
      var key = decodeURIComponent(viewBtn.getAttribute("data-active-view") || "");
      closeDashboardActive();
      if (key && typeof viewPatientDetail === "function") viewPatientDetail(key);
    }
  });
  document.addEventListener("keydown", function(ev){
    var li = ev.target && ev.target.closest ? ev.target.closest("#dash-today-names li") : null;
    if (li && (ev.key === "Enter" || ev.key === " ")) {
      ev.preventDefault();
      openTodayPatient(li.getAttribute("data-patient-id") || "",
        li.getAttribute("data-patient-name") || li.textContent.trim());
    }
    if (ev.key === "Escape" && !higherModalOpen()) {
      var bdModal = $("branch-detail-modal");
      if (bdModal && !bdModal.classList.contains("hidden")) { closeTimBranch(); return; }
      closeTodayPatient(); closeDashboardDues(); closeDashboardActive(); closePeriodDetail();
    }
  });
  var closeBtn = $("today-patient-close");
  if (closeBtn) closeBtn.addEventListener("click", closeTodayPatient);
  var duesCloseBtn = $("dash-dues-close");
  if (duesCloseBtn) duesCloseBtn.addEventListener("click", closeDashboardDues);
  var activeCloseBtn = $("dash-active-close");
  if (activeCloseBtn) activeCloseBtn.addEventListener("click", closeDashboardActive);
  var periodCloseBtn = $("dash-period-close");
  if (periodCloseBtn) periodCloseBtn.addEventListener("click", closePeriodDetail);
  var activeSearch = $("dash-active-search");
  if (activeSearch) {
    var _activeSearchTimer = null;
    activeSearch.addEventListener("input", function(){
      clearTimeout(_activeSearchTimer);
      _activeSearchTimer = setTimeout(renderActivePatients, 120);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", transform);
  else transform();
})();
