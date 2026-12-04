/* Artel home results, v1.1.0: row 04 (the old AIQ row) becomes two law-firm demo rows, 04 Ops Map and 05 Agent Core V3. No firm is named. Also bumps the "04 builds" counter to 05. */
(()=>{const D=document,FR=/^\/fr-ca/.test(location.pathname)||/^fr/i.test(D.documentElement.lang||''),T=FR?[["2026", "CABINET D’AVOCATS", "OPS MAP DÉMO", "Trouve où les nouveaux clients vous échappent, du premier appel au mandat signé.", "Ops Map, audit de l’accueil", "On cartographie chaque étape de l’accueil, avec son responsable et son outil : l’appel, la boîte courriel, la vérification de conflits, la consultation, la lettre de mandat, la provision, le suivi. Une étape sans responsable ou sans outil, c’est une faille. Ensuite on les relie, pour que chaque nouveau client ait une réponse le jour même."], ["2026", "CABINET D’AVOCATS", "AGENT CORE DÉMO", "Répond aux nouveaux clients quand le bureau est fermé, en français et en anglais.", "Agent Core V3, Calendly, Stripe, SharePoint", "Un nouveau client écrit à 21 h sur WhatsApp, Messenger ou par courriel. L’agent répond avec l’information du cabinet, réserve la consultation, encaisse les frais et ouvre le dossier. Lundi à 8 h, l’avocat reçoit un seul résumé."]]:[["2026", "LAW FIRM", "OPS MAP DEMO", "Finds where new clients slip away, from first call to signed mandate.", "Ops Map, intake audit", "We map every intake step with its owner and tool: the call, the inbox, the conflict check, the consult, the engagement letter, the retainer, the follow-up. A step with no owner or no tool is a gap. Then we connect them, so every new client gets a reply the same day."], ["2026", "LAW FIRM", "AGENT CORE DEMO", "Answers new clients when the office is closed, in French and English.", "Agent Core V3, Calendly, Stripe, SharePoint", "A new client writes at 9 pm on WhatsApp, Messenger or email. It answers from the firm’s own information, books the consult, takes the fee and opens the file. Monday at 8, the lawyer gets one summary."]];
const go=()=>{const s=D.getElementById('aa-results');if(!s)return;const r4=[...s.querySelectorAll('.lw-row')].find(r=>/ai-readiness/.test(r.getAttribute('data-href')||'')||/YOUR BUSINESS|VOTRE ENTREPRISE/i.test((r.querySelector('.lw-sys')||{}).textContent||''));if(!r4||r4.dataset.law)return;
const r5=r4.cloneNode(true);r4.after(r5);[r4,r5].forEach((r,i)=>{const t=T[i],q=c=>r.querySelector(c),w=(c,v)=>{const e=q(c);if(e)e.textContent=v};r.dataset.law=i?'c1':'o1';r.removeAttribute('data-href');r.querySelectorAll('.rs-or').forEach(e=>e.classList.remove('rs-or'));
w('.lw-dot','\u25cb 0'+(4+i));w('.lw-year',t[0]);w('.lw-sys',t[1]);w('.lw-eng',t[2]);w('.lw-short',t[3]);w('.lw-tech',t[4]);w('.lw-more-in',t[5])})};
const n5=()=>{const s=D.getElementById('aa-results');if(!s)return;const w=D.createTreeWalker(s,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(/^\s*0?4\s+(builds|projets|r\u00e9alisations|mandats)\s*$/i.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/0?4/,'05')};
D.readyState!='loading'?(go(),n5()):D.addEventListener('DOMContentLoaded',()=>{go();n5()})})();

/* Dec 3 (Berley): the slide-out menu follows the main navbar. When the navbar says "Case studies" (staging after the
   Dec 3 edit, live once published), the menu says it too, and Process leaves the menu when it leaves the navbar. */
(function(){var D=document;function sync(){var links=[].slice.call(D.querySelectorAll('.nav-link'));if(!links.length)return;
var txt=links.map(function(a){return (a.textContent||'').replace(/(.)\1/g,'$1')}).join('|');var cs=/Case\s+studies|\u00c9tudes\s+de\s+cas/i.test(txt),pr=/Process/i.test(txt);
[].forEach.call(D.querySelectorAll('.an-item'),function(a){var h=a.getAttribute('href')||'',l=a.querySelector('.an-lbl');
if(cs&&/#aa-results$/.test(h)&&l){var fr=/^\/fr-ca/.test(location.pathname);l.textContent=fr?'Études de cas':'Case studies';a.setAttribute('data-en','Case studies');a.setAttribute('data-fr','Études de cas')}
if(!pr&&/#process$/.test(h)){var li=a.closest('li')||a;li.parentNode&&li.parentNode.removeChild(li)}});
[].forEach.call(D.querySelectorAll('.an-list'),function(ul){[].forEach.call(ul.querySelectorAll('.an-num'),function(n,i){n.textContent='0'+(i+1)})})}
function run(){sync();setTimeout(sync,800);setTimeout(sync,2500)}D.readyState!='loading'?run():D.addEventListener('DOMContentLoaded',run)})();

/* Dec 3: French for the homepage short case studies (links and "Summarize with" row). Only acts where they exist. */
(function(){var D=document;function fr(){if(!/^\/fr-ca(\/|$)/.test(location.pathname))return;
[].forEach.call(D.querySelectorAll('.hp-cs-read'),function(a){a.textContent='Lire leur histoire';var h=a.getAttribute('href')||'';if(/^\/(?!fr-ca)/.test(h))a.setAttribute('href','/fr-ca'+h)});
[].forEach.call(D.querySelectorAll('.hp-cs-ai-l'),function(s){s.textContent='Résumer avec'})}
D.readyState!='loading'?fr():D.addEventListener('DOMContentLoaded',fr)})();

/* Dec 3: homepage Process section now holds two short case studies (staging first). Show the link + summarize row
   (an older rule hides extra divs there) and fix the strip labels, only once the section holds the case studies. */
(function(){var D=document;function cs(){var s=D.getElementById('process');if(!s||!/Montreal Weights/.test(s.textContent))return;var fr=/^\/fr-ca(\/|$)/.test(location.pathname);
if(!D.getElementById('hpCsCss')){var st=D.createElement('style');st.id='hpCsCss';st.textContent='html body #process .div-block-explanation > div.hp-cs-more{display:flex!important}';D.head.appendChild(st)}
[].forEach.call(s.querySelectorAll('.u-strip span'),function(sp){var t=sp.textContent.trim();if(/^—\s*(Process|Processus)$/i.test(t))sp.textContent=fr?'— Études de cas':'— Case studies';else if(/^0?4\s+(steps|étapes)$/i.test(t))sp.textContent=fr?'02 histoires':'02 stories'})}
function run(){cs();setTimeout(cs,800);setTimeout(cs,2500);setTimeout(cs,5000)}D.readyState!='loading'?run():D.addEventListener('DOMContentLoaded',run)})();

/* Dec 3 (Berley, staging first): hero photo starts under the first nav item (Luz) and ends under Login.
   The site footer code measures "The Lab"; this re-measures from Luz. Staging only until Berley pushes it. */
(function(){if(!/webflow\.io$/.test(location.hostname))return;function ol(e){var x=0;while(e){x+=e.offsetLeft;e=e.offsetParent}return x}
function fix(){if(innerWidth<992)return;var nb=document.querySelector('.navbar');if(!nb)return;var L=[].filter.call(nb.querySelectorAll('a.nav-link'),function(a){return a.offsetWidth>0});if(!L.length)return;
var first=L[0];[].forEach.call(document.querySelectorAll('section.nx-d'),function(s){s.style.setProperty('--lab',Math.round(first.getBoundingClientRect().left-ol(s))+'px')})}
function run(){[0,700,1600,3600,6200].forEach(function(t){setTimeout(fix,t)})}document.readyState!='loading'?run():document.addEventListener('DOMContentLoaded',run);
addEventListener('resize',function(){setTimeout(fix,200);setTimeout(fix,900)},{passive:true})})();
