
/* FREE PILOT CTA (A): hero "Get my AIQ" becomes the qualify button (label set by home-pass.js). Dec 6 (Berley): it goes straight to the Luz chat, where the qualifying questions are, like the Free pilot section's own button. AIQ section hidden for now. */
(function(){var FR=/^\/fr-ca(\/|$)/.test(location.pathname),T=FR?'Obtenez mon projet pilote gratuit':'Get my free pilot';
function sw(){[].forEach.call(document.querySelectorAll('#hero a[href*="ai-readiness"], #hero a.aa-fp'),function(a){a.classList.add('aa-fp');a.setAttribute('href','#cta-chatbot');if(a.textContent!==T)a.textContent=T})}
sw();[300,800,1500,3000,6000].forEach(function(t){setTimeout(sw,t)});})();
