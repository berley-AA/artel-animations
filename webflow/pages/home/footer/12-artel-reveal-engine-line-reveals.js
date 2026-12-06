
(function(){
  function init(){
    if(window.__aaRv) return; window.__aaRv=1;
    var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('rv-on');
    function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
    function splitLines(t){
      if(!t || RM) return t;
      if(!t.dataset.rvOrig) t.dataset.rvOrig=t.textContent;
      var words=t.dataset.rvOrig.split(/\s+/).filter(Boolean);
      t.innerHTML=words.map(function(w){
        return '<span class="rvW" style="display:inline-block;white-space:pre">'+esc(w)+' </span>';
      }).join('');
      var ws=[].slice.call(t.querySelectorAll('.rvW'));
      var lines=[],cur=[],top=null;
      ws.forEach(function(w){
        var y=Math.round(w.offsetTop);
        if(top===null) top=y;
        if(Math.abs(y-top)>3){ lines.push(cur); cur=[]; top=y; }
        cur.push(w);
      });
      if(cur.length) lines.push(cur);
      t.innerHTML=lines.map(function(l,i){
        var txt=l.map(function(w){ return w.textContent; }).join('').replace(/\s+$/,'');
        return '<span class="rvLw"><span class="rvL" style="transition:transform .95s cubic-bezier(.19,1,.22,1) '+(i*0.1).toFixed(2)+'s, opacity .55s ease '+(i*0.1).toFixed(2)+'s">'+esc(txt)+'</span></span>';
      }).join('');
      return t;
    }
    function reveal(t,instant){
      if(!t) return;
      t.querySelectorAll('.rvL').forEach(function(l){
        if(instant){ l.style.transition='none'; }
        l.classList.add('go');
      });
    }
    var h1=document.querySelector('#hero h1 strong')||document.querySelector('#hero h1');
    var h2=document.querySelector('#hero h2 strong')||document.querySelector('#hero h2');
    function heroArm(){
      splitLines(h1); splitLines(h2);
      function fire(){
        setTimeout(function(){ reveal(h1); },1700);
        setTimeout(function(){ reveal(h2); },2050);
      }
      if(document.documentElement.classList.contains('aa-bg-ready')) fire();
      else{
        var mo=new MutationObserver(function(){
          if(document.documentElement.classList.contains('aa-bg-ready')){ mo.disconnect(); fire(); }
        });
        mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
        setTimeout(function(){ try{mo.disconnect();}catch(e){} fire(); },6000);
      }
    }
    if(!RM){
      if(document.fonts && document.fonts.ready) document.fonts.ready.then(heroArm);
      else setTimeout(heroArm,400);
      var rw=window.innerWidth;
      window.addEventListener('resize',function(){
        if(Math.abs(window.innerWidth-rw)<80) return;
        rw=window.innerWidth;
        [h1,h2,bbHead].forEach(function(t){ if(t&&t.dataset.rvOrig){ splitLines(t); reveal(t,true); } });
      },{passive:true});
    }
    var bb=document.querySelector('#clients.section-9:not(.description)');
    var bbHead=document.querySelector('#clients .bb-headline');
    if(bbHead && !RM){
      var bbSplit=function(){ splitLines(bbHead); if(bb && bb.classList.contains('rv-in')) reveal(bbHead); };
      if(document.fonts && document.fonts.ready) document.fonts.ready.then(bbSplit); else bbSplit();
    }
    if(bb && 'IntersectionObserver' in window && !RM){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(en){
          if(en.isIntersecting){
            bb.classList.add('rv-in');
            if(bbHead) setTimeout(function(){ reveal(bbHead); },250);
            io.unobserve(bb);
          }
        });
      },{threshold:0.18});
      io.observe(bb);
    } else if(bb){ bb.classList.add('rv-in'); if(bbHead) reveal(bbHead); }
    var tw=document.querySelector('#team .team-wrap');
    if(tw && 'IntersectionObserver' in window && !RM){
      var tio=new IntersectionObserver(function(es){
        es.forEach(function(en){ if(en.isIntersecting){ tw.classList.add('tm-in'); tio.unobserve(tw); } });
      },{threshold:0.25});
      tio.observe(tw);
    } else if(tw){ tw.classList.add('tm-in'); }
    /* Dec 6 (Berley): the wheel paging between sections (cluster snap) is gone; the page scrolls smoothly like /luz. */
  }
  if(document.readyState!=='loading') init();
  else document.addEventListener('DOMContentLoaded',init);
})();
