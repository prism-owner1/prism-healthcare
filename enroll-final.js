/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  if(window.__enrollFinalInit) return; window.__enrollFinalInit=true;
  function $(id){return document.getElementById(id);}
  function build(){
    var tab=$('tab-enroll'); if(!tab||tab.dataset.efBuilt) return;
    var cards=Array.prototype.slice.call(tab.querySelectorAll(':scope > .glass-card'));
    if(cards.length<5) return;
    tab.dataset.efBuilt='1';
    var hero=cards[0]; hero.classList.add('ef-hero');
    var ico=hero.querySelector('div.w-12')||hero.querySelector('div'); if(ico) ico.classList.add('ef-hero-ico');
    var chip=hero.querySelector('h2')&&hero.querySelector('h2').parentNode.querySelector('span');
    if(chip) chip.classList.add('ef-chip');
    var syncBtn=null;
    hero.querySelectorAll('button').forEach(function(b){ if(/sync id/i.test(b.textContent)) syncBtn=b; });
    if(syncBtn) syncBtn.classList.add('ef-sync');
    /* Layout: move existing section cards + submit into main column (nodes moved, IDs/handlers preserved) */
    var layout=document.createElement('div'); layout.className='ef-layout';
    var main=document.createElement('div'); main.className='ef-main';
    layout.appendChild(main);
    hero.parentNode.insertBefore(layout,hero.nextSibling);
    cards.slice(1,5).forEach(function(card,i){
      card.classList.add('ef-card','ef-c'+(i+1));
      card.querySelectorAll('div,span').forEach(function(el){
        if(el.children.length===0 && el.textContent.trim()==='0'+(i+1)) el.classList.add('ef-num');
      });
      main.appendChild(card);
    });
    var submit=$('en-submit-btn');
    if(submit){
      var wrap=submit.closest('#tab-enroll > div')||submit.parentNode;
      /* UIFIX15: submit stays AFTER Billing (last section card). Billing is
         not moved into .ef-main, so appending submit to main put the
         Complete Patient Enrollment button above Billing. */
      var lastCard=cards[cards.length-1];
      if(lastCard && lastCard.parentNode) lastCard.parentNode.insertBefore(wrap,lastCard.nextSibling);
      else main.appendChild(wrap);
    }
    /* Branch POC/PHC toggle driving the existing select (change handler = generateClinicalID) */
    var branch=$('en-branch');
    if(branch){
      var wrapSel=branch.parentNode;
      var seg=document.createElement('div'); seg.className='ef-seg'; seg.id='ef-branch-seg';
      seg.innerHTML='<button type="button" data-branch="POC">Orthocare (POC)</button><button type="button" data-branch="PHC">Homecare (PHC)</button>';
      wrapSel.parentNode.insertBefore(seg,wrapSel);
      wrapSel.classList.add('ef-hide-select');
      seg.querySelectorAll('button').forEach(function(btn){
        btn.addEventListener('click',function(){
          if(branch.value!==btn.dataset.branch){
            branch.value=btn.dataset.branch;
            branch.dispatchEvent(new Event('change',{bubbles:true}));
          }
          sync();
        });
      });
    }
    /* Red Flags panel expanded like sample; existing toggle still collapses it */
    var rfBody=$('enroll-emr-safety-body');
    if(rfBody){
      var panel=rfBody.parentNode; if(panel) panel.classList.add('ef-redflags');
      if(rfBody.classList.contains('hidden')){
        rfBody.classList.remove('hidden');
        var chev=$('en-emr-chevron'); if(chev) chev.style.transform='rotate(180deg)';
      }
    }
    tab.addEventListener('input',sync);
    tab.addEventListener('change',sync);
    setInterval(sync,700);
    sync();
  }
  function sync(){
    var tab=$('tab-enroll'); if(!tab||!tab.dataset.efBuilt) return;
    var branchEl=$('en-branch'), branch=branchEl?branchEl.value:'POC';
    var seg=$('ef-branch-seg');
    if(seg) seg.querySelectorAll('button').forEach(function(b){
      b.className = b.dataset.branch===branch ? (branch==='POC'?'ef-on-poc':'ef-on-phc') : '';
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build);
  else build();
})();
