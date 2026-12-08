"""Build the shared Luz stage for other pages: luz-ab/shared/luz-card.js.

One source with /luz: the CSS, the pill markup and the pill/colour scripts are read from the same parts and copy.json
that build.py uses for /luz, so a change there reaches this block on the next run. Only the homepage layout
(parts/css/60-home-card.css) and the words above the stage are specific to this block.
On the homepage the existing chat (the #aa-chat-wrap embed, with its own full-screen code) is moved into the stage.

Run after build.py:  python3 luz-ab/src/tools/build_card.py"""
import json, os, re
HERE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
P = lambda *a: os.path.join(HERE, 'parts', *a)
KEEP = ['colours', 'store', 'math', 'limits']   # the homepage shows four short ones (Voice is the tallest card and would push the stage past one screen); /luz shows them all
# /luz ids -> homepage ids (the homepage chat embed keeps its own ids so its full-screen code still finds it)
IDS = [('section#book>div', '#cta-chatbot>.aa-hl'), ('#luzWrap', '#aa-hl-ask #aa-chat-wrap'), ('#luzChat', '#aa-chat-iframe'), ('#ask', '#aa-hl-ask')]
WORDS = {'en': {'h': 'hero.4', 'p': 'hero.5', 'link': 'See Luz', 'href': '/luz'},
         'fr': {'h': 'hero.4', 'p': 'hero.5', 'link': 'Découvrir Luz', 'href': '/fr-ca/luz'}}

def read(*a): return open(P(*a), encoding='utf-8').read()
def css():
    s = read('modules', 'chat-stage.css') + read('css', '17-ctl.css') + read('css', '18-ctl-morph.css') + read('css', '19-ctl-mobile.css') + read('css', '20-luz-pick.css')
    for a, b in IDS: s = s.replace(a, b)
    return s + read('css', '60-home-card.css')
def items(copy, lang):
    page = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
    i = page.index('<div class="aa-luzctl">') + len('<div class="aa-luzctl">'); j = page.index('{{@trust.3}}', i)
    parts = ['<div class="aa-it' + x for x in page[i:j].split('<div class="aa-it')[1:]]
    keep = [x for x in parts if re.match(r'<div class="aa-it[^"]*" data-k="(\w+)"', x).group(1) in KEEP]
    out = ''.join(keep)
    out = re.sub(r'\{\{@([\w-]+\.\d+)\}\}', lambda m: copy[m.group(1)][lang], out)
    assert '{{' not in out
    return out
CROP = r'''
/* Phones (< 992 px): crop the app's idle screen to the orb and its button, like /luz (same measured tables), scaled into the stage (up to 1.25x).
   A chat goes full screen through the homepage embed's own code; when it ends, the crop and the picked colour come back.
   Computers (Dec 6 to 7, Berley): the chat opens in the stage, like /luz. The app picks its layout from its own frame width when the chat starts
   (under 1,024 px: full screen, phone layout; 1,024+: its own move, orb slides left, chat box on the right, orb keeps its listening / thinking /
   talking states). So the frame is laid out at the chat's final size from the start (at least 1,024 px wide, 880 px tall) and scaled to the
   stage; idle only moves it up to show the orb and button. Opening and closing never resize or rescale the frame, so the orb never jumps:
   the only size change is the app's own (its orb goes from 40% to 32% of the frame height as it slides left). */
(function(){var ask=document.getElementById("aa-hl-ask"),open=false,chat=false,over=false,col=ask.closest(".aa-ask-col"),pick=col&&col.querySelector(".aa-pick-out"),facts=col&&col.querySelector(".aa-hl-facts"),MINW=1040;   /* the app goes phone-style at 1,024 px and under */
var desk=function(){return innerWidth>=992&&!!col&&!!pick;},mine=function(e){return /artelagency\.com$/.test((e.origin||"").replace(/^https?:\/\//,"").split(":")[0]);};
/* Measured in the app itself (Dec 7), per language: where the orb box starts (and, on phones, where Talk to Luz ends) at each frame width.
   Phones: frame 640 px tall. Computers: any height (the orb is 39.7% of it, Talk to Luz ends 104 px under the orb box).
   Values are never blended across a layout jump (more than 8 px between two samples): the nearer sample is used. */
var LANG=(/[?&]lang=fr/.test(f.getAttribute("src")||"")||/^\/fr-ca(\/|$)/.test(location.pathname))?"fr":"en";
var TP={"en":[[340,298,634],[360,298,634],[380,276,612],[400,276,612],[420,276,615],[440,276,626],[460,276,636],[480,276,647],[500,277,659],[520,258,651],[540,261,664],[560,263,677],[580,266,690],[600,268,703],[620,271,716],[640,273,729],[660,276,736],[680,278,738],[700,281,741],[720,283,743],[740,286,746],[760,288,748],[780,291,751],[800,293,753],[820,296,756],[840,298,758],[860,301,761],[880,303,763],[900,306,766]],"fr":[[340,328,664],[360,298,634],[380,298,634],[400,298,634],[420,276,615],[440,276,626],[460,276,636],[480,276,647],[500,277,659],[520,280,672],[540,282,685],[560,285,699],[580,266,690],[600,268,703],[620,271,716],[640,273,729],[660,276,736],[680,278,738],[700,281,741],[720,283,743],[740,286,746],[760,288,748],[780,291,751],[800,293,753],[820,296,756],[840,298,758],[860,301,761],[880,303,763],[900,306,766]]},TD={"en":[[905,278],[1000,284],[1100,290],[1200,296],[1300,305],[1320,307],[1400,309],[1460,312],[1500,312],[2400,312]],"fr":[[905,334],[1000,346],[1100,359],[1200,371],[1300,387],[1320,388],[1340,413],[1400,416],[1460,419],[1480,420],[1500,339],[2400,339]]};
function look(T,w,k){if(w<=T[0][0])return T[0][k];for(var i=1;i<T.length;i++)if(w<=T[i][0]){var a=T[i-1],b=T[i];if(Math.abs(b[k]-a[k])>8)return (w-a[0]<b[0]-w)?a[k]:b[k];return a[k]+(b[k]-a[k])*(w-a[0])/(b[0]-a[0]);}return T[T.length-1][k];}

function clear(){["top","left","width","height","min-height","transform","transform-origin","opacity","transition"].forEach(function(p){f.style.removeProperty(p);});}
function colour(el){var sw=document.querySelector(".luz-sw[aria-checked=true]"),v=sw&&sw.getAttribute("data-f");if(v)el.style.filter=v==="none"?"":v;}
function sc(el,s){el.style.setProperty("transform-origin","0 0","important");el.style.setProperty("transform",s!==1?"scale("+s.toFixed(4)+")":"none","important");}
function px(p,v){f.style.setProperty(p,(typeof v==="number"?v.toFixed(1)+"px":v),"important");}
/* phones */
var PH=640;function geomP(w,H){var s=1,LW=w,crop=0,end=0;for(var i=0;i<3;i++){LW=w/s;var tp=look(TP[LANG],LW,1),cb=look(TP[LANG],LW,2);crop=Math.round(tp-40);end=Math.round(cb+40);s=Math.min(1.25,H/(end-crop),w/340);}return{s:s,crop:crop,end:end,lw:LW};}   /* never narrower than 340 px, the first measured width */
function fitP(){ask.style.removeProperty("height");var H=ask.clientHeight,w=ask.clientWidth;if(!H||!w)return;var g=geomP(w,H);sc(f,g.s);
 px("width",g.lw);px("left",(w-g.lw*g.s)/2);px("min-height",0);px("height",Math.max(PH,g.end));px("top",-g.crop*g.s);   /* tall enough for the button and its air (the orb doesn't depend on the height on phones) */
 ask.style.height=Math.min(H,Math.round((g.end-g.crop)*g.s))+"px";want=f.style.cssText;}
/* computers: one geometry for idle and chat */
function chatH(){return Math.round(Math.max(600,Math.min(820,innerHeight*.78)));}
function G(narrow){var cs=getComputedStyle(col),pad=parseFloat(cs.paddingLeft)||0,fw=Math.round(Math.max(220,Math.min(280,innerWidth*.19)));col.style.setProperty("--aa-fw",fw+"px");
 /* scale: never below what keeps the app's text readable (it needs a frame at least 1,024 px wide); the frame's height follows the stage
    (the app sizes its chat box at 66% of it, up to 580, and its orb at 40% idle / 32% open) */
 var cw=col.clientWidth-2*pad,wc=cw-fw-2*pad,H=chatH();
 /* Dec 7 (Berley): with all three showing, the chat box sits exactly in the middle of the stage, Luz on its left, the facts card on its right.
    The frame is laid out 1,040 px wide; there, measured in the app, the chat box runs from 365 to 996 (centre 680.5) and the orb box starts
    no further left than 40. Scale: the orb and the card must both fit beside the centred chat box, and the text stays readable (0.8+).
    Too narrow for that: no card, and Luz and the chat are centred together as before. */
 var lw=MINW,CC=680.5,sOrb=(cw/2)/(CC-40),sCard=(cw/2-pad-fw-24)/(996-CC),room=Math.min(sOrb,sCard)>=.8,s=room?Math.min(.93,sOrb,sCard):Math.min(.93,cw/lw),top=look(TD[LANG],lw,1),lw0=narrow?Math.max(905,narrow/s):lw,top0=look(TD[LANG],lw0,1);
 /* the frame must be tall enough to hold the button with its air under it (French text is longer, so the orb starts lower):
    top + 39.7% of the frame + 104 + 56 <= the frame height (20 px spare) */
 var LH=Math.round(Math.max(640,Math.min(880,H/s),(Math.max(top,top0)+180)/.603)),cb=Math.min(580,.66*LH);   /* same height before and after the orb forms */
 lw=lw0;top=top0;
 var ow=.397*LH,B=top+ow+104,crop=Math.round(top-56),end=Math.round(B+56);   /* 56 px of air above the orb and under the button */
 return{s:s,lw:lw,wc:wc,cw:cw,H:H,LH:LH,cb:cb,room:room,fw:fw,pad:pad,crop:crop,end:end,ow:ow,top:top,B:B};}
/* Only the orb and the button start a chat in the app; a click anywhere else in the stage lands on this see-through layer (the page keeps
   scrolling over it), so the stage never opens without the app opening too. */
var gate=document.createElement("div");gate.className="aa-hl-gate";gate.setAttribute("aria-hidden","true");ask.appendChild(gate);
function holes(g,w){var L=(w-g.lw*g.s)/2,T=-g.crop*g.s,s=g.s,h=Math.round((g.end-g.crop)*s),cx=g.lw/2,r=function(x,y,ww,hh){x=L+x*s;y=T+y*s;ww*=s;hh*=s;
  return [x+"px "+y+"px",(x+ww)+"px "+y+"px",(x+ww)+"px "+(y+hh)+"px",x+"px "+(y+hh)+"px",x+"px "+y+"px"].join(",");};
 gate.style.clipPath="polygon(evenodd,0 0,"+w+"px 0,"+w+"px "+h+"px,0 "+h+"px,0 0,"+r(cx-g.ow/2,g.top,g.ow,g.ow)+",0 0,"+r(cx-86,g.B-56,172,64)+",0 0)";}
var want="";
/* The app forms its orb when 45% of it is visible, and the stage's clip counts. Until then the frame is only as wide as the idle stage
   (never under 905 px, where the app's layout changes); once formed, it widens to the chat's width. Same scale and height, so nothing moves. */
var formed=false,seen=0;
function fitD(){var w=ask.clientWidth;if(!w)return;var g=G(formed?0:w);sc(f,g.s);px("width",g.lw);px("height",g.LH);px("min-height",0);
 px("left",(w-g.lw*g.s)/2);px("top",-g.crop*g.s);ask.style.height=Math.round((g.end-g.crop)*g.s)+"px";holes(g,w);want=f.style.cssText;}
/* open: the chat box in the middle, Luz on its left; the facts card fades in on its right when Luz learns something */
function layChat(){var g=G();col.classList.toggle("aa-hl-room",g.room);sc(f,g.s);px("width",g.lw);px("height",g.LH);px("min-height",0);
 px("left",g.room?g.cw/2-680.5*g.s:(g.cw-g.lw*g.s)/2);   /* chat box centred; the card appears beside it without moving anything */
 /* the app centres its chat box in the frame; the stage shows that band (plus the hint line under it), not the empty frame around it */
 var bt=(g.LH-g.cb)/2-28,bb=(g.LH+g.cb)/2+44;px("top",-bt*g.s);ask.style.height=Math.round((bb-bt)*g.s)+"px";want=f.style.cssText;}
function fit(){if(open)return;if(desk())fitD();else fitP();}
/* the embed's own fit code resizes the frame (and its wrap) from the app's size messages; on computers ours wins */
if(window.MutationObserver)new MutationObserver(function(){if(!want||f.style.cssText===want)return;if(!desk()){if(!open)fitP();return;}if(chat)layChat();else if(!open)fitD();
 var w=document.getElementById("aa-chat-wrap");if(w&&w.style.height)w.style.removeProperty("height");}).observe(f,{attributes:true,attributeFilter:["style"]});
function slide(on){f.style.setProperty("transition",on?"top .56s cubic-bezier(.22,1,.36,1),left .56s cubic-bezier(.22,1,.36,1),opacity .3s ease":"opacity .3s ease","important");}
function openChat(){if(chat)return;chat=true;open=true;slide(true);col.classList.add("aa-hl-chat");layChat();}
/* End: the app flies its orb back to the middle and its header comes back; like /luz, the frame hides through that move, then shows cropped */
/* End starts a fresh conversation in the app, so what Luz had noted goes too */
function resetFacts(){if(!facts)return;facts.classList.remove("aa-on");[].forEach.call(facts.querySelectorAll("dl>div"),function(r){r.classList.remove("aa-has","aa-new");r.querySelector("dd").textContent="";});}
function closeChat(){if(!chat)return;chat=false;col.classList.remove("aa-hl-chat");setTimeout(resetFacts,400);slide(false);f.style.setProperty("opacity","0","important");try{f.blur();}catch(x){}
 setTimeout(function(){open=false;fit();colour(f);requestAnimationFrame(function(){f.style.removeProperty("opacity");});},950);}
/* In its side-by-side layout the app tells the page nothing when a chat starts (it only says when it ends). A click on the orb or Talk to Luz
   moves the keyboard focus into the frame, so that is the signal; a Tab into the frame doesn't count (it doesn't start a chat).
   Focus moves on press, so wait for the release: the click lands where it was aimed. */
var kbd=0;document.addEventListener("keydown",function(e){if(e.key==="Tab")kbd=Date.now();},true);
function arm(){if(Date.now()-kbd<800)return;setTimeout(function(){if(!chat&&!open&&desk()&&document.activeElement===f)openChat();},300);}
window.addEventListener("blur",arm);
/* also when this page is itself inside a frame (its window never had the focus, so no blur): watch for the focus landing on the app */
var wasIn=false;setInterval(function(){var inF=document.activeElement===f;if(inF&&!wasIn)arm();wasIn=inF;},200);
/* The embed's full-screen listener runs first (it was registered first). On desktop we hand the page straight back with the embed's own
   "close" path, in the same task, so nothing paints in between. */
function undoFS(){if(document.body.classList.contains("luz-fs"))window.dispatchEvent(new MessageEvent("message",{data:{type:"luz:fullscreen",on:false},origin:"https://app.artelagency.com"}));}
/* What Luz has learned: the app posts {type:"luz:fact",field,value} (or {type:"luz:lead",fields:{...}}). Each value appears as it's given. */
function fact(k,v){if(!facts||v==null||v==="")return;k=String(k).toLowerCase().replace(/[^a-z]/g,"");var al={contactname:"name",fullname:"name",firstname:"name",companyname:"company",business:"company",entreprise:"company",courriel:"email",telephone:"phone",tel:"phone",site:"website",url:"website",need:"need",notes:"need",goal:"need",besoin:"need"};k=al[k]||k;
 var row=facts.querySelector('[data-f="'+k+'"]');if(!row)return;var el=row.querySelector("dd");if(el.textContent===String(v))return;el.textContent=String(v).slice(0,80);row.classList.remove("aa-new");void row.offsetWidth;row.classList.add("aa-new","aa-has");facts.classList.add("aa-on");}
window.addEventListener("message",function(e){if(!e.isTrusted||!mine(e))return;var d=e.data||{};
 if(d.type==="luz:fact"){fact(d.field||d.key,d.value);return;}if(d.type==="luz:lead"&&d.fields){for(var k in d.fields)fact(k,d.fields[k]);return;}
 if(!desk())return;
 if(d.type==="luz:chat"){if(d.on)openChat();else closeChat();return;}
 if(d.type==="luz:fullscreen"){if(d.on){undoFS();openChat();[80,360,700].forEach(function(t){setTimeout(function(){if(chat){undoFS();layChat();}},t);});}else closeChat();return;}
},true);
window.addEventListener("message",function(e){if(!e.isTrusted||!mine(e)||desk())return;var d=e.data||{};
 if(d&&d.type==="luz:fullscreen"){open=!!d.on;if(open)clear();else setTimeout(function(){colour(f);fit();},50);}});
var mode=desk();function re(){if(desk()!==mode){mode=desk();if(!mode&&chat){chat=false;open=false;col.classList.remove("aa-hl-chat");}clear();want="";}if(chat)layChat();else fit();}
window.addEventListener("resize",re);if(window.ResizeObserver)new ResizeObserver(function(){if(!chat)re();}).observe(ask);
function form(){if(formed)return;formed=true;if(!open)fitD();}
if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=Date.now();io.disconnect();setTimeout(form,2600);}});},{threshold:.5});io.observe(ask);}else formed=true;
/* a visitor reaching for the orb early: widen now, so a click gets the side-by-side chat (the dots have mostly formed by 1.2 s) */
col.addEventListener("pointerenter",function(){if(seen&&Date.now()-seen>1200)form();});
fit();})();
'''
def js():
    s = read('js', '43-luz-pick-js.js') + '\n' + read('js', '48-ctl-js.js')
    # Dec 7 (Berley): on the homepage Luz starts in Artel orange (the first swatch, no filter); /luz keeps Ember
    assert s.count('pick(bs[Math.floor(bs.length/2)]);') == 1
    s = s.replace('pick(bs[Math.floor(bs.length/2)]);', 'pick(bs[0]);')
    return s.replace('getElementById("luzChat")', 'getElementById("aa-chat-iframe")') + CROP
CASES_URL = 'https://berley-aa.github.io/artel-animations/live/luz/assets/'
def cases_css():
    # the case-study rules from /luz's own stylesheet (the FAQ and logo-ring rules stay on /luz)
    src = read('css', '52-ring-cases-faq.css').replace('.aa-cases h2,.aa-faq h2{', '.aa-cases h2{')
    keep = [l for l in src.splitlines() if '.aa-case' in l]
    return '\n'.join(keep) + '\n' + read('css', '61-home-cases.css')
def cases(copy, lang):
    # the /luz case studies section, word for word; no rise-in (Berley: no animation), films from /luz's assets, id="process" so the nav and footer links still land here
    s = copy['trust.9'][lang]
    sec = s[s.index('<section class="aa-cases"'):s.index('</section>') + len('</section>')]
    sec = sec.replace('<section class="aa-cases"', '<section id="process" class="aa-cases"', 1).replace(' data-m="up"', '').replace('src="assets/', 'src="' + CASES_URL)
    # Dec 7 (Berley): no "Read their story" line on the homepage cards; the whole card is still the link to the story
    sec = sec.replace('<span>Read their story</span>', '').replace('<span>Lire leur histoire</span>', '')
    assert 'assets/' not in sec.replace(CASES_URL, '') and 'data-m' not in sec and 'their story' not in sec and 'leur histoire' not in sec
    return sec
CASES_JS = r'''
(function(){function swap(){var old=document.getElementById("process");if(!old||old.classList.contains("aa-cases")){if(!old&&(swap.n=(swap.n||0)+1)<60)setTimeout(swap,150);return;}
 var st=document.createElement("style");st.id="aaCasesCss";st.textContent=CC;document.head.appendChild(st);
 var t=document.createElement("div");t.innerHTML=C[/^\/fr-ca(\/|$)/.test(location.pathname)?"fr":"en"];var sec=t.firstChild;old.parentNode.replaceChild(sec,old);
 /* same play rule as /luz: films play while on screen, stay still with Reduce Motion */
 var r=false;try{r=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}if(r||!("IntersectionObserver" in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(x){var v=x.target;if(x.isIntersecting){var p=v.play();p&&p.catch&&p.catch(function(){})}else v.pause()})},{threshold:.35});
 [].forEach.call(sec.querySelectorAll("video"),function(v){io.observe(v)});}
if(document.readyState!=="loading")swap();else document.addEventListener("DOMContentLoaded",swap);})();
'''
FACTS = {'en': ('What Luz has so far', [('name', 'Name'), ('company', 'Company'), ('email', 'Email'), ('phone', 'Phone'), ('website', 'Website'), ('need', 'Looking for')]),
         'fr': ('Ce que Luz a noté', [('name', 'Nom'), ('company', 'Entreprise'), ('email', 'Courriel'), ('phone', 'Téléphone'), ('website', 'Site web'), ('need', 'Besoin')])}
def facts(l):
    # Dec 6 (Berley): a card on the right of the open chat. Dec 7: nothing shows until Luz learns something; each row appears as the visitor gives it
    h, rows = FACTS[l]
    return ('<aside class="aa-hl-facts" aria-live="polite"><p>' + h + '</p><dl>' +
            ''.join('<div data-f="' + k + '"><dt>' + v + '</dt><dd></dd></div>' for k, v in rows) + '</dl></aside>')
def main():
    copy = json.load(open(os.path.join(HERE, 'copy.json'), encoding='utf-8'))
    H = {}
    for l, w in WORDS.items():
        H[l] = ('<div><h2>' + copy[w['h']][l] + '</h2><p class="aa-hl-sub">' + copy[w['p']][l] + '</p>'
                '<a class="aa-hl-link" href="' + w['href'] + '">' + w['link'] + '</a></div>'
                '<div><div class="aa-ask-col"><div id="aa-hl-ask"></div><div class="aa-pick-out"><div class="aa-luzctl">' + items(copy, l) + '</div></div>' + facts(l) + '</div></div>')
    out = ('/* Built by luz-ab/src/tools/build_card.py from the /luz parts. Do not edit here. */\n(function(){\n'
           'if(window.__aaHl)return;window.__aaHl=1;\n'
           'var CSS=' + json.dumps(css(), ensure_ascii=False) + ',H=' + json.dumps(H, ensure_ascii=False) + ';\n'
           'function go(){var sec=document.getElementById("cta-chatbot"),wrap=document.getElementById("aa-chat-wrap"),f=document.getElementById("aa-chat-iframe");\n'
           ' if(!sec||!wrap||!f){if((go.n=(go.n||0)+1)<60)setTimeout(go,150);return;}\n'
           ' var st=document.createElement("style");st.id="aaHlCss";st.textContent=CSS;document.head.appendChild(st);\n'
           ' var lang=/^\\/fr-ca(\\/|$)/.test(location.pathname)?"fr":"en",box=document.createElement("div");box.className="aa-hl";box.innerHTML=H[lang];\n'
           ' sec.appendChild(box);sec.classList.add("aa-hl-sec");document.documentElement.classList.add("aa-hl-on");\n'
           ' box.querySelector("#aa-hl-ask").appendChild(wrap);\n'
           ' ["height","width","max-width","transform","transform-origin"].forEach(function(p){f.style.removeProperty(p);wrap.style.removeProperty(p);});f.__fit=0;\n'
           ' var nav=document.querySelector(".navbar");if(nav)box.style.setProperty("--aa-hl-nav",Math.round(nav.getBoundingClientRect().height)+"px");\n'
           + js() + '\n}\n'
           'if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go);\n'
           'var CC=' + json.dumps(cases_css(), ensure_ascii=False) + ',C=' + json.dumps({l: cases(copy, l) for l in WORDS}, ensure_ascii=False) + ';\n'
           + CASES_JS + '\n})();\n')
    os.makedirs(os.path.join(ROOT, 'shared'), exist_ok=True)
    p = os.path.join(ROOT, 'shared', 'luz-card.js'); open(p, 'w', encoding='utf-8').write(out); print('wrote', p, len(out))
if __name__ == '__main__': main()
