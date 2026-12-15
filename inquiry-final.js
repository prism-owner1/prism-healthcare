/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  var desktop=function(){return window.matchMedia('(min-width:1024px)').matches;};
  function initials(name){var p=String(name||'?').replace(/^(Mr|Mrs|Ms|Miss|Dr|Mast|Baby)\.?\s+/i,'').trim().split(/\s+/);return ((p[0]||'?')[0]+(p[1]?p[1][0]:'')).toUpperCase();}
  function ensureHero(){
    var sec=document.getElementById('tab-inquiry'); if(!sec) return null;
    var wrap=sec.querySelector(':scope > div'); if(!wrap) return null;
    var cards=wrap.querySelectorAll(':scope > .glass-card');
    if(cards[0])cards[0].classList.add('iq-input-card');
    if(cards[1])cards[1].classList.add('iq-registry-card');
    var grid=cards[0]?cards[0].querySelector('.grid'):null;
    if(grid&&grid.children[0])grid.children[0].classList.add('iq-col-1');
    if(grid&&grid.children[1])grid.children[1].classList.add('iq-col-2');
    var hero=document.getElementById('iq-hero');
    if(!hero){
      hero=document.createElement('div'); hero.id='iq-hero'; hero.className='iq-hero';
      hero.innerHTML='<h3>Patient Inquiries</h3><p>Follow up pending inquiries and convert them into enrolled patients.</p><div class="iq-stats">'
        +'<div class="iq-stat"><b id="iq-stat-pending">0</b><span>Pending Follow-up</span></div>'
        +'<div class="iq-stat"><b id="iq-stat-confirmed">0</b><span>Confirmed</span></div>'
        +'<div class="iq-stat"><b id="iq-stat-total">0</b><span>Total Inquiries</span></div>'
        +'<div class="iq-stat"><b id="iq-stat-rate">0%</b><span>Confirmation Rate</span></div></div>';
      wrap.parentNode.insertBefore(hero,wrap);
    }
    return hero;
  }
  function decorate(){
    ensureHero();
    var list=window.iqRegistry||[];
    var conf=list.filter(function(i){return i.confirmed;}).length;
    var pend=list.length-conf;
    var set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
    set('iq-stat-pending',pend); set('iq-stat-confirmed',conf); set('iq-stat-total',list.length);
    set('iq-stat-rate',(list.length?Math.round(conf/list.length*100):0)+'%');
    document.querySelectorAll('#iq-table-body tr').forEach(function(tr){
      tr.querySelectorAll('span').forEach(function(sp){
        if(sp.textContent.trim()==='Pending')sp.classList.add('iq-status-pending');
        if(sp.textContent.trim()==='Confirmed')sp.classList.add('iq-status-confirmed');
      });
      if(!desktop())return;
      var patientTd=tr.children[1];
      if(patientTd&&!patientTd.querySelector('.iq-avatar')){
        var nameEl=patientTd.querySelector('span.font-bold')||patientTd.querySelector('span');
        var av=document.createElement('span'); av.className='iq-avatar'; av.textContent=initials(nameEl?nameEl.textContent:'');
        patientTd.insertBefore(av,patientTd.firstChild);
      }
      var labels={ 'iq-btn-confirm':'Confirm','iq-btn-confirmed':'Confirmed','iq-btn-enroll':'Enroll','iq-btn-wa':'WhatsApp','iq-btn-call':'Call' };
      tr.querySelectorAll('.iq-btn').forEach(function(btn){
        if(btn.querySelector('.iq-btn-label'))return;
        for(var k in labels){ if(btn.classList.contains(k)){ var s=document.createElement('span'); s.className='iq-btn-label'; s.textContent=labels[k]; btn.appendChild(s); break; } }
      });
    });
  }
  function wrap(){
    if(typeof window.renderIqTable!=='function'||window.__iqFinalWrapped)return;
    window.__iqFinalWrapped=true;
    var orig=window.renderIqTable;
    window.renderIqTable=function(){ var r=orig.apply(this,arguments); decorate(); return r; };
    decorate();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wrap); else wrap();
  window.addEventListener('load',wrap);
  var wasDesktop=desktop();
  window.addEventListener('resize',function(){ var d=desktop(); if(d!==wasDesktop){wasDesktop=d; if(typeof window.renderIqTable==='function')window.renderIqTable();} });
})();
