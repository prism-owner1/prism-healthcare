/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
/* Finance filter buttons (Audit Trail jaise pills): click par related
   section par scroll + highlight. Design/colour pehle jaisa hi hai,
   koi section hide nahi hota. */
(function(){
  var targets={collection:'fin-summary-cards',expenditure:'fin-expenditure-card',commission:'fin-commission-card',duewallet:'fin-insights'};
  var timer=null;
  function clearHighlight(){
    document.querySelectorAll('.fin-filter-highlight').forEach(function(el){el.classList.remove('fin-filter-highlight');});
  }
  window.setFinanceFilter=function(kind){
    ['all','collection','expenditure','commission','duewallet'].forEach(function(k){
      var btn=document.getElementById('fin-filter-'+k);
      if(!btn) return;
      btn.className='px-3 py-1.5 rounded-lg cursor-pointer whitespace-nowrap flex-shrink-0 '+(k===kind
        ?'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
        :'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white');
    });
    clearHighlight();
    clearTimeout(timer);
    if(kind==='all'){
      var sec=document.getElementById('tab-finance');
      if(sec) sec.scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    var el=document.getElementById(targets[kind]);
    if(!el && kind==='duewallet' && typeof renderFinanceTab==='function'){
      try{renderFinanceTab();}catch(e){}
      el=document.getElementById(targets[kind]);
    }
    if(!el) return;
    el.scrollIntoView({behavior:'smooth',block:'start'});
    if(kind==='duewallet'){
      var hit=false;
      el.querySelectorAll('.fi-card').forEach(function(card){
        var t=card.textContent||'';
        if(t.indexOf('Due Recovery')>=0||t.indexOf('Wallet Liability')>=0){card.classList.add('fin-filter-highlight');hit=true;}
      });
      if(!hit) el.classList.add('fin-filter-highlight');
    }else{
      el.classList.add('fin-filter-highlight');
    }
    timer=setTimeout(clearHighlight,2400);
  };
})();
