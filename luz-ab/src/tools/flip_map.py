"""Refresh assets/lang-flip.json from the built pages, so every block on the page has its other-language twin.
Loads luz.html and luz-fr.html (and the BF pair) with scripts off, finds blocks the same way js/lang-flip.js does,
pairs them in page order, and adds the pairs the map is missing. Existing entries are kept as they are.
The price line sits where EN and FR differ in block count, so it was added by hand on Dec 5.
Run after build.py:  python3 luz-ab/src/tools/flip_map.py"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MAP = os.path.join(ROOT, 'assets', 'lang-flip.json')
JS = r"""()=>{
 const SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,IFRAME:1,CANVAS:1,VIDEO:1,TEMPLATE:1,svg:1,SVG:1,SELECT:1,TEXTAREA:1};
 const INL={SPAN:1,B:1,STRONG:1,EM:1,I:1,A:1,BR:1,SUP:1,SUB:1,SMALL:1,MARK:1,CODE:1,ABBR:1,TIME:1,U:1,S:1,Q:1};
 const norm=s=>s.replace(/\s+/g,' ').trim();
 const inSkip=e=>{while(e){if(SKIP[e.tagName])return true;e=e.parentElement}return false};
 const ok=e=>{if(SKIP[e.tagName])return false;for(const k of e.querySelectorAll('*'))if(!INL[k.tagName])return false;return /[A-Za-zÀ-ÿ]/.test(e.textContent)};
 const B=[];for(const e of document.body.querySelectorAll('*')){if(inSkip(e)||!ok(e))continue;if(e.parentElement&&e.parentElement!==document.body&&ok(e.parentElement))continue;let g=[],q=e;for(let i=0;i<5&&q&&q!==document.body;i++){g.push(q.tagName+'.'+(typeof q.className=='string'?q.className:''));q=q.parentElement}B.push([norm(e.textContent),e.innerHTML,g.join('<')])}
 const T=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=tw.nextNode())){const p=n.parentElement;if(!p||inSkip(p)||ok(p))continue;const k=norm(n.data);if(k&&/[A-Za-zÀ-ÿ]/.test(k))T.push(k)}
 const A=[];for(const a of ['aria-label','alt','placeholder','title'])for(const e of document.querySelectorAll('['+a+']')){if(!inSkip(e))A.push(a+'|'+e.getAttribute(a))}
 return {B,T,A,title:document.title,desc:(document.querySelector('meta[name=description]')||{}).content||''}}"""
PORT = 8799
def serve():
    import http.server, threading, functools
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    h = type('H', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *a: None}); h = functools.partial(h, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h); threading.Thread(target=srv.serve_forever, daemon=True).start(); return srv
async def grab(p, f):
    """The page body is drawn from a template by js/dcrt.js, so the page runs with scripts on, served locally."""
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = await (await b.new_context(viewport={'width': 1440, 'height': 900})).new_page()
    await pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
    await pg.goto(f'http://127.0.0.1:{PORT}/{f}', wait_until='load'); await pg.wait_for_timeout(4000)
    r = await pg.evaluate(JS); await b.close(); return r
async def main():
    M = json.load(open(MAP, encoding='utf8')); added = 0; warn = []
    srv = serve()
    async with async_playwright() as p:
        for en, fr in [('luz.html', 'luz-fr.html'), ('luz-bf.html', 'luz-bf-fr.html')]:
            E, F = await grab(p, en), await grab(p, fr)
            for kind in ('B', 'T', 'A'):
                if len(E[kind]) == len(F[kind]): Z = list(zip(E[kind], F[kind]))
                elif kind == 'B':   # counts differ: pair only blocks whose structure lines up
                    import difflib
                    sm = difflib.SequenceMatcher(None, [x[2] for x in E['B']], [y[2] for y in F['B']], autojunk=False)
                    Z = [(E['B'][a.a + i], F['B'][a.b + i]) for a in sm.get_matching_blocks() for i in range(a.size)]
                    warn.append(f'{en}: B count {len(E[kind])} vs {len(F[kind])}, paired {len(Z)} by structure')
                else: warn.append(f'{en}: {kind} count {len(E[kind])} vs {len(F[kind])}, skipped'); continue
                for x, y in Z:
                    if kind == 'B': pairs = [('fr', 'b', x[0], y[1]), ('en', 'b', y[0], x[1])]
                    elif kind == 'T': pairs = [('fr', 'b', x, y), ('en', 'b', y, x)]
                    else:
                        if x.split('|')[0] != y.split('|')[0]: continue
                        pairs = [('fr', 'a', x.split('|', 1)[1], y.split('|', 1)[1]), ('en', 'a', y.split('|', 1)[1], x.split('|', 1)[1])]
                    for L, s, k, v in pairs:
                        if not k or k in ('ENFR', 'EN', 'FR') or k == (v if kind != 'B' else None): continue
                        if k not in M[L][s]: M[L][s][k] = v; added += 1
            for L, a, b2 in (('fr', E, F), ('en', F, E)):
                for tag, key in (('__title__', 'title'), ('__desc__', 'desc')):
                    k = tag + a[key]
                    if a[key] and a[key] != b2[key] and k not in M[L]['b']: M[L]['b'][k] = b2[key]; added += 1
    json.dump(M, open(MAP, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('added', added); [print('WARN', w) for w in warn]
asyncio.run(main())
