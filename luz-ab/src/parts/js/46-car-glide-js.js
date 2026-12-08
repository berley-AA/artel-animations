
(function(){
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduce) return;
  var tries = 0;
  (function wait(){ var tr = document.getElementById('hlTrack'), bar = document.querySelector('#highlights .car-bar');
    if (tr && bar && tr.children.length > 1 && bar.querySelectorAll('.dot').length > 1) return init(tr, bar);
    if (++tries < 200) setTimeout(wait, 100); })();
  function init(tr, bar){
    /* 2. glide: the page's own "smooth" jump to a card becomes a slower, eased glide */
    var nat = tr.scrollTo.bind(tr), g = 0;
    var ease = function(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    function stop(){ if (g) { cancelAnimationFrame(g); g = 0; tr.style.scrollSnapType = 'x mandatory'; } }
    tr.scrollTo = function(o){ if (!o || o.behavior !== 'smooth' || typeof o.left !== 'number') return nat.apply(null, arguments);
      stop(); var x0 = tr.scrollLeft, x1 = Math.max(0, Math.min(o.left, tr.scrollWidth - tr.clientWidth)), t0 = performance.now(), D = 820;
      if (Math.abs(x1 - x0) < 2) return; tr.style.scrollSnapType = 'none';
      (function step(now){ var k = Math.min(1, (now - t0) / D); tr.scrollLeft = x0 + (x1 - x0) * ease(k); if (k < 1) g = requestAnimationFrame(step); else { g = 0; tr.style.scrollSnapType = 'x mandatory'; } })(t0); };
    tr.addEventListener('pointerdown', stop, { passive: true }); tr.addEventListener('wheel', function(e){ if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
    /* 3. Dec 8: one motion. The page redraws the dots on every change (new buttons), so a CSS width transition never runs and the pills used to snap.
       Here the change is animated on the new buttons before they paint: the finished pill shrinks to a dot while it fades from ink to grey (.was),
       the next dot grows into the pill at the same time, same 0.5 s curve. */
    var dots = function(){ return [].slice.call(bar.querySelectorAll('.dot')); };
    var cur = function(){ return dots().findIndex(function(d){ return d.getAttribute('aria-current') === 'true'; }); };
    var last = cur(), E = { duration: 500, easing: 'cubic-bezier(.4,0,.2,1)' };
    new MutationObserver(function(){ var n = cur(); if (n < 0 || n === last) return; var ds = dots(), o = ds[last], g = ds[n]; last = n;
      if (g && g.animate) g.animate([{ width: '8px' }, { width: '28px' }], E);
      if (!o) return; if (o.animate) o.animate([{ width: '28px' }, { width: '8px' }], E);
      o.classList.add('was'); void o.offsetWidth; requestAnimationFrame(function(){ o.classList.remove('was'); }); })
      .observe(bar, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  }
})();
