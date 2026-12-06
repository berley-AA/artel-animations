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
KEEP = ['colours', 'voice', 'store', 'limits']   # the homepage shows four; /luz shows them all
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
def js():
    s = read('js', '43-luz-pick-js.js') + '\n' + read('js', '48-ctl-js.js')
    return s.replace('getElementById("luzChat")', 'getElementById("aa-chat-iframe")')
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
           'if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go);\n})();\n')
    os.makedirs(os.path.join(ROOT, 'shared'), exist_ok=True)
    p = os.path.join(ROOT, 'shared', 'luz-card.js'); open(p, 'w', encoding='utf-8').write(out); print('wrote', p, len(out))
if __name__ == '__main__': main()
