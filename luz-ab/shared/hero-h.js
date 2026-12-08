/* HERO H (Dec 7, 2026, Berley) · STAGING TRIAL
   Flow H from the Homepage Motion Preview, as the homepage hero only: giant justified headline
   (bold and light words), the two sub lines and the buttons in one row, the photo underneath.
   Rounded corners on the photo and the buttons. The site navbar stays (H's own label strip is left out).
   Headline: Berley's original "AI agents and software that grow your business." (Dec 7). FR wording is a proposal waiting for his OK. Everything else on the page is untouched.
   Undo: set Home's ArtelLoopEnd15 back to 1.0.1 and publish staging. */
(function(){
  if(!/^\/(fr-ca\/?)?$/.test(location.pathname))return;
  var FR=/^\/fr-ca/.test(location.pathname);
  var T=FR?{l:[[['Des',0],['agents IA',1],['et',0],['des',0],['logiciels',1]],[['qui',0],['font',0],['croître',0],['votre',0],['entreprise.',0]]],
            s:['Des agents qui répondent, soumissionnent et réservent.','Des logiciels qui aident votre équipe à vendre plus.'],
            b:'Voir si je me qualifie',g:'Voir les résultats',k:[['5 jours → 3 s','Délai de réponse'],['5 $ → 0,15 $','Par demande réglée par l’IA'],['4,5/5','Satisfaction quand l’IA règle'],['890','Conversations en novembre']],ks:'Montreal Weights, nov. 2026. Données Voiceflow; satisfaction notée par IA.'}
          :{l:[[['AI agents',1],['and',0],['software',1]],[['that',0],['grow',0],['your',0],['business.',0]]],
            s:['Agents that answer, quote and book.','Software that helps your team sell more.'],
            b:'See if I qualify',g:'See the results',k:[['5 days → 3 s','Reply time'],['$5 → 15¢','Per ticket the AI solves'],['4.5/5','Satisfaction when the AI solves it'],['890','Conversations in November']],ks:'Montreal Weights, Nov 2026. Voiceflow data; satisfaction scored by AI.'};
  var css=''+
  'html body section.nx-hh,html body section#hero.nx-hh{display:flex;flex-direction:column;padding:76px var(--hr,40px) 0 var(--hl,40px)!important;height:100vh!important;min-height:640px!important;max-height:none!important}'+
  'section.nx-hh .hh-h1{margin:20px 0 0;font-weight:300;line-height:.9;letter-spacing:-.045em}'+
  'section.nx-hh .hh-l{display:block;white-space:nowrap;text-align:justify;text-align-last:justify}'+
  'section.nx-hh .hh-h1 b{font-weight:600}'+/* Dec 8 (Berley): Montreal Weights proof row at the top of the card */'html body section.nx-hh .hh-k{position:absolute;z-index:3;top:96px;left:var(--hl,40px);right:var(--hr,40px);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:32px;row-gap:16px;color:#F1F1EE}'+'section.nx-hh .hh-k b{display:block;font-weight:500;font-size:clamp(22px,2.3vw,44px);line-height:1;letter-spacing:-.03em;white-space:nowrap}'+'section.nx-hh .hh-k span{display:block;margin-top:8px;font-size:clamp(13px,.9vw,16px);line-height:1.3;opacity:.85}'+'section.nx-hh .hh-k small{grid-column:1/-1;font-size:12px;opacity:.7}'+'@media (max-width:991px){html body section.nx-hh .hh-k{top:84px;left:24px;right:24px;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px}section.nx-hh .hh-k b{font-size:22px}}'+
  'section.nx-hh .hh-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;column-gap:32px;align-items:center;margin-top:28px;flex:0 0 auto}'+
  'section.nx-hh .hh-row p{margin:0;font-size:clamp(15px,1.1vw,19px);line-height:1.35;font-weight:500;color:#1A1B1F}'+
  'section.nx-hh .hh-btns{display:flex;gap:12px;justify-self:end}'+
  'html body section.nx-hh a.nx-btn.hh-btn{border-radius:999px!important;height:48px;padding:0 24px;font-size:16px;font-weight:500;display:inline-flex;align-items:center;white-space:nowrap}'+
  'html body section.nx-hh a.hh-o{background:#FF7B00;color:#1D1D1F!important}'+
  'html body section.nx-hh a.hh-g{background:transparent;border:1px solid rgba(26,27,31,.35);color:#1A1B1F!important}'+
  'html body section.nx-hh a.nx-btn.hh-btn:focus-visible{outline:2px solid #1A1B1F;outline-offset:3px}'+
  'section.nx-hh .hh-ph{position:relative;margin:28px 0 32px;flex:1 1 auto;min-height:0;overflow:hidden;border-radius:24px;background:#3A342E}'+
  'section.nx-hh .hh-ph .nx-img{object-position:55% 34%}'+
  '@media(max-width:991px){html body section.nx-hh,html body section#hero.nx-hh{height:auto!important;min-height:100svh!important;padding:88px 20px 32px!important}'+
   'section.nx-hh .hh-l{white-space:normal;text-align:left;text-align-last:left}'+
   'section.nx-hh .hh-h1{font-size:clamp(44px,13vw,96px)!important;line-height:.95}'+
   'section.nx-hh .hh-row{grid-template-columns:1fr;row-gap:12px;margin-top:28px}'+
   'section.nx-hh .hh-btns{justify-self:start;flex-wrap:wrap;margin-top:8px}'+
   'section.nx-hh .hh-ph{margin:28px 0 0;height:44vh;flex:0 0 auto;border-radius:20px}}'+
  '/* Dec 7 (Berley): the photo fills the whole hero as its background; text in paper white over a dark wash for contrast; dark section ground so the navbar ink turns white */'+'html body section.nx-hh,html body section#hero.nx-hh{background:#2B2723!important;color:#F1F1EE}'+'section.nx-hh .hh-ph{position:absolute!important;inset:0;margin:0!important;border-radius:0!important;height:auto!important;z-index:0}'+'section.nx-hh .hh-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,12,.72) 0%,rgba(10,10,12,.5) 28%,rgba(10,10,12,0) 58%),linear-gradient(180deg,rgba(10,10,12,.38) 0%,rgba(10,10,12,0) 16%);pointer-events:none}'+'/* Dec 7 (Berley): headline and row sit at the bottom, over the bottom shadow, so the faces stay clear */'+'html body section.nx-hh,html body section#hero.nx-hh{justify-content:flex-end!important;padding-bottom:48px!important}'+'section.nx-hh .hh-h1{margin-top:0!important}'+'@media(max-width:991px){html body section.nx-hh,html body section#hero.nx-hh{min-height:100svh!important;padding-bottom:32px!important}}'+
  '/* Dec 8 (Berley): the photo is an inset card, 8 px from every edge (was 16, Berley: too wide), 24 px continuous corners (site card scale), so scrolling into the light section below feels natural. The gap colour is painted as a background image; background-color stays dark so the navbar ink still turns white over the photo. */'+'html body section.nx-hh,html body section#hero.nx-hh{background-color:#2B2723!important;background-image:linear-gradient(#E5E5E5,#E5E5E5)!important;padding-bottom:40px!important}'+'section.nx-hh .hh-ph{inset:8px!important;border-radius:24px!important}'+'/* Apple continuous corners (rulebook S8): the curve eases in instead of starting at one point; Chrome/Edge draw it, Safari and Firefox keep normal rounding */'+'@supports (corner-shape:squircle){section.nx-hh .hh-ph{corner-shape:squircle}}'+'@media(max-width:991px){html body section.nx-hh,html body section#hero.nx-hh{padding-bottom:28px!important}section.nx-hh .hh-ph{inset:8px!important;border-radius:20px!important}}'+'section.nx-hh .hh-h1,section.nx-hh .hh-row{position:relative;z-index:1}'+'section.nx-hh .hh-h1,section.nx-hh .hh-row p{color:#F1F1EE!important}'+'html body section.nx-hh a.hh-g{border-color:rgba(241,241,238,.6)!important;color:#F1F1EE!important}'+'html body section.nx-hh a.nx-btn.hh-btn:focus-visible{outline-color:#F1F1EE}'+'@media(max-width:991px){section.nx-hh .hh-ph{height:auto!important}}';
  var st=document.createElement('style');st.id='aaHeroH';st.textContent=css+'/* Dec 8 (Berley): offer section, no eyebrow strip ("The offer" / "By application" and its two hairlines) */html body #free-pilot .fp-eyebrow,html body #team .u-strip{display:none!important}/* Dec 8 (Berley): offer photo as an inset card like the hero: 8 px gap, 24 px squircle corners (20 on phones). Light gap painted as a background image, background-color stays dark for the nav ink */html body section#free-pilot{background-image:linear-gradient(#E5E5E5,#E5E5E5)!important}html body section#free-pilot::before,html body section#free-pilot::after{inset:8px!important;border-radius:24px!important}@supports (corner-shape:squircle){html body section#free-pilot::before,html body section#free-pilot::after{corner-shape:squircle}}@media (max-width:767px){html body section#free-pilot::before,html body section#free-pilot::after{border-radius:20px!important}}';document.head.appendChild(st);
  function line(ws){return '<span class="hh-l">'+ws.map(function(w){return w[1]?'<b>'+w[0].replace(/ /g,'\u00a0')+'</b>':w[0]}).join(' ')+'</span>'}
  function build(sec){
    if(sec.classList.contains('nx-hh'))return;
    var img=sec.querySelector('.nx-img');if(!img)return;
    sec.classList.remove('nx-d');sec.classList.add('nx-hh');
    sec.innerHTML='<div class="hh-k rv" style="--d:.8s">'+T.k.map(function(k){return '<div><b>'+k[0]+'</b><span>'+k[1]+'</span></div>'}).join('')+'<small>'+T.ks+'</small></div>'+'<div role="heading" aria-level="1" class="hh-h1 rv" style="--d:.3s">'+line(T.l[0])+line(T.l[1])+'</div>'+
      '<div class="hh-row"><p class="rv" style="--d:.55s">'+T.s[0]+'</p><p class="rv" style="--d:.62s">'+T.s[1]+'</p>'+
      '<div class="hh-btns rv" style="--d:.7s"><a class="nx-btn hh-btn hh-o" href="#cta-chatbot">'+T.b+'</a><a class="nx-btn hh-btn hh-g" href="#selected-work">'+T.g+'</a></div></div>'+
      '<div class="hh-ph rvc" style="--d:.4s">'+img.outerHTML+'</div>';
    fit(sec);
  }
  /* edges: same lines as the navbar (logo on the left, Login on the right) */
  function edges(){var nb=document.querySelector('.navbar');if(!nb||innerWidth<992)return null;
    var br=nb.querySelector('.w-nav-brand img')||nb.querySelector('.w-nav-brand');var as=[].filter.call(nb.querySelectorAll('a'),function(a){return a.offsetWidth>0&&(/app\.artelagency\.com/.test(a.href)||/log\s*in|connexion/i.test(a.textContent))});
    if(!br)return null;var l=br.getBoundingClientRect().left,r=as.length?as[as.length-1].getBoundingClientRect().right:innerWidth-40;if(l<=0)return null;return {l:l,r:document.documentElement.clientWidth-r}}
  /* one font size for both lines: the longest line fills the width, the other is justified to the same width */
  function fit(sec){var h=sec.querySelector('.hh-h1');if(!h)return;
    if(innerWidth<992){h.style.fontSize='';sec.style.removeProperty('--hl');sec.style.removeProperty('--hr');return}
    if(!sec.closest('#aa-loop')){var e=edges();if(e){sec.style.setProperty('--hl',Math.round(e.l)+'px');sec.style.setProperty('--hr',Math.round(e.r)+'px')}}
    var W=h.clientWidth;if(!W)return;h.style.fontSize='100px';
    var m=0;[].forEach.call(h.querySelectorAll('.hh-l'),function(l){l.style.display='inline-block';l.style.textAlignLast='left';m=Math.max(m,l.scrollWidth);l.style.display='';l.style.textAlignLast=''});
    /* Dec 7 (Berley): lines still run edge to edge (justified), type at 88% of the full-width size so the photo is a bit bigger */
    if(m)h.style.fontSize=(100*W/m*0.88).toFixed(2)+'px'}
  function run(){[].forEach.call(document.querySelectorAll('section.nx-d.nx-hero, #hero.nx-d'),build)}
  function refit(){[].forEach.call(document.querySelectorAll('section.nx-hh'),fit)}
  var mo=new MutationObserver(run);mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect()},20000);run();
  addEventListener('resize',function(){clearTimeout(refit.t);refit.t=setTimeout(refit,120)},{passive:true});
  addEventListener('load',refit);if(document.fonts)document.fonts.ready.then(refit);
})();
