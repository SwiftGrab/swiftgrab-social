// The presenter: a friendly man who explains the app (drawn, semi-realistic, talks in sync
// with the voice). Usage in a video page:
//   <script src="voice/<name>.lips.js"></script> <script src="presenter.js"></script>
//   const P = presenter(document.body, {x: 40, y: 1080, h: 820});   // in frame(t): P.frame(t)
//   P.point(t0, t1) makes him look up/right toward the screen for that time.
function presenter(parent, o = {}) {
  const w = (o.h || 800) * 0.8;
  const box = document.createElement('div');
  box.className = 'presenter';
  Object.assign(box.style, { position: 'absolute', left: (o.x ?? 40) + 'px', top: (o.y ?? 1080) + 'px',
    width: w + 'px', height: (o.h || 800) + 'px', zIndex: 30, pointerEvents: 'none', opacity: 0 });
  box.innerHTML = `
<svg viewBox="0 0 400 500" width="100%" height="100%" style="overflow:visible">
 <defs>
  <radialGradient id="pSkin" cx="45%" cy="38%" r="65%"><stop offset="0" stop-color="#f3cdb0"/><stop offset=".65" stop-color="#e2ad8c"/><stop offset="1" stop-color="#c98d6c"/></radialGradient>
  <linearGradient id="pNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b97d5d"/><stop offset=".5" stop-color="#d9a382"/></linearGradient>
  <linearGradient id="pHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b2a20"/><stop offset=".6" stop-color="#241812"/><stop offset="1" stop-color="#1a110c"/></linearGradient>
  <linearGradient id="pShirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4a8c"/><stop offset="1" stop-color="#16285a"/></linearGradient>
  <linearGradient id="pShirtL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
  <radialGradient id="pIris" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#6b4a2f"/><stop offset=".7" stop-color="#3d2716"/><stop offset="1" stop-color="#20140b"/></radialGradient>
  <radialGradient id="pShade" cx="50%" cy="50%" r="50%"><stop offset=".6" stop-color="#8a5038" stop-opacity="0"/><stop offset="1" stop-color="#8a5038" stop-opacity=".35"/></radialGradient>
  <clipPath id="pEyeClip"><path d="M-22 0 Q 0 -15 22 0 Q 0 13 -22 0 Z"/></clipPath>
  <filter id="pSoft"><feGaussianBlur stdDeviation="1.2"/></filter>
  <filter id="pDrop" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity=".45"/></filter>
 </defs>
 <g filter="url(#pDrop)">
  <g class="pBodyWrap" transform="translate(0 -26)"><g class="pBody">
   <!-- shoulders / shirt -->
   <path d="M30 500 C 34 420 70 392 140 376 L 168 368 Q 200 392 232 368 L 260 376 C 330 392 366 420 370 500 Z" fill="url(#pShirt)"/>
   <path d="M30 500 C 34 420 70 392 140 376 L 168 368 Q 200 392 232 368 L 260 376 C 330 392 366 420 370 500 Z" fill="url(#pShirtL)"/>
   <!-- collar -->
   <path d="M160 366 L 200 404 L 182 420 L 150 378 Z" fill="#33589f"/><path d="M240 366 L 200 404 L 218 420 L 250 378 Z" fill="#2c4f93"/>
   <path d="M200 404 L 200 500" stroke="#11204a" stroke-width="2" opacity=".6"/>
   <circle cx="200" cy="432" r="3.2" fill="#dfe6f5"/><circle cx="200" cy="466" r="3.2" fill="#dfe6f5"/>
   <!-- small logo on the chest -->
   <g transform="translate(272 420)"><rect x="-13" y="-13" width="26" height="26" rx="6" fill="#2f7bff"/><path d="M0 -7 V 4 M -5 -1 L 0 4 L 5 -1 M -6 8 H 6" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
  </g></g>
  <!-- neck -->
  <path d="M170 296 L 168 348 Q 200 370 232 348 L 230 296 Z" fill="url(#pNeck)"/>
  <path d="M170 318 Q 200 344 230 318 L 230 296 L 170 296 Z" fill="#a8694b" opacity=".45"/>
  <g class="pHead">
   <!-- ears -->
   <path d="M108 196 C 92 186 86 214 94 232 C 100 248 112 252 118 248 Z" fill="#d9a07f"/>
   <path d="M292 196 C 308 186 314 214 306 232 C 300 248 288 252 282 248 Z" fill="#d39a79"/>
   <path d="M102 206 C 98 216 100 230 108 238" stroke="#b07454" stroke-width="2.5" fill="none" opacity=".6"/>
   <!-- face -->
   <path d="M112 150 C 112 90 152 62 200 62 C 248 62 288 90 288 150 L 288 214 C 288 268 254 312 200 318 C 146 312 112 268 112 214 Z" fill="url(#pSkin)"/>
   <path d="M112 150 C 112 90 152 62 200 62 C 248 62 288 90 288 150 L 288 214 C 288 268 254 312 200 318 C 146 312 112 268 112 214 Z" fill="url(#pShade)"/>
   <!-- stubble -->
   <path d="M126 236 C 138 286 168 312 200 316 C 232 312 262 286 274 236 C 262 262 240 280 200 282 C 160 280 138 262 126 236 Z" fill="#4a3226" opacity=".16" filter="url(#pSoft)"/>
   <!-- hair -->
   <path d="M106 168 C 96 96 140 44 204 44 C 262 44 306 84 296 168 C 292 146 286 128 274 118 C 252 104 214 112 186 104 C 160 98 142 106 130 120 C 118 134 112 150 106 168 Z" fill="url(#pHair)"/>
   <path d="M150 80 C 176 62 226 60 258 78" stroke="#5a4031" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>
   <path d="M128 112 C 150 92 180 90 200 98" stroke="#4d372a" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
   <!-- brows -->
   <g class="pBrows">
    <path d="M136 156 Q 158 142 184 152" stroke="#2c1d15" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M216 152 Q 242 142 264 156" stroke="#2c1d15" stroke-width="7" fill="none" stroke-linecap="round"/>
   </g>
   <!-- eyes -->
   <g class="pEyes">
    <g transform="translate(161 182)">
     <path d="M-22 0 Q 0 -15 22 0 Q 0 13 -22 0 Z" fill="#fbf7f2"/>
     <g clip-path="url(#pEyeClip)"><g class="pIrisL"><circle r="9.5" fill="url(#pIris)"/><circle r="4.4" fill="#0d0805"/><circle cx="3" cy="-3.5" r="2.4" fill="#fff" opacity=".9"/></g></g>
     <path d="M-22 0 Q 0 -15 22 0" stroke="#3a2418" stroke-width="2.6" fill="none"/>
     <rect class="pLidL" x="-24" y="-16" width="48" height="0" fill="#d9a281" clip-path="url(#pEyeClip)"/>
    </g>
    <g transform="translate(239 182)">
     <path d="M-22 0 Q 0 -15 22 0 Q 0 13 -22 0 Z" fill="#fbf7f2"/>
     <g clip-path="url(#pEyeClip)"><g class="pIrisR"><circle r="9.5" fill="url(#pIris)"/><circle r="4.4" fill="#0d0805"/><circle cx="3" cy="-3.5" r="2.4" fill="#fff" opacity=".9"/></g></g>
     <path d="M-22 0 Q 0 -15 22 0" stroke="#3a2418" stroke-width="2.6" fill="none"/>
     <rect class="pLidR" x="-24" y="-16" width="48" height="0" fill="#d7a080" clip-path="url(#pEyeClip)"/>
    </g>
   </g>
   <path d="M142 196 Q 161 204 180 196" stroke="#c48a6a" stroke-width="1.6" fill="none" opacity=".28"/>
   <path d="M220 196 Q 239 204 258 196" stroke="#c48a6a" stroke-width="1.6" fill="none" opacity=".28"/>
   <!-- nose -->
   <path d="M196 188 C 194 210 186 226 184 236 C 190 244 210 244 216 236" stroke="#b0715a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>
   <ellipse cx="200" cy="238" rx="17" ry="5" fill="#b8775a" opacity=".25" filter="url(#pSoft)"/>
   <!-- mouth -->
   <g class="pMouth" transform="translate(200 266)">
    <path class="pInside" d="M-24 0 Q 0 4 24 0 Q 0 4 -24 0 Z" fill="#4a1d1a"/>
    <path class="pTeeth" d="M-17 2 Q 0 5 17 2 L 15 7 Q 0 9 -15 7 Z" fill="#f4efe8" opacity="0"/>
    <path class="pUpper" d="M-26 0 Q -12 -8 0 -4 Q 12 -8 26 0 Q 0 2 -26 0 Z" fill="#a85a4c"/>
    <path class="pLower" d="M-24 1 Q 0 3 24 1 Q 0 12 -24 1 Z" fill="#b8665a"/>
   </g>
  </g>
 </g>
</svg>`;
  parent.appendChild(box);
  const q = s => box.querySelector(s);
  const head = q('.pHead'), body = q('.pBody'), brows = q('.pBrows');
  const lidL = q('.pLidL'), lidR = q('.pLidR'), irisL = q('.pIrisL'), irisR = q('.pIrisR');
  const inside = q('.pInside'), teeth = q('.pTeeth'), lower = q('.pLower');
  const blinks = [1.2, 4.6, 7.9, 11.3, 14.2, 17.8, 21.1, 24.6, 27.4];
  const points = [];
  const lips = t => { const L = window.LIPS || []; const i = Math.floor(t * 30); return L[i] || 0; };
  const api = {
    el: box,
    point(a, b) { points.push([a, b]); return api; },
    frame(t, visible = true) {
      box.style.opacity = visible ? 1 : 0;
      const m = lips(t), m2 = lips(t - 0.1);
      // head: slow sway + small nods while talking
      const nod = Math.sin(t * 7.3) * 2.2 * Math.min(1, (m + m2) * 1.5);
      const rot = Math.sin(t * 0.9) * 2.4 + Math.sin(t * 2.3) * 0.8;
      head.setAttribute('transform', `translate(0 ${nod.toFixed(2)}) rotate(${rot.toFixed(2)} 200 300)`);
      body.setAttribute('transform', `translate(0 ${(Math.sin(t * 1.6) * 1.6).toFixed(2)})`);
      // eyes: blink + look at the viewer, glance to the screen while pointing
      const bl = blinks.reduce((acc, b) => { const d = t - b; return d >= 0 && d < 0.16 ? Math.max(acc, 1 - Math.abs(d - 0.08) / 0.08) : acc; }, 0);
      const pt = points.reduce((acc, [a, b]) => Math.max(acc, Math.min(ease(seg(t, a, a + 0.35)), 1 - ease(seg(t, b - 0.35, b)))), 0);
      for (const lid of [lidL, lidR]) lid.setAttribute('height', (bl * 30).toFixed(1));
      const gx = 5 * pt + Math.sin(t * 0.7) * 1.2, gy = -3 * pt;
      irisL.setAttribute('transform', `translate(${gx.toFixed(2)} ${gy.toFixed(2)})`);
      irisR.setAttribute('transform', `translate(${gx.toFixed(2)} ${gy.toFixed(2)})`);
      brows.setAttribute('transform', `translate(0 ${(-m * 5 - pt * 3).toFixed(2)})`);
      // mouth: opens with the voice
      const open = m * 30, wide = 1 - m * 0.18 + Math.sin(t * 19) * 0.04 * m;
      inside.setAttribute('d', `M-${24 * wide} 0 Q 0 ${4 + open * 1.25} ${24 * wide} 0 Q 0 -2 -${24 * wide} 0 Z`);
      lower.setAttribute('transform', `translate(0 ${(open * 0.85).toFixed(2)})`);
      teeth.setAttribute('opacity', m > 0.25 ? Math.min(1, (m - 0.25) * 3).toFixed(2) : 0);
    },
  };
  return api;
}
