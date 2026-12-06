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
def crop_tables():
    # the measured crop tables (where the app's paragraph ends, where its button ends, per width) come from /luz's own code
    s = read('js', '32-qualify-form-artel-dashboard-sent.js')
    return s[s.index('    const lerp = (T, w)'):s.index('    const fit = () =>')]
CROP = r'''
/* Crop the app's idle screen to the orb and its button, like /luz (same measured tables), then scale it into the stage (up to 1.25x, so a taller stage shows a bigger orb, Dec 6).
   While a chat is open the homepage embed's own full-screen code owns the frame, so the crop steps aside;
   when it closes, the crop and the picked colour come back (the embed restores the frame's old style, without the colour). */
(function(){var ask=document.getElementById("aa-hl-ask"),open=false;
''' + '%TABLES%' + r'''
function clear(){["top","width","min-height","transform","transform-origin"].forEach(function(p){f.style.removeProperty(p);});}
function fit(){if(open)return;ask.style.removeProperty("height");var H=ask.clientHeight,w=ask.clientWidth;if(!H||!w)return;var s=1,W=w,crop=0,end=0;
 for(var i=0;i<3;i++){W=w/s;crop=Math.round(lerp(LEDE,W)+14+44);end=Math.floor(btnBottom(W)+9);s=Math.min(1.25,H/(end-crop));}
 f.style.setProperty("transform-origin","0 0","important");f.style.setProperty("transform",s!==1?"scale("+s.toFixed(4)+")":"none","important");
 f.style.setProperty("width",(w/s).toFixed(1)+"px","important");f.style.setProperty("min-height",end+"px","important");f.style.setProperty("top",(-crop*s).toFixed(1)+"px","important");
 /* the stage is never taller than the cropped orb and button, so no white band under the button */
 ask.style.height=Math.min(H,Math.round((end-crop)*s))+"px";}
window.addEventListener("message",function(e){if(!/artelagency\.com$/.test((e.origin||"").replace(/^https?:\/\//,"").split(":")[0]))return;var d=e.data||{};
 if(d&&d.type==="luz:fullscreen"){open=!!d.on;if(open)clear();else setTimeout(function(){var sw=document.querySelector(".luz-sw[aria-checked=true]"),v=sw&&sw.getAttribute("data-f");if(v)f.style.filter=v==="none"?"":v;fit();},50);}});
window.addEventListener("resize",fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(ask);fit();})();
'''
def js():
    s = read('js', '43-luz-pick-js.js') + '\n' + read('js', '48-ctl-js.js')
    return s.replace('getElementById("luzChat")', 'getElementById("aa-chat-iframe")') + CROP.replace('%TABLES%', crop_tables())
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
    assert 'assets/' not in sec.replace(CASES_URL, '') and 'data-m' not in sec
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
def main():
    copy = json.load(open(os.path.join(HERE, 'copy.json'), encoding='utf-8'))
    H = {}
    for l, w in WORDS.items():
        H[l] = ('<div><h2>' + copy[w['h']][l] + '</h2><p class="aa-hl-sub">' + copy[w['p']][l] + '</p>'
                '<a class="aa-hl-link" href="' + w['href'] + '">' + w['link'] + '</a></div>'
                '<div><div class="aa-ask-col"><div id="aa-hl-ask"></div><div class="aa-pick-out"><div class="aa-luzctl">' + items(copy, l) + '</div></div></div></div>')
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
