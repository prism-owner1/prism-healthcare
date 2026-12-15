/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  if(window.__enrollFinal4Init) return; window.__enrollFinal4Init=true;
  function build(){
    /* Tag body-chart grid for screenshot layout (chart left, VAS/findings right) */
    var wrap=document.getElementById('enroll-image-wrap');
    if(wrap){
      var grid=wrap.closest('.grid');
      if(grid) grid.classList.add('ef4-body-grid');
    }
    var overlay=document.getElementById('overlay');
    if(!overlay) return;
    /* Move popup to body level: escapes transformed/filtered ancestors and the
       form column, so position:fixed is truly viewport-fixed at any scroll position.
       Same node moved, so IDs and Save/Cancel handlers are preserved. */
    if(overlay.parentNode!==document.body) document.body.appendChild(overlay);
    var modal=overlay.querySelector('.modal');
    if(modal && !modal.querySelector('.ef4-modal-body')){
      var head=document.createElement('div'); head.className='ef4-modal-head';
      var body=document.createElement('div'); body.className='ef4-modal-body';
      var title=modal.querySelector('h3'), sub=modal.querySelector('.sub');
      var actions=modal.querySelector('.modal-actions');
      if(title) head.appendChild(title);
      if(sub) head.appendChild(sub);
      Array.prototype.slice.call(modal.querySelectorAll(':scope > .field')).forEach(function(f){ body.appendChild(f); });
      modal.insertBefore(head, modal.firstChild);
      if(actions) modal.insertBefore(body, actions); else modal.appendChild(body);
    }
    /* Page scroll lock while open; internal modal scroll only if content exceeds screen */
    function syncLock(){
      var open=overlay.classList.contains('show');
      document.documentElement.classList.toggle('ef4-popup-open',open);
      document.body.classList.toggle('ef4-popup-open',open);
      if(open){
        var b=overlay.querySelector('.ef4-modal-body');
        if(b) b.scrollTop=0;
      }
    }
    new MutationObserver(syncLock).observe(overlay,{attributes:true,attributeFilter:['class']});
    syncLock();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build);
  else build();
})();
