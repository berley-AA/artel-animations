/* Luz logo ring, rebuilt from Berley's AlignCanvas "Ring" take (Luz CX ring, white).
   Geometry, spin and card sizes are fitted to the take frame by frame; looks follow its settings:
   20 round cards, roll 10 deg, shadow 0.28 / soft 0.16 / offset 0.05, card glass (rim refraction 0.6, dispersion 0.5, width 0.22),
   depth blur 0.25, edge glass on the left and right (width 0.26, refraction 0.7, dispersion 0.7, soften 0.45, highlight 0.32, bulge 0.4).
   Plain WebGL 1, drawn at any size, so it is sharp at 4K and moves on every frame.
   makeRing(images[20]) -> {canvas, draw(clipT, W, H, opt)} ; clipT = seconds into the take (the film's cxCT). */
(function(G){
const VS_Q='attribute vec2 p;uniform vec2 uC;uniform float uR;uniform vec2 uS;varying vec2 v;void main(){v=p;vec2 q=uC+p*uR;gl_Position=vec4(q.x/uS.x*2.0-1.0,1.0-q.y/uS.y*2.0,0.0,1.0);}';
const FS_CARD=`precision highp float;varying vec2 v;uniform sampler2D t;uniform float uPx,uBlur,uRim,uRef,uDis,uDim;
vec3 smp(vec2 q,float b){vec2 uv=q*0.5+0.5;vec3 c=texture2D(t,uv,b).rgb*0.25;
  float rr=uBlur;if(rr>0.0005){c*=0.0;float tot=0.0;for(int i=0;i<12;i++){float a=float(i)*2.39996;float s=sqrt((float(i)+0.5)/12.0);vec2 o=vec2(cos(a),sin(a))*s*rr;float w=1.0-0.5*s;c+=texture2D(t,uv+o,b).rgb*w;tot+=w;}c/=tot;}
  else c=texture2D(t,uv,b).rgb;return c;}
void main(){float r=length(v);float aa=1.5/uPx;float al=1.0-smoothstep(1.0-aa-uBlur*1.2,1.0+uBlur*1.2,r);if(al<=0.0)discard;
  float b=log2(max(1.0,1024.0/(2.0*uPx)))*0.0;
  vec2 dir=r>0.0?v/r:vec2(0.0);float w0=1.0-uRim;float d=clamp((r-w0)/uRim,0.0,1.0);
  float pull=uRef*uRim*0.55*d*d;  /* the rim bends the face inward, like the edge of a thick glass disc */
  float k=uDis*0.045*d*d;vec2 q=v*(1.0-pull/max(r,1e-4));   /* no branch here: a texture read inside a branch picks a wrong mip level and leaves a dotted ring */
  vec3 col=vec3(smp(q*(1.0+k),b).r,smp(q,b).g,smp(q*(1.0-k),b).b);
  col*=1.0-0.055*smoothstep(0.90,1.0,r)-uDim;   /* a faint grey edge, as in the take */
  col+=0.06*d*d*smoothstep(0.0,1.0,dot(dir,vec2(-0.6,-0.8)));   /* the rim catches the light, top left */
  gl_FragColor=vec4(col,al);}`;
const FS_SH='precision highp float;varying vec2 v;uniform float uA,uSoft;void main(){float r=length(v);float a=uA*exp(-pow(max(0.0,r-(1.0-uSoft))/max(0.001,uSoft),2.0)*2.2);if(r<1.0-uSoft)a=uA;gl_FragColor=vec4(0.0,0.0,0.0,a*(1.0-smoothstep(0.98,1.0,r)));}';
const VS_F='attribute vec2 p;varying vec2 v;void main(){v=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
const FS_POST=`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 uS;uniform float uW,uRef,uDis,uSoft,uHi,uBulge;uniform vec3 uBg;
vec3 at(vec2 q){return texture2D(t,clamp(q,vec2(0.0),vec2(1.0))).rgb;}
void main(){float x=v.x;float e=0.0;float side=0.0;
  if(x<uW){e=1.0-x/uW;side=-1.0;}else if(x>1.0-uW){e=1.0-(1.0-x)/uW;side=1.0;}
  float c=pow(max(0.0,(e-0.12)/0.88),1.25);
  if(c<=0.0){gl_FragColor=vec4(at(v),1.0);return;}
  /* the edge glass works like a lens bending outward: each point gathers the picture from further in, and the further out it sits
     the longer, taller and softer that gathering gets, so a logo turns into a comet whose tail flares as it leaves the frame */
  float L=uW*(0.2+0.6*uRef)*c;            /* tail length */
  float H=(0.03+0.17*uSoft)*c;              /* how far the tail flares up and down */
  float bl=uBulge*0.9*c;                    /* the glass magnifies away from the frame's middle line, so tails fan out */
  float dis=uDis*0.32;                       /* red reaches further than blue */
  vec3 acc=vec3(0.0);float tot=0.0;
  for(int i=0;i<40;i++){float f=(float(i)+0.5)/40.0;float g=fract(sin(float(i)*78.233)*43758.5453)-0.5;
    float w=pow(1.0-f,1.6)+0.04;
    float yy=0.5+(v.y-0.5)/(1.0+bl*f)+g*H*(0.25+f);
    vec2 qr=vec2(v.x-side*f*L*(1.0+dis),yy),qg=vec2(v.x-side*f*L,yy),qb=vec2(v.x-side*f*L*(1.0-dis),yy);
    acc+=vec3(at(qr).r,at(qg).g,at(qb).b)*w;tot+=w;}
  vec3 col=acc/tot;
  col=mix(col,vec3(1.0),uHi*0.75*c);
  col=mix(col,uBg,0.22*c);
  gl_FragColor=vec4(col,1.0);}`;
function sh(gl,ty,s){const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;}
function prog(gl,vs,fs){const p=gl.createProgram();gl.attachShader(p,sh(gl,gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl,gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name);}return {p,u};}
/* take geometry, fitted on the 16:9 export (1920x1080, fov 30): ring radius R at distance D, tilted a, rolled 10.1 deg; card size ~ perspective^1.9 */
const SHAPE={D:41.616,R:13.0078,a:0.45166,roll:10.1255,ks:0.0719,kp:1.9};
/* each export ratio frames the same ring: s = ring scale (per 1080 px of height for 16:9, of width for the others), centre as a share of the frame */
const GEO={'169':{s:1.0,ref:'H',cx:0.4995,cy:0.4996},'11':{s:0.8201,ref:'W',cx:0.4991,cy:0.4904},'45':{s:0.9692,ref:'W',cx:0.4987,cy:0.4882},'916':{s:1.0215,ref:'W',cx:0.5009,cy:0.4833}};
/* the take's turn: radians per clip second, from the take's own frames (30 fps); between them a smooth spline */
let PH=null,ANG=null;
function phaseAt(t){const P=PH;const x=Math.max(0,Math.min(P.length-1.001,t*30)),i=Math.floor(x),f=x-i;
  const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[Math.min(P.length-1,i+1)],p3=P[Math.min(P.length-1,i+2)];
  return p1+0.5*f*(p2-p0+f*(2*p0-5*p1+4*p2-p3+f*(3*(p1-p2)+p3-p0)));}
G.makeRing=function(images,opt){opt=opt||{};PH=opt.phase;
  const cv=document.createElement('canvas');const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});
  const af=gl.getExtension('EXT_texture_filter_anisotropic');gl.getExtension('EXT_shader_texture_lod');
  const PC=prog(gl,VS_Q,FS_CARD),PS=prog(gl,VS_Q,FS_SH),PP=prog(gl,VS_F,FS_POST);
  const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const tex=images.map(im=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));return t;});
  let fb=null,ft=null,fw=0,fh=0;
  function target(W,H){if(fw===W&&fh===H)return;fw=W;fh=H;cv.width=W;cv.height=H;if(ft)gl.deleteTexture(ft);if(fb)gl.deleteFramebuffer(fb);
    ft=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,ft);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ft,0);}
  const S={shA:0.28,shSoft:0.16,shOff:0.05,rim:0.22,ref:0.6,dis:0.5,depth:0.25,focus:0,gW:0.26,gRef:0.7,gDis:0.7,gSoft:0.45,gHi:0.32,gBulge:0.4,bg:[0.96,0.96,0.97],logoOffset:1};
  Object.assign(S,opt.style||{});
  function cards(t,W,H,key){const g=SHAPE,G0=GEO[key||'169']||GEO['169'],n=20,step=2*Math.PI/n,f=(1080/2)/Math.tan(15*Math.PI/180),k=(G0.ref==='H'?H:W)/1080*G0.s,ph=(ANG!=null?ANG:phaseAt(t)),cr=Math.cos(g.roll*Math.PI/180),sr=Math.sin(g.roll*Math.PI/180),out=[];
    let zmin=1e9,zmax=-1e9;
    for(let i=0;i<n;i++){const th=ph+i*step,x=g.R*Math.sin(th),z0=g.R*Math.cos(th),y=-z0*Math.sin(g.a),z=z0*Math.cos(g.a),zc=g.D-z;
      const u=f*x/zc,v=-f*y/zc,U=cr*u-sr*v,V=sr*u+cr*v,d=g.ks*Math.pow(f/zc,g.kp)*1.03;
      out.push({i,logo:(i+S.logoOffset)%n,x:W*G0.cx+U*k,y:H*G0.cy+V*k,r:d*k/2,zc});zmin=Math.min(zmin,zc);zmax=Math.max(zmax,zc);}
    out.forEach(c=>c.dn=(c.zc-zmin)/(zmax-zmin));   // 0 = nearest, 1 = farthest
    return out.sort((a,b)=>b.zc-a.zc);}
  function draw(t,W,H,o){o=o||{};ANG=(o.angle!=null?o.angle:null);target(W,H);const C=cards(t,W,H,o.key);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,W,H);gl.clearColor(S.bg[0],S.bg[1],S.bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    for(const c of C){
      /* drop shadow under the card */
      gl.useProgram(PS.p);gl.uniform2f(PS.u.uS,W,H);gl.uniform2f(PS.u.uC,c.x,c.y+c.r*2*S.shOff);gl.uniform1f(PS.u.uR,c.r*(1+S.shSoft));
      gl.uniform1f(PS.u.uA,S.shA*0.55);gl.uniform1f(PS.u.uSoft,Math.min(0.95,S.shSoft*2.2));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      /* the card: depth blur grows away from the focus (focus 0 = the nearest card) */
      const blur=S.depth*0.05*Math.pow(Math.abs(c.dn-S.focus),1.3);
      gl.useProgram(PC.p);gl.uniform2f(PC.u.uS,W,H);gl.uniform2f(PC.u.uC,c.x,c.y);gl.uniform1f(PC.u.uR,c.r*1.02);
      gl.uniform1f(PC.u.uPx,c.r);gl.uniform1f(PC.u.uBlur,blur);gl.uniform1f(PC.u.uRim,S.rim);gl.uniform1f(PC.u.uRef,S.ref);gl.uniform1f(PC.u.uDis,S.dis);gl.uniform1f(PC.u.uDim,0.0);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[c.logo]);gl.uniform1i(PC.u.t,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(PP.p);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ft);gl.uniform1i(PP.u.t,0);gl.uniform2f(PP.u.uS,W,H);
    gl.uniform1f(PP.u.uW,S.gW);gl.uniform1f(PP.u.uRef,S.gRef);gl.uniform1f(PP.u.uDis,S.gDis);gl.uniform1f(PP.u.uSoft,S.gSoft);gl.uniform1f(PP.u.uHi,S.gHi);gl.uniform1f(PP.u.uBulge,S.gBulge);gl.uniform3f(PP.u.uBg,S.bg[0],S.bg[1],S.bg[2]);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return cv;}
  return {canvas:cv,draw,style:S,GEO};};
})(typeof window!=='undefined'?window:globalThis);/* Nov 28 2026 (Berley): the film's logo ring on the Luz page. Same renderer and logo cards as the release film (v172).
   The ring turns with the scroll: down = clockwise, up = counter-clockwise. It fills the content width (max 1240 px), never the screen.
   Draws only while on screen. Reduced motion: one still frame. No WebGL: the logos show as a plain row. */
(function () {
  var BASE = (function () { try { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/js\/[^\/]*$/, '') : ''; } catch (e) { return ''; } })();
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function init() {
    var sec = document.getElementById('luzRing'); if (!sec) return;
    var box = sec.querySelector('.lr-stage'), fb = sec.querySelector('.lr-fallback');
    var ims = [], ring = null, cur = 0, target = 0, raf = 0, vis = false, lastKey = '', lastW = 0, lastH = 0;
    var A0 = -0.35, SPAN = Math.PI * 1.1;
    /* ring order: Shopify sits at the front when the section is centred, Zendesk, Gmail, WhatsApp, Messenger and Slack beside it (Berley, Nov 28) */
    var ORDER = [15, 10, 1, 16, 13, 7, 9, 2, 0, 3, 4, 14, 5, 12, 8, 11, 6, 17, 19, 18];              // about 200 degrees while the section crosses the screen
    function fallback(e) { sec.classList.add('lr-off'); try { console.warn('[luz-ring] fallback', e); } catch (_) {} }
    function load(i) { return new Promise(function (ok, no) { var im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = function () { ok(im); }; im.onerror = no; im.src = BASE + 'assets/ring/' + (i < 10 ? '0' : '') + i + '.webp'; }); }
    Promise.all(ORDER.map(function (f) { return load(f); })).then(function (list) {
      /* WebGL 1 only mipmaps power-of-two textures, so each 768 px card is redrawn at 1024 px (same as the film) */
      var pot = list.map(function (im) { var c = document.createElement('canvas'); c.width = c.height = 1024; var g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 1024, 1024); return c; });
      try { ring = window.makeRing(pot, { phase: [0, 0, 0, 0], style: { gW: 0.17, gDis: 0.22, gSoft: 0.15, gRef: 0.33, gHi: 0.15, gBulge: 0.2, depth: 0.065 } }); } catch (e) { ring = null; try { console.warn('[luz-ring] init', e); } catch (_) {} }
      if (!ring) return fallback();
      ring.canvas.className = 'lr-cv'; ring.canvas.setAttribute('aria-hidden', 'true'); box.insertBefore(ring.canvas, box.firstChild);
      sec.classList.add('lr-on'); measure(); cur = target; paint(true);
    }).catch(fallback);
    function progress() { var r = sec.getBoundingClientRect(), vh = innerHeight || 800; return Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))); }
    function measure() { target = reduce ? A0 - SPAN * 0.5 : A0 - SPAN * progress(); }
    function paint(force) {
      if (!ring) return; var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(w * dpr), H = Math.round(h * dpr), key = w < 700 ? '45' : '169';
      if (!force && Math.abs(target - cur) < 0.0005 && W === lastW && H === lastH && key === lastKey) return;
      lastW = W; lastH = H; lastKey = key;
      try { ring.draw(0, W, H, { key: key, angle: cur }); } catch (e) { fallback(e); ring = null; }
    }
    function tick() { raf = 0; if (!vis) return; cur += (target - cur) * 0.14; if (Math.abs(target - cur) < 0.0005) cur = target; paint(); if (cur !== target) raf = requestAnimationFrame(tick); }
    function kick() { if (raf || !vis) return; raf = requestAnimationFrame(tick); }
    function onScroll() { if (reduce || !vis) return; measure(); kick(); }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measure(); cur = target; paint(true); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) { measure(); kick(); } }, { rootMargin: '200px 0px' }).observe(sec); else vis = true;
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();
