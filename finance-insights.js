/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  "use strict";
  var cache = { key: null, html: "", data: null };
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function inr(n){ return (typeof finInr==="function") ? finInr(n) : ("₹"+Math.round(n||0).toLocaleString("en-IN")); }
  function pct(cur, prev){
    if (!prev) return cur ? {txt:"▲ new (last month ₹0)", cls:"fi-up", val:null} : {txt:"— same as last month", cls:"fi-flat", val:0};
    var v = (cur-prev)/Math.abs(prev)*100;
    var arrow = v>0.05 ? "▲" : (v<-0.05 ? "▼" : "—");
    return { txt: arrow+" "+Math.abs(v).toFixed(1)+"% vs last month", cls: v>0.05?"fi-up":(v<-0.05?"fi-down":"fi-flat"), val:v };
  }
  function pctPlain(cur, prev){
    if (!prev) return cur ? "▲ new" : "— 0%";
    var v=(cur-prev)/Math.abs(prev)*100;
    return (v>0.05?"▲ ":v<-0.05?"▼ ":"— ")+Math.abs(v).toFixed(1)+"%";
  }
  function modeKey(m){
    m = String(m||"").trim().toLowerCase();
    if (m.indexOf("cash")>=0 && m.indexOf("upi")>=0) return "Other";
    if (m.indexOf("cash")>=0) return "Cash";
    if (m.indexOf("upi")>=0 || m.indexOf("online")>=0) return "UPI";
    if (m.indexOf("card")>=0 || m.indexOf("pos")>=0) return "Card";
    if (m.indexOf("wallet")>=0) return "Wallet";
    return "Other";
  }
  function compute(monthKey){
    var t0 = performance.now();
    var prevKey = finMonthShift(monthKey,-1);
    var sixKeys = []; for (var i=5;i>=0;i--) sixKeys.push(finMonthShift(monthKey,-i));
    var sixSet = {}; sixKeys.forEach(function(k){sixSet[k]=0;});
    var cur = {earn:0,sess:0,branch:{POC:0,PHC:0,Other:0},modes:{Cash:0,UPI:0,Card:0,Wallet:0,Other:0},
               patients:{},doctors:{},diag:{},daily:{},dueCollected:0,docBranch:{}};
    var prev = {earn:0,sess:0,branch:{POC:0,PHC:0,Other:0}};
    var firstMonth = {}; // patient key -> earliest session month (new vs repeat)
    var rows = (typeof globalData!=="undefined" && Array.isArray(globalData)) ? globalData : [];
    // ===== SINGLE PASS over session/payment rows =====
    for (var ri=0; ri<rows.length; ri++){
      var r = rows[ri]; if(!r) continue;
      var date = (typeof normDateYMD==="function") ? (normDateYMD(r[8])||normDateYMD(r[0])) : String(r[8]||r[0]||"").slice(0,10);
      if (!date || date.length<7) continue;
      var mk = date.slice(0,7);
      var type = String(r[7]||"").trim().toLowerCase();
      var isSess = (typeof finIsCommissionSessionRow==="function") ? finIsCommissionSessionRow(r) : (type.indexOf("session")>=0||type.indexOf("rehab")>=0);
      if (isSess){
        var pk = String(r[1]||r[2]||"").trim();
        if (pk && (!firstMonth[pk] || mk < firstMonth[pk])) firstMonth[pk]=mk;
        var fee = (typeof toNum==="function") ? toNum(r[9]) : (Number(r[9])||0);
        if (mk in sixSet) sixSet[mk]+=fee;
        if (mk!==monthKey && mk!==prevKey) continue;
        var p = null;
        try{ p = patientLookup[String(r[2]||"").trim()] || (typeof findPatient==="function"?findPatient(r[2]):null); }catch(e){}
        var branch = (typeof finBranchForId==="function") ? finBranchForId((p&&p.id)||r[1]) : "Other";
        if (mk===prevKey){ prev.earn+=fee; prev.sess++; prev.branch[branch]=(prev.branch[branch]||0)+fee; continue; }
        cur.earn+=fee; cur.sess++; cur.branch[branch]=(cur.branch[branch]||0)+fee;
        cur.modes[modeKey(r[13])]+=fee;
        if (pk) cur.patients[pk]=1;
        cur.daily[date]=(cur.daily[date]||0)+fee;
        var doctor = ((typeof cleanDoctorName==="function"?cleanDoctorName(r[16]):"")||(p&&p.doctor?String(p.doctor).trim():"")||"Unassigned");
        var d = cur.doctors[doctor]||(cur.doctors[doctor]={sessions:0,earn:0});
        d.sessions++; d.earn+=fee;
        var bk = doctor+"|"+branch;
        var db = cur.docBranch[bk]||(cur.docBranch[bk]={doctor:doctor,branch:branch,sessions:0,fees:0,days:{}});
        db.sessions++; db.fees+=fee; db.days[date]=1;
        var diag = (p && (p.diag||p.diagnosis)) ? String(p.diag||p.diagnosis).trim() : "Not recorded";
        if (!diag) diag="Not recorded";
        var dg = cur.diag[diag]||(cur.diag[diag]={sessions:0,earn:0});
        dg.sessions++; dg.earn+=fee;
      } else if (mk===monthKey && type.indexOf("due")>=0){
        cur.dueCollected += (typeof paidOfLog==="function") ? (paidOfLog(r)||0) : 0;
      }
    }
    // ===== expenses: one pass over the (small) expense list =====
    var expCur=0, expPrev=0, commPaid=0;
    var exps = window.financeExpenses||[];
    for (var ei=0; ei<exps.length; ei++){
      var x=exps[ei]; if(!x) continue;
      var xd=(typeof normDateYMD==="function")?(normDateYMD(x.date)||String(x.date||"").slice(0,10)):String(x.date||"").slice(0,10);
      var xmk=xd.slice(0,7), amt=(typeof toNum==="function")?toNum(x.amount):(Number(x.amount)||0);
      if (xmk===monthKey){ expCur+=amt; if(String(x.category||"").trim().toLowerCase()==="commission") commPaid+=amt; }
      else if (xmk===prevKey){ expPrev+=amt; }
    }
    // commission calculated from aggregated doctor-branch map (same rule as finTotalsForMonth)
    var commission=0;
    try{
      var addedSet = (typeof finRegisteredDoctorBranchSet==="function")?finRegisteredDoctorBranchSet():new Set();
      Object.keys(cur.docBranch).forEach(function(k){
        var e=cur.docBranch[k];
        var cDoc=((typeof cleanDoctorName==="function"?cleanDoctorName(e.doctor):e.doctor)||e.doctor);
        var rule=(typeof finRuleFor==="function")?finRuleFor(e.doctor,e.branch):null;
        if (addedSet.has(cDoc.toLowerCase()+"|"+e.branch)||addedSet.has(String(e.doctor||"").toLowerCase()+"|"+e.branch)||rule){
          commission += finCommissionFor(rule,e.sessions,e.fees,Object.keys(e.days).length);
        }
      });
    }catch(e){}
    // ===== patients: wallet liability, due outstanding, package expiry (one pass, deduped) =====
    var walletTotal=0, dueOutstanding=0, pkgCount=0, pkgValue=0, seen={}, duePatients=[], walletPatients=[];
    try{
      Object.keys(patientLookup||{}).forEach(function(lookupKey){
        var p=patientLookup[lookupKey];
        if(!p) return;
        var id=String(p.id||p.name||"").trim().toUpperCase();
        if(!id||seen[id]) return; seen[id]=1;
        var walletAmt=Math.max(0, Number(p.walletBalance)||0);
        var dueAmt=Math.max(0, Number(p.outstandingDue)||0);
        walletTotal += walletAmt;
        dueOutstanding += dueAmt;
        var branch=String(p.branch||"").trim().toUpperCase();
        if(branch!=="POC" && branch!=="PHC") branch=id.indexOf("PHC")===0?"PHC":(id.indexOf("POC")===0?"POC":"");
        var lastSession="", lastPayment="";
        (Array.isArray(p.logs)?p.logs:[]).forEach(function(r){
          if(!r) return;
          var dt=(typeof normDateYMD==="function")?(normDateYMD(r[8])||normDateYMD(r[0])):String(r[8]||r[0]||"").slice(0,10);
          if(!dt) return;
          var tp=String(r[7]||"").trim().toLowerCase();
          if((tp.indexOf("rehab")>=0||tp.indexOf("session")>=0||tp.indexOf("enrollment")>=0) && dt>lastSession) lastSession=dt;
          var paid=0; try{paid=(typeof paidOfLog==="function")?(Number(paidOfLog(r))||0):0;}catch(e){}
          if((paid>0||tp.indexOf("due payment")>=0||tp.indexOf("topup")>=0||tp.indexOf("package added")>=0) && dt>lastPayment) lastPayment=dt;
        });
        var expiry=String(p.walletExpiryDate||p.walletExpiresOn||p.walletExpiry||p.packageExpiryDate||p.expiryDate||"").trim();
        if(expiry && typeof normDateYMD==="function") expiry=normDateYMD(expiry)||expiry.slice(0,10);
        var base={lookupKey:lookupKey,name:String(p.name||lookupKey||"Patient"),id:String(p.id||""),branch:branch,lastSession:lastSession,lastPayment:lastPayment,expiry:expiry};
        if(dueAmt>0) duePatients.push(Object.assign({},base,{amount:dueAmt}));
        if(walletAmt>0) walletPatients.push(Object.assign({},base,{amount:walletAmt}));
        if (typeof window.getPatientPackageQueue==="function"){
          var q=window.getPatientPackageQueue(p);
          (q&&q.packages?q.packages:[]).forEach(function(pk){
            var exp=pk.expiryDate?(typeof normDateYMD==="function"?normDateYMD(pk.expiryDate):String(pk.expiryDate).slice(0,10)):"";
            if (exp && exp.slice(0,7)===monthKey && pk.remaining>0){
              pkgCount++;
              var rate=Number(pk.perSessionValue)||Number(p.baseRate)||0;
              pkgValue += pk.remaining*rate;
            }
          });
        }
        if(!expiry && typeof window.getPatientPackageQueue==="function"){
          try{
            var qq=window.getPatientPackageQueue(p);
            var cand=(qq&&qq.current&&qq.current.expiryDate)?qq.current.expiryDate:"";
            if(!cand && qq && Array.isArray(qq.packages)){
              var remPk=qq.packages.filter(function(pk){return pk&&pk.remaining>0&&pk.expiryDate;}).sort(function(a,b){return String(a.expiryDate).localeCompare(String(b.expiryDate));});
              if(remPk.length) cand=remPk[0].expiryDate;
            }
            if(cand){
              var exp2=(typeof normDateYMD==="function")?(normDateYMD(cand)||String(cand).slice(0,10)):String(cand).slice(0,10);
              walletPatients.forEach(function(x){if(x.lookupKey===lookupKey&&!x.expiry)x.expiry=exp2;});
            }
          }catch(e){}
        }
      });
      duePatients.sort(function(a,b){return b.amount-a.amount||a.name.localeCompare(b.name);});
      walletPatients.sort(function(a,b){return b.amount-a.amount||a.name.localeCompare(b.name);});
    }catch(e){}
    // new vs repeat
    var newP=0, repeatP=0;
    Object.keys(cur.patients).forEach(function(pk){ if(firstMonth[pk]===monthKey) newP++; else repeatP++; });
    var patientCount=newP+repeatP;
    // best / worst day (active days only)
    var best=null, worst=null;
    Object.keys(cur.daily).forEach(function(dt){
      var v=cur.daily[dt];
      if(!best||v>best.val) best={date:dt,val:v};
      if(!worst||v<worst.val) worst={date:dt,val:v};
    });
    // prediction
    var today=(typeof getLocalISOString==="function")?getLocalISOString():new Date().toISOString().slice(0,10);
    var y=+monthKey.slice(0,4), mo=+monthKey.slice(5,7);
    var daysInMonth=new Date(y,mo,0).getDate();
    var isCurrent = monthKey===today.slice(0,7);
    var elapsed = isCurrent ? Math.max(1,+today.slice(8,10)) : daysInMonth;
    var prediction = isCurrent ? Math.round(cur.earn/elapsed*daysInMonth) : cur.earn;
    var saving = cur.earn-expCur;
    var data = {
      monthKey:monthKey, prevKey:prevKey, earn:cur.earn, prevEarn:prev.earn, sessions:cur.sess, prevSessions:prev.sess,
      branch:cur.branch, prevBranch:prev.branch, modes:cur.modes, dueCollected:cur.dueCollected,
      dueOutstanding:dueOutstanding, walletTotal:walletTotal, duePatients:duePatients, walletPatients:walletPatients, newPatients:newP, repeatPatients:repeatP,
      patientCount:patientCount, best:best, worst:worst, daily:cur.daily, daysInMonth:daysInMonth,
      prediction:prediction, isCurrent:isCurrent, elapsed:elapsed,
      expenses:expCur, prevExpenses:expPrev, commission:commission, commissionPaid:commPaid,
      commissionPayable:commission-commPaid, saving:saving,
      savingPct: cur.earn? (saving/cur.earn*100):0,
      pkgCount:pkgCount, pkgValue:pkgValue,
      doctors:Object.keys(cur.doctors).map(function(k){return {name:k,sessions:cur.doctors[k].sessions,earn:cur.doctors[k].earn};}).sort(function(a,b){return b.earn-a.earn;}),
      diag:Object.keys(cur.diag).map(function(k){return {name:k,sessions:cur.diag[k].sessions,earn:cur.diag[k].earn};}).sort(function(a,b){return b.earn-a.earn;}).slice(0,5),
      six:sixKeys.map(function(k){return {key:k,val:sixSet[k]};}),
      ms:0
    };
    data.ms = Math.round((performance.now()-t0)*10)/10;
    return data;
  }
  function barChart(items, color, fmt){
    var max=0; items.forEach(function(it){if(it.val>max)max=it.val;});
    if(!max) max=1;
    var W=640,H=170,pad=8,bw=(W-pad*2)/items.length;
    var s='<svg viewBox="0 0 '+W+' '+H+'" role="img">';
    items.forEach(function(it,i){
      var h=Math.max(2,(H-44)*it.val/max), x=pad+i*bw+3, y=H-26-h;
      s+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(bw-6).toFixed(1)+'" height="'+h.toFixed(1)+'" rx="5" fill="'+color+'"><title>'+esc(it.label)+': '+esc(fmt(it.val))+'</title></rect>';
      s+='<text x="'+(x+(bw-6)/2).toFixed(1)+'" y="'+(y-4).toFixed(1)+'" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b">'+esc(it.top||"")+'</text>';
      s+='<text x="'+(x+(bw-6)/2).toFixed(1)+'" y="'+(H-8)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8">'+esc(it.label)+'</text>';
    });
    return s+'</svg>';
  }
  function card(color,lbl,val,sub,attrs){
    return '<div class="fi-card'+(attrs?' fi-card-click':'')+'" style="--fi-c:'+color+'"'+(attrs||'')+'><div class="fi-lbl">'+lbl+'</div><div class="fi-val">'+val+'</div><div class="fi-sub">'+sub+'</div></div>';
  }
  function fmtListDate(dt){
    if(!dt) return "";
    try{return new Date(dt+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});}catch(e){return dt;}
  }
  function initials(name){
    var parts=String(name||"P").trim().split(/\s+/).filter(Boolean);
    return ((parts[0]||"P").charAt(0)+((parts[1]||"").charAt(0)||"")).toUpperCase();
  }
  function closeFinanceBalanceList(){
    var old=document.getElementById("fi-balance-overlay");
    if(old) old.remove();
    document.removeEventListener("keydown",financeBalanceEsc);
  }
  function financeBalanceEsc(e){ if(e.key==="Escape") closeFinanceBalanceList(); }
  function openFinanceBalanceList(kind){
    var d=cache.data||window.__finInsightsData;
    if(!d){ try{d=renderInsights();}catch(e){} }
    if(!d) return;
    var isDue=kind==="due";
    var list=(isDue?d.duePatients:d.walletPatients)||[];
    var total=list.reduce(function(sum,x){return sum+(Number(x.amount)||0);},0);
    closeFinanceBalanceList();
    var overlay=document.createElement("div");
    overlay.id="fi-balance-overlay";
    overlay.className="fi-balance-overlay";
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    overlay.setAttribute("aria-label",isDue?"Outstanding due patients":"Wallet balance patients");
    var rows=list.map(function(x){
      var meta=[x.id||"No ID"];
      if(isDue){
        if(x.lastSession) meta.push("Last session "+fmtListDate(x.lastSession));
        if(x.lastPayment) meta.push("Last payment "+fmtListDate(x.lastPayment));
      }else if(x.expiry){
        meta.push("Expiry "+fmtListDate(x.expiry));
      }
      var search=(x.name+" "+x.id+" "+x.branch).toLowerCase();
      return '<button type="button" class="fi-balance-row" data-patient-key="'+esc(x.lookupKey)+'" data-patient-name="'+esc(x.name)+'" data-search="'+esc(search)+'">'+
        '<span class="fi-balance-avatar">'+esc(initials(x.name))+'</span>'+
        '<span class="fi-balance-main"><span class="fi-balance-name">'+esc(x.name)+(x.branch?'<span class="fi-balance-branch">'+esc(x.branch)+'</span>':"")+'</span>'+
        '<span class="fi-balance-meta" style="display:block">'+esc(meta.join(" · "))+'</span></span>'+
        '<span class="fi-balance-amt">'+inr(x.amount)+'<small>'+(isDue?"Due":"Wallet")+'</small></span></button>';
    }).join("");
    overlay.innerHTML='<div class="fi-balance-modal" style="--fi-modal-a:'+(isDue?"#7c3aed":"#d97706")+';--fi-modal-b:'+(isDue?"#5b21b6":"#b45309")+'">'+
      '<div class="fi-balance-head"><div class="fi-balance-head-row"><div><div class="fi-balance-title">'+(isDue?"Outstanding Due — Patient-wise":"Wallet Balance — Patient-wise")+'</div>'+
      '<div class="fi-balance-sub">'+(isDue?"Kiska kitna due bacha hai, highest due pehle. Patient par tap karke detail kholo.":"Kiske wallet me kitna balance bacha hai, highest balance pehle. Patient par tap karke detail kholo.")+'</div></div>'+
      '<button type="button" class="fi-balance-close" aria-label="Close">×</button></div></div>'+
      '<div class="fi-balance-tools"><input class="fi-balance-search" type="search" placeholder="Search name, ID or branch…" aria-label="Search patients">'+
      '<div class="fi-balance-count">'+list.length+' patient'+(list.length===1?"":"s")+'</div></div>'+
      '<div class="fi-balance-list">'+(rows||'<div class="fi-balance-empty">'+(isDue?"Kisi patient ka due bacha nahi hai.":"Kisi patient ke wallet me balance nahi hai.")+'</div>')+
      '<div class="fi-balance-empty fi-balance-no-result" style="display:none">Search se koi patient nahi mila.</div></div>'+
      '<div class="fi-balance-foot"><span>Total '+(isDue?"Outstanding Due":"Wallet Liability")+'</span><b>'+inr(total)+'</b></div></div>';
    document.body.appendChild(overlay);
    document.addEventListener("keydown",financeBalanceEsc);
    overlay.addEventListener("click",function(e){if(e.target===overlay)closeFinanceBalanceList();});
    overlay.querySelector(".fi-balance-close").addEventListener("click",closeFinanceBalanceList);
    var input=overlay.querySelector(".fi-balance-search");
    var count=overlay.querySelector(".fi-balance-count");
    input.addEventListener("input",function(){
      var q=input.value.trim().toLowerCase(), shown=0;
      overlay.querySelectorAll(".fi-balance-row").forEach(function(row){
        var ok=!q||row.getAttribute("data-search").indexOf(q)>=0;
        row.style.display=ok?"":"none"; if(ok)shown++;
      });
      count.textContent=shown+" of "+list.length+" patient"+(list.length===1?"":"s");
      overlay.querySelector(".fi-balance-no-result").style.display=(list.length&&shown===0)?"":"none";
    });
    overlay.querySelectorAll(".fi-balance-row").forEach(function(row){
      row.addEventListener("click",function(){
        var key=row.getAttribute("data-patient-key"), name=row.getAttribute("data-patient-name");
        closeFinanceBalanceList();
        if(typeof viewPatientDetail==="function" && typeof patientLookup!=="undefined" && patientLookup[key]) viewPatientDetail(key);
        else if(typeof selectPatient==="function") selectPatient(name);
        else if(typeof viewPatientDetail==="function") viewPatientDetail(name);
      });
    });
    setTimeout(function(){try{input.focus();}catch(e){}},30);
  }
  window.openFinanceBalanceList=openFinanceBalanceList;
  window.closeFinanceBalanceList=closeFinanceBalanceList;
  function renderHTML(d){
    var ePct=pct(d.earn,d.prevEarn), sPct=pct(d.sessions,d.prevSessions), xPct=pct(d.expenses,d.prevExpenses);
    var pocPct=pctPlain(d.branch.POC,d.prevBranch.POC), phcPct=pctPlain(d.branch.PHC,d.prevBranch.PHC);
    var total=Math.max(1,d.earn);
    var modeColors={Cash:"#059669",UPI:"#2563eb",Card:"#7c3aed",Wallet:"#d97706",Other:"#94a3b8"};
    var modeBar=Object.keys(d.modes).map(function(m){
      var w=d.modes[m]/total*100; return w>0?'<i style="width:'+w.toFixed(1)+'%;background:'+modeColors[m]+'"></i>':"";
    }).join("");
    var modeRows=Object.keys(d.modes).map(function(m){
      return '<div class="fi-row"><span><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:'+modeColors[m]+';margin-right:6px"></span>'+m+'</span><b>'+inr(d.modes[m])+' · '+(d.modes[m]/total*100).toFixed(0)+'%</b></div>';
    }).join("");
    var docRows=d.doctors.length?d.doctors.map(function(x){
      return '<div class="fi-row"><span>'+esc(x.name)+'</span><b>'+x.sessions+' sess · '+inr(x.earn)+'</b></div>';
    }).join(""):'<div class="fi-sub">No sessions this month.</div>';
    var diagRows=d.diag.length?d.diag.map(function(x){
      return '<div class="fi-row"><span>'+esc(x.name)+'</span><b>'+x.sessions+' sess · '+inr(x.earn)+'</b></div>';
    }).join(""):'<div class="fi-sub">No sessions this month.</div>';
    var sixItems=d.six.map(function(x){return {label:finMonthLabel(x.key),val:x.val,top:x.val?("₹"+Math.round(x.val/1000)+"k"):"₹0"};});
    var dailyItems=[];
    for(var day=1;day<=d.daysInMonth;day++){
      var dt=d.monthKey+"-"+String(day).padStart(2,"0");
      dailyItems.push({label:(day===1||day%5===0||day===d.daysInMonth)?String(day):"",val:d.daily[dt]||0,top:""});
    }
    var fmtDay=function(dt){return dt?new Date(dt+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"—";};
    return ''+
    '<div class="fi-head"><h4>Finance Insights — '+esc(finMonthLabel(d.monthKey))+'</h4>'+
    '<p>Earning, production, expenses and saving at a glance · computed in '+d.ms+' ms</p></div>'+

    '<div class="fi-sec">Earning Insights</div><div class="fi-grid">'+
      card("#059669","Earning This Month",inr(d.earn),'<span class="'+ePct.cls+'">'+ePct.txt+'</span><br>Last month '+inr(d.prevEarn))+
      card("#2563eb", d.isCurrent?"Month-End Prediction":"Month Total (Actual)", inr(d.prediction),
        d.isCurrent?("At current pace: "+inr(d.earn)+" in "+d.elapsed+" days ÷ "+d.elapsed+" × "+d.daysInMonth+" days"):"Past month — actual total, no prediction")+
      card("#7c3aed","Due Recovery",inr(d.dueCollected),"Due collected this month<br>Outstanding due now <b>"+inr(d.dueOutstanding)+"</b><br><span class=\"fi-tap\">Tap to see patient-wise due ›</span>",' role="button" tabindex="0" title="Outstanding due patient-wise list" onclick="openFinanceBalanceList(\'due\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openFinanceBalanceList(\'due\')}"')+
      card("#d97706","Wallet Liability",inr(d.walletTotal),"Total patient wallet balance<br>held by the clinic right now<br><span class=\"fi-tap\">Tap to see patient-wise wallet ›</span>",' role="button" tabindex="0" title="Wallet balance patient-wise list" onclick="openFinanceBalanceList(\'wallet\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openFinanceBalanceList(\'wallet\')}"')+
    '</div><div class="fi-grid2" style="margin-top:12px">'+
      '<div class="fi-card" style="--fi-c:#0ea5e9"><div class="fi-lbl">Branch Split — POC vs PHC</div>'+
        '<div class="fi-bar"><i style="width:'+(d.branch.POC/total*100).toFixed(1)+'%;background:#0284c7"></i><i style="width:'+(d.branch.PHC/total*100).toFixed(1)+'%;background:#f59e0b"></i><i style="width:'+((d.branch.Other||0)/total*100).toFixed(1)+'%;background:#94a3b8"></i></div>'+
        '<div class="fi-row"><span>POC Orthocare</span><b>'+inr(d.branch.POC)+' · '+pocPct+'</b></div>'+
        '<div class="fi-row"><span>PHC Homecare</span><b>'+inr(d.branch.PHC)+' · '+phcPct+'</b></div>'+
        ((d.branch.Other>0)?'<div class="fi-row"><span>Other</span><b>'+inr(d.branch.Other)+'</b></div>':"")+
      '</div>'+
      '<div class="fi-card" style="--fi-c:#059669"><div class="fi-lbl">Payment Mode Split (Session Fees)</div>'+
        '<div class="fi-bar">'+modeBar+'</div>'+modeRows+'</div>'+
    '</div>'+

    '<div class="fi-sec">Production Insights</div><div class="fi-grid">'+
      card("#0f766e","Sessions This Month",String(d.sessions),'<span class="'+sPct.cls+'">'+sPct.txt+'</span><br>Last month '+d.prevSessions+' sessions')+
      card("#2563eb","New vs Repeat Patients",d.newPatients+" new · "+d.repeatPatients+" repeat",d.patientCount+" patients treated this month")+
      card("#7c3aed","Average Earning",inr(d.sessions?d.earn/d.sessions:0)+" / session",inr(d.patientCount?d.earn/d.patientCount:0)+" per patient")+
      card("#db2777","Best / Worst Day",(d.best?inr(d.best.val):"₹0")+" best","Best "+(d.best?fmtDay(d.best.date):"—")+" · Worst "+(d.worst?fmtDay(d.worst.date)+" "+inr(d.worst.val):"—")+" (active days)")+
    '</div><div class="fi-grid2" style="margin-top:12px">'+
      '<div class="fi-card" style="--fi-c:#f59e0b"><div class="fi-lbl">Doctor-Wise Production</div>'+docRows+'</div>'+
      '<div class="fi-card" style="--fi-c:#db2777"><div class="fi-lbl">Top Earning Diagnoses</div>'+diagRows+'</div>'+
    '</div>'+

    '<div class="fi-sec">Expenses and Saving</div><div class="fi-grid">'+
      card("#e11d48","Expenses This Month",inr(d.expenses),'<span class="'+xPct.cls+'">'+xPct.txt+'</span><br>Last month '+inr(d.prevExpenses))+
      card("#f59e0b","Commission","Paid "+inr(d.commissionPaid),"Payable <b>"+inr(d.commissionPayable)+"</b> · Calculated "+inr(d.commission)+'<br><button type="button" onclick="var el=document.getElementById(\'fin-daily-commission-card\'); if(el){el.scrollIntoView({behavior:\'smooth\',block:\'start\'}); var dt=document.getElementById(\'fin-daily-date\'); if(dt) dt.focus({preventScroll:true});}" style="margin-top:8px;background:#059669;color:#fff;border:none;border-radius:10px;padding:7px 12px;font-size:10px;font-weight:900;text-transform:uppercase;cursor:pointer">Daily Commission Payment \u2193</button>')+
      card("#059669","Net Saving",inr(d.saving),"Saving <b>"+d.savingPct.toFixed(1)+"%</b> of earning<br>Earning − Expenditure")+
      card("#dc2626","Package Expiry Alert",d.pkgCount+" package"+(d.pkgCount===1?"":"s"),"Expiring this month with sessions left<br>Remaining value <b>"+inr(d.pkgValue)+"</b>")+
    '</div>'+

    '<div class="fi-sec">Graphs</div><div class="fi-grid2">'+
      '<div class="fi-card" style="--fi-c:#2563eb"><div class="fi-lbl">Earning Trend — Last 6 Months</div>'+barChart(sixItems,"#2563eb",inr)+'</div>'+
      '<div class="fi-card" style="--fi-c:#0f766e"><div class="fi-lbl">Daily Earning — '+esc(finMonthLabel(d.monthKey))+'</div>'+barChart(dailyItems,"#14b8a6",inr)+'</div>'+
    '</div>'+
    '<div class="fi-note">Definitions: Earning = session fees of the month, same basis as Total Collection above and the dashboard. '+
    'Payment mode split divides those session fees by the mode recorded on each session row, so it adds up to Total Collection. '+
    'Due recovery = due-payment rows collected in the month; outstanding due and wallet liability are current patient balances. '+
    'New patient = first recorded session in this month. Package value = sessions remaining × per-session rate. '+
    'Commission payable is a memo line and is never deducted twice; Net Saving = Earning − Expenditure (expenditure includes commission paid).</div>';
  }
  function ensureContainer(){
    var sec=document.getElementById("tab-finance"); if(!sec) return null;
    var box=document.getElementById("fin-insights");
    if(box) return box;
    box=document.createElement("div"); box.id="fin-insights";
    // insert after the Expenditure section (which sits right after the 3 summary cards), before Doctor Commission
    var anchor=document.getElementById("fin-expenditure-card");
    if(!anchor){ var cards=document.getElementById("fin-total-collection"); anchor=cards?cards.closest(".grid"):null; }
    if(anchor && anchor.parentNode===sec) sec.insertBefore(box, anchor.nextSibling);
    else sec.appendChild(box);
    return box;
  }
  function renderInsights(){
    var box=ensureContainer(); if(!box) return null;
    var monthKey=(typeof finMonthKey==="function")?finMonthKey():new Date().toISOString().slice(0,7);
    var rowsLen=(typeof globalData!=="undefined"&&Array.isArray(globalData))?globalData.length:0;
    var expLen=(window.financeExpenses||[]).length;
    var patCount=0; try{patCount=Object.keys(patientLookup||{}).length;}catch(e){}
    var rulesKey=0; try{rulesKey=JSON.stringify(window.financeCommissionRules||{}).length;}catch(e){}
    var balanceKey=0; try{Object.values(patientLookup||{}).forEach(function(p){if(p)balanceKey+=Math.round((Number(p.walletBalance)||0)*100)+Math.round((Number(p.outstandingDue)||0)*100)*1000003;});}catch(e){}
    var key=[monthKey,rowsLen,expLen,patCount,rulesKey,balanceKey].join("|");
    if(cache.key===key && cache.html){
      if(box.innerHTML!==cache.html) box.innerHTML=cache.html;
      window.__finInsightsData=cache.data;
      window.__finInsightsCacheHit=true;
      return cache.data;
    }
    var d=compute(monthKey);
    var html=renderHTML(d);
    box.innerHTML=html;
    cache={key:key,html:html,data:d};
    window.__finInsightsCacheHit=false;
    window.__finInsightsLastMs=d.ms;
    window.__finInsightsData=d;
    return d;
  }
  window.__finInsightsCompute=compute;
  window.__finInsightsRender=renderInsights;
  // render only when Finance is rendered (tab open / month change / data load) — no timers
  if(typeof renderFinanceTab==="function" && !window.__finInsightsWrapped){
    var orig=renderFinanceTab;
    window.renderFinanceTab=function(){ var r=orig.apply(this,arguments); try{renderInsights();}catch(e){} return r; };
    window.__finInsightsWrapped=true;
  }
})();
