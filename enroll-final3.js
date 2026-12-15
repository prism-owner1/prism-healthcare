/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
(function(){
  if(window.__enrollFinal3Init) return; window.__enrollFinal3Init=true;
  function build(){
    var wrap=document.getElementById('enroll-image-wrap');
    if(wrap && !wrap.querySelector('.ef3-lr')){
      /* Positions from existing ZONES (1023x723): Front figure x~70-310, Side x~452-595, Back x~668-992.
         Existing labels call image-left "Left" and image-right "Right" on both Front and Back,
         so markers follow that same convention. */
      var marks=[
        {t:'L',c:'ef3-lr-l',x:'6.5%',title:'Front view - Left (as labelled in findings)'},
        {t:'R',c:'ef3-lr-r',x:'29%',title:'Front view - Right (as labelled in findings)'},
        {t:'SIDE',c:'ef3-lr-side',x:'50.6%',title:'Side view'},
        {t:'L',c:'ef3-lr-l',x:'67.5%',title:'Back view - Left'},
        {t:'R',c:'ef3-lr-r',x:'93.5%',title:'Back view - Right'}
      ];
      marks.forEach(function(m){
        var d=document.createElement('div');
        d.className='ef3-lr '+m.c; d.textContent=m.t; d.title=m.title;
        d.style.left=m.x; wrap.appendChild(d);
      });
    }
    /* HEP search had a magnifier emoji in placeholder duplicating the search icon */
    var hep=document.getElementById('enroll-hep-search');
    if(hep && hep.placeholder) hep.placeholder=hep.placeholder.replace(/^[^A-Za-z]+/,'');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build);
  else build();
})();
