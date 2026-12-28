(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,742732,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"HeadManagerContext",{enumerable:!0,get:function(){return o}});let o=e.r(555682)._(e.r(271645)).default.createContext({})},922737,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"setAttributesFromProps",{enumerable:!0,get:function(){return l}});let o={acceptCharset:"accept-charset",className:"class",htmlFor:"for",httpEquiv:"http-equiv",noModule:"noModule"},n=["onLoad","onReady","dangerouslySetInnerHTML","children","onError","strategy","stylesheets"];function i(e){return["async","defer","noModule"].includes(e)}function l(e,t){for(let[r,l]of Object.entries(t)){if(!t.hasOwnProperty(r)||n.includes(r)||void 0===l)continue;let a=o[r]||r.toLowerCase();"SCRIPT"===e.tagName&&i(a)?e[a]=!!l:e.setAttribute(a,String(l)),(!1===l||"SCRIPT"===e.tagName&&i(a)&&(!l||"false"===l))&&(e.setAttribute(a,""),e.removeAttribute(a))}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},18576,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var o={WarningIcon:function(){return s},errorStyles:function(){return l},errorThemeCss:function(){return a}};for(var n in o)Object.defineProperty(r,n,{enumerable:!0,get:o[n]});e.r(555682);let i=e.r(843476);e.r(271645);let l={container:{fontFamily:'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',height:"100vh",display:"flex",alignItems:"center",justifyContent:"center"},card:{marginTop:"-32px",maxWidth:"325px",padding:"32px 28px",textAlign:"left"},icon:{marginBottom:"24px"},title:{fontSize:"24px",fontWeight:500,letterSpacing:"-0.02em",lineHeight:"32px",margin:"0 0 12px 0",color:"var(--next-error-title)"},message:{fontSize:"14px",fontWeight:400,lineHeight:"21px",margin:"0 0 20px 0",color:"var(--next-error-message)"},form:{margin:0},buttonGroup:{display:"flex",gap:"8px",alignItems:"center"},button:{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"32px",padding:"0 12px",fontSize:"14px",fontWeight:500,lineHeight:"20px",borderRadius:"6px",cursor:"pointer",color:"var(--next-error-btn-text)",background:"var(--next-error-btn-bg)",border:"var(--next-error-btn-border)"},buttonSecondary:{display:"inline-flex",alignItems:"center",justifyContent:"center",height:"32px",padding:"0 12px",fontSize:"14px",fontWeight:500,lineHeight:"20px",borderRadius:"6px",cursor:"pointer",color:"var(--next-error-btn-secondary-text)",background:"var(--next-error-btn-secondary-bg)",border:"var(--next-error-btn-secondary-border)"},digestFooter:{position:"fixed",bottom:"32px",left:"0",right:"0",textAlign:"center",fontFamily:'ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace',fontSize:"12px",lineHeight:"18px",fontWeight:400,margin:"0",color:"var(--next-error-digest)"}},a=`
:root {
  --next-error-bg: #fff;
  --next-error-text: #0D1B1D;
  --next-error-title: #0D1B1D;
  --next-error-message: #0D1B1D;
  --next-error-digest: #666666;
  --next-error-btn-text: #fff;
  --next-error-btn-bg: #0D1B1D;
  --next-error-btn-border: none;
  --next-error-btn-secondary-text: #0D1B1D;
  --next-error-btn-secondary-bg: transparent;
  --next-error-btn-secondary-border: 1px solid rgba(255,255,255,0.08);
}
@media (prefers-color-scheme: dark) {
  :root {
    --next-error-bg: #0a0a0a;
    --next-error-text: #E9F1F1;
    --next-error-title: #E9F1F1;
    --next-error-message: #E9F1F1;
    --next-error-digest: #a0a0a0;
    --next-error-btn-text: #0a0a0a;
    --next-error-btn-bg: #E9F1F1;
    --next-error-btn-border: none;
    --next-error-btn-secondary-text: #E9F1F1;
    --next-error-btn-secondary-bg: transparent;
    --next-error-btn-secondary-border: 1px solid rgba(255,255,255,0.14);
  }
}
body { margin: 0; color: var(--next-error-text); background: var(--next-error-bg); }
`.replace(/\n\s*/g,"");function s(){return(0,i.jsx)("svg",{width:"32",height:"32",viewBox:"-0.2 -1.5 32 32",fill:"none",style:l.icon,children:(0,i.jsx)("path",{d:"M16.9328 0C18.0839 0.000116771 19.1334 0.658832 19.634 1.69531L31.4299 26.1309C32.0708 27.4588 31.1036 28.9999 29.6291 29H2.00215C0.527541 29 -0.439628 27.4588 0.201371 26.1309L11.9973 1.69531C12.4979 0.658823 13.5474 7.75066e-05 14.6984 0H16.9328ZM3.59493 26H28.0363L16.9328 3H14.6984L3.59493 26ZM15.8156 19C16.9202 19.0001 17.8156 19.8955 17.8156 21C17.8156 22.1045 16.9202 22.9999 15.8156 23C14.7111 23 13.8156 22.1046 13.8156 21C13.8156 19.8954 14.7111 19 15.8156 19ZM17.3156 16.5H14.3156V8.5H17.3156V16.5Z",fill:"var(--next-error-title)"})})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},168027,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return l}}),e.r(555682);let o=e.r(843476);e.r(271645);let n=e.r(912354),i=e.r(18576),l=function({error:e}){let t=e?.digest,r=!!t;return(0,n.handleISRError)({error:e}),(0,o.jsxs)("html",{id:"__next_error__",children:[(0,o.jsx)("head",{children:(0,o.jsx)("style",{dangerouslySetInnerHTML:{__html:i.errorThemeCss}})}),(0,o.jsxs)("body",{children:[(0,o.jsx)("div",{style:i.errorStyles.container,children:(0,o.jsxs)("div",{style:i.errorStyles.card,children:[(0,o.jsx)(i.WarningIcon,{}),(0,o.jsx)("h1",{style:i.errorStyles.title,children:"This page couldn’t load"}),(0,o.jsx)("p",{style:i.errorStyles.message,children:r?"A server error occurred. Reload to try again.":"Reload to try again, or go back."}),(0,o.jsxs)("div",{style:i.errorStyles.buttonGroup,children:[(0,o.jsx)("form",{style:i.errorStyles.form,children:(0,o.jsx)("button",{type:"submit",style:i.errorStyles.button,children:"Reload"})}),!r&&(0,o.jsx)("button",{type:"button",style:i.errorStyles.buttonSecondary,onClick:()=>{window.history.length>1?window.history.back():window.location.href="/waselah-preview/"},children:"Back"})]})]})}),t&&(0,o.jsxs)("p",{style:i.errorStyles.digestFooter,children:["ERROR ",t]})]})]})};("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}]);

;
;
;
/*__GLITCH_PORTRAIT_START__*/
;/* glitch-profile.js — animated, interactive glitch portrait for the about card.
 *
 * Replaces the static profile photo with a canvas that renders a chromatic-aberration +
 * slice-displacement + scanline glitch and reacts to the pointer. Given more than one portrait
 * in SRCS it also cuts between them on a timer; with a single portrait (the current setup) the
 * timer is skipped and only the idle/interactive effect runs.
 *
 * WHY A CANVAS OVERLAY RATHER THAN MARKUP:
 * the card is React-rendered, and this page is a static mirror of a Next.js SSR build — editing
 * the markup to add elements desynchronises hydration. So the original <img> is left exactly
 * where React put it (and stays as the no-JS / reduced-motion fallback), a sibling <canvas> is
 * layered over it, and a watchdog re-attaches if a re-render ever drops it.
 *
 * The canvas is inserted immediately AFTER the <img>, so the card's existing absolute overlays
 * (gradient scrim, rating chip, availability chip, name block) keep painting on top of it.
 */
(function () {
  'use strict';

  // This file is APPENDED INTO an existing Next.js chunk rather than loaded via its own
  // <script> tag: an extra <script> element before </body> is a node React did not render, and
  // hydration reports it as a mismatch (error #418, args[]=HTML). Appending to a chunk the page
  // already fetches means the markup is not touched at all. Because the chunk can in principle
  // be evaluated more than once, guard against double-init.
  if (window.__glitchPortrait) return;
  window.__glitchPortrait = 1;

  var SRCS = ['data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'];
  // Tuned deliberately restrained: the effect should read as a subtle signal-flicker, not a
  // broken screen. Raise INTENSITY to make everything more aggressive at once.
  var HOLD = 4200;      // ms each portrait is held
  var CUT = 380;        // ms of glitch while swapping
  var INTENSITY = 0.4;  // global multiplier on aberration, displacement and tearing
  var MARK = 'data-glitch-portrait';

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Split one image into red-only and cyan-only layers so we can offset them apart. */
  function channels(img, w, h) {
    var base = document.createElement('canvas');
    base.width = w; base.height = h;
    base.getContext('2d').drawImage(img, 0, 0, w, h);
    var data = base.getContext('2d').getImageData(0, 0, w, h);

    function layer(keepR, keepGB) {
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      var cx = c.getContext('2d');
      var d = cx.createImageData(w, h);
      var s = data.data, o = d.data;
      for (var i = 0; i < s.length; i += 4) {
        o[i] = keepR ? s[i] : 0;
        o[i + 1] = keepGB ? s[i + 1] : 0;
        o[i + 2] = keepGB ? s[i + 2] : 0;
        o[i + 3] = 255;
      }
      cx.putImageData(d, 0, 0);
      return c;
    }
    // red + cyan recombine to the original under 'lighter' when the offset is zero.
    return { r: layer(true, false), c: layer(false, true), base: base };
  }

  function load(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = rej;
      im.src = src;
    });
  }

  function start(img, frames) {
    var parent = img.parentElement;
    if (!parent) return;

    var cv = document.createElement('canvas');
    cv.setAttribute(MARK, '1');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;' +
      'border-radius:inherit;cursor:crosshair;touch-action:manipulation';
    // after the <img> => below the card's other absolute overlays
    if (img.nextSibling) parent.insertBefore(cv, img.nextSibling);
    else parent.appendChild(cv);
    // The <img> is deliberately NOT hidden. Mutating its style is another edit to a
    // React-controlled node (which React would also undo on re-render); instead the canvas
    // paints an opaque background, so the photo underneath is simply never visible.

    var ctx = cv.getContext('2d');
    var scratch = document.createElement('canvas');
    var sctx = scratch.getContext('2d');
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var b = img.getBoundingClientRect();
      var w = Math.max(1, Math.round(b.width)), h = Math.max(1, Math.round(b.height));
      W = Math.round(w * dpr); H = Math.round(h * dpr);
      cv.width = W; cv.height = H;
      scratch.width = W; scratch.height = H;
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(img);
    else window.addEventListener('resize', resize);

    // ---- pointer state -------------------------------------------------------------
    var px = 0.5, py = 0.5, hot = 0, target = 0, burst = 0;
    cv.addEventListener('pointerenter', function () { target = 1; });
    cv.addEventListener('pointerleave', function () { target = 0; px = 0.5; py = 0.5; });
    cv.addEventListener('pointermove', function (e) {
      var b = cv.getBoundingClientRect();
      px = (e.clientX - b.left) / b.width;
      py = (e.clientY - b.top) / b.height;
      target = 1;
    });
    cv.addEventListener('pointerdown', function () { burst = 1; advance(); });

    // ---- cycle ---------------------------------------------------------------------
    var cur = 0, nxt = 1, cutAt = -1;
    function advance() {
      if (frames.length < 2) return;         // single portrait: nothing to cut to
      if (cutAt > 0) return;                 // already mid-cut
      nxt = (cur + 1) % frames.length;
      cutAt = performance.now();
    }
    // Only run the swap timer when there is more than one portrait; with a single frame the
    // idle aberration / slice / scanline effect and the pointer interaction still apply.
    var timer = frames.length > 1 ? setInterval(advance, HOLD) : null;

    /** Composite one frame's two channel layers with a horizontal split of `dx` px. */
    function aberrate(f, dx) {
      sctx.clearRect(0, 0, W, H);
      sctx.globalCompositeOperation = 'lighter';
      sctx.drawImage(f.r, dx, 0, W, H);
      sctx.drawImage(f.c, -dx, 0, W, H);
      sctx.globalCompositeOperation = 'source-over';
    }

    // Deterministic-ish band noise that still feels organic.
    function rnd(seed) { var x = Math.sin(seed * 12.9898) * 43758.5453; return x - Math.floor(x); }

    var t0 = performance.now();
    function frame(now) {
      if (!cv.isConnected) { if (timer) clearInterval(timer); return; }
      hot += (target - hot) * 0.12;
      burst *= 0.90;

      var t = (now - t0) / 1000;
      var cutting = cutAt > 0;
      var k = cutting ? Math.min(1, (now - cutAt) / CUT) : 0;   // 0..1 through the cut
      if (cutting && k >= 1) { cur = nxt; cutAt = -1; cutting = false; k = 0; }

      // Intensity: idle shimmer + hover + click burst + the cut itself.
      var cutPulse = cutting ? Math.sin(k * Math.PI) : 0;
      var micro = rnd(Math.floor(t * 5)) > 0.95 ? 1 : 0;        // rare stutter
      var intensity = (0.06 + 0.20 * hot + 0.60 * cutPulse + 0.20 * micro + 0.50 * burst) * INTENSITY;

      // Pointer drives the aberration direction and a little parallax.
      var lean = (px - 0.5) * 2;
      var dx = (1.6 + 22 * intensity) * (0.35 + 0.65 * Math.abs(lean)) * (lean >= 0 ? 1 : -1) * dpr;

      aberrate(frames[cur], dx);
      // Opaque ground: displaced bands leave gaps, and this keeps the original <img> beneath
      // from showing through them.
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);

      var parY = (py - 0.5) * 6 * hot * dpr;
      var bands = 12 + Math.floor(30 * intensity);
      var bh = H / bands;

      for (var i = 0; i < bands; i++) {
        var sy = i * bh;
        var seed = i * 3.13 + Math.floor(t * 9) * 0.77 + (cutting ? 91.3 : 0);
        var r1 = rnd(seed), r2 = rnd(seed + 5.1);

        // During a cut, sweep bands over from the outgoing to the incoming portrait.
        var useNext = cutting && (r1 < k * 1.25);
        if (useNext) {
          aberrate(frames[nxt], -dx * 1.4);
        }

        // Only a small subset of bands displace, so the portrait stays clearly readable.
        var shift = 0;
        if (r2 > 0.90 - 0.55 * intensity) {
          shift = (r1 - 0.5) * 2 * (3 + 90 * intensity) * dpr;
          shift += lean * 7 * hot * dpr;
        }
        ctx.drawImage(scratch, 0, sy, W, bh + 1, shift, sy + parY, W, bh + 1);

        if (useNext) aberrate(frames[cur], dx);   // restore scratch for following bands

        // A rare band gets torn brighter/darker for a broadcast-tear feel.
        if (r2 > 0.992 - 0.03 * intensity) {
          ctx.globalCompositeOperation = r1 > 0.5 ? 'lighten' : 'multiply';
          ctx.fillStyle = r1 > 0.5 ? 'rgba(240,124,0,0.16)' : 'rgba(4,50,58,0.20)';
          ctx.fillRect(0, sy + parY, W, bh * (0.4 + r1 * 0.6));
          ctx.globalCompositeOperation = 'source-over';
        }
      }

      // Scanlines — subtle, scaled so they stay ~2 device px.
      ctx.globalAlpha = 0.045 + 0.03 * intensity;
      ctx.fillStyle = '#FFFFFF';
      for (var y = 0; y < H; y += 3 * dpr) ctx.fillRect(0, y, W, dpr);
      ctx.globalAlpha = 1;

      // A mint scan sweep that reads as "live".
      var sweep = ((t * 0.35) % 1.6) / 1.6;
      var gy = sweep * H;
      var g = ctx.createLinearGradient(0, gy - 60 * dpr, 0, gy + 60 * dpr);
      g.addColorStop(0, 'rgba(0,77,90,0)');
      g.addColorStop(0.5, 'rgba(207,247,238,' + (0.055 + 0.09 * hot) + ')');
      g.addColorStop(1, 'rgba(0,77,90,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, gy - 60 * dpr, W, 120 * dpr);

      requestAnimationFrame(frame);
    }

    if (reduced) {
      // Static, aberration-free single frame; no timers, no animation.
      if (timer) clearInterval(timer);
      aberrate(frames[0], 0);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(scratch, 0, 0);
    } else {
      requestAnimationFrame(frame);
    }
  }

  // ---------------------------------------------------------------------------------------
  // Project cards: make the big card image open the project's site, the same destination as
  // its "visit site" button. Done from script rather than by wrapping the <img> in an <a>,
  // because the card is React-rendered and adding an element to its subtree desynchronises
  // hydration. Keyboard and middle-click are supported so it behaves like a real link.
  // ---------------------------------------------------------------------------------------
  function wireCardImages() {
    var cards = document.querySelectorAll('.proj-item-ar, .proj-item');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.hasAttribute('data-img-linked')) continue;
      // The card's own visit-site anchor is the source of truth for the destination.
      var a = card.querySelector('a[target="_blank"][rel~="noopener"]');
      var img = card.querySelector('img');
      if (!a || !img) continue;
      var href = a.getAttribute('href');
      if (!href || href === '#') continue;

      var hit = img.parentElement;              // the image column, position:relative
      if (!hit) continue;
      card.setAttribute('data-img-linked', '1');
      hit.style.cursor = 'pointer';
      hit.setAttribute('role', 'link');
      hit.setAttribute('tabindex', '0');
      hit.setAttribute('aria-label', (img.getAttribute('alt') || 'project') + ' — ' + href);

      (function (url, el) {
        var open = function (e) {
          // Don't hijack clicks on the badges/labels layered over the image.
          if (e.target.closest && e.target.closest('a,button')) return;
          window.open(url, '_blank', 'noopener');
        };
        el.addEventListener('click', open);
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(e); }
        });
      })(href, hit);
    }
  }

  var built = null;   // channel layers, built once
  function attach() {
    // The SAME photo file is reused for the chat avatar, the article byline and the author box.
    // Only the about-card portrait is full-width; anchoring on the bare src mounted a 44px
    // canvas on the blog byline, which CSS then stretched into a smear across the article.
    var img = document.querySelector('img.w-full.object-cover[src*="myphoto-profile"]');
    if (!img) return;
    var parent = img.parentElement;
    if (!parent || parent.querySelector('canvas[' + MARK + ']')) return;
    if (!built) return;
    start(img, built);
  }

  // Inserting the canvas is a mutation inside React's own subtree, so it must not happen while
  // React is still hydrating — doing it at DOMContentLoaded made hydration report the canvas as
  // an unexpected node (error #418, args[]=HTML). Waiting for `load` plus a short beat puts the
  // mutation safely after hydration has committed.
  function afterHydration(fn) {
    var go = function () { setTimeout(fn, 600); };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
  }

  Promise.all(SRCS.map(load)).then(function (imgs) {
    var w = imgs[0].naturalWidth, h = imgs[0].naturalHeight;
    built = imgs.map(function (im) { return channels(im, w, h); });
    afterHydration(function () {
      var apply = function () { attach(); wireCardImages(); };
      apply();
      // React can re-render and drop our canvas / attributes; re-apply if that happens.
      setInterval(apply, 1200);
      if (window.MutationObserver && document.body) {
        new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
      }
    });
  }).catch(function (e) {
    // Leave the original <img> visible — the card still looks correct.
    if (window.console) console.warn('glitch-profile: disabled', e);
  });
})();

;/* voice-gemini.js — replaces the widget's voice call with a Gemini Live session.
 *
 * WHY AN INTERCEPT RATHER THAN AN EDIT
 * The shipped widget's call button posts to /waselah-preview/api/assistant/call and hands the returned
 * `signedUrl` straight to the ElevenLabs browser SDK. That SDK speaks ElevenLabs' protocol, so a
 * Gemini Live socket cannot be dropped into it. Rewriting the React component is not an option
 * either: this page is a static mirror of an SSR build, and editing its tree desynchronises
 * hydration. So the button's click is intercepted in the CAPTURE phase before React's handler
 * runs, and this file drives the call itself.
 *
 * SECURITY
 * The real Gemini key never reaches the browser. The server mints a single-use ephemeral token
 * with the system instruction BAKED IN (Google locks it to the token, so a tampered client
 * cannot change the assistant's behaviour), and the browser connects with that token only.
 *
 * AUDIO
 * Live API is raw headerless PCM16 mono both ways: 16 kHz up, 24 kHz down. Capture and playback
 * each run in an AudioWorklet — playback is queued rather than scheduled per chunk, because the
 * model streams faster than real time and per-chunk scheduling produces audible seams.
 */
(function () {
  'use strict';

  if (window.__voiceGemini) return;
  window.__voiceGemini = 1;

  var WS_BASE = 'wss://generativelanguage.googleapis.com/ws/'
    + 'google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';

  var state = 'idle';        // idle | connecting | live | speaking | error
  var ws = null, micCtx = null, outCtx = null, micStream = null;
  var captureNode = null, playbackNode = null, statusEl = null, hardStop = null;

  // ---------------------------------------------------------------- tiny helpers
  function b64FromBuffer(buf) {
    var bytes = new Uint8Array(buf), s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(s);
  }
  function bufFromB64(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }

  var LABELS = {
    ar: { connecting: 'جارٍ الاتصال…', live: 'المكالمة جارية · تكلم الآن', speaking: 'المساعد يتحدث…',
          error: 'تعذّرت المكالمة · اسمح بالميكروفون وحاول مجدداً', limit: 'وصلت حد المكالمات، جرّب لاحقاً', end: 'إنهاء المكالمة' },
    en: { connecting: 'Connecting…', live: 'On a call · speak now', speaking: 'Assistant speaking…',
          error: 'Call failed · allow the mic and retry', limit: 'Call limit reached, try later', end: 'End the call' },
  };
  var lang = (document.documentElement.lang || 'en').indexOf('ar') === 0 ? 'ar' : 'en';
  var T = LABELS[lang];

  function setStatus(text, colour) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.style.color = colour || '#FFFFFF';
  }

  // ---------------------------------------------------------------- teardown
  function stop() {
    state = 'idle';
    try { if (ws && ws.readyState <= 1) ws.close(); } catch (e) {}
    ws = null;
    try { if (captureNode) captureNode.disconnect(); } catch (e) {}
    try { if (playbackNode) playbackNode.disconnect(); } catch (e) {}
    try { if (micStream) micStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { if (micCtx) micCtx.close(); } catch (e) {}
    try { if (outCtx) outCtx.close(); } catch (e) {}
    captureNode = playbackNode = micStream = micCtx = outCtx = null;
    if (hardStop) { clearTimeout(hardStop); hardStop = null; }
    setStatus('', '');
  }

  // ---------------------------------------------------------------- the call
  async function start() {
    state = 'connecting';
    setStatus(T.connecting);

    // 1. mic first — if the visitor denies it there is no point minting a token
    try {
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: { sampleRate: 16000, channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch (e) {
      state = 'error'; setStatus(T.error, '#B3261E'); return;
    }

    // 2. short-lived token from our own server
    var tok;
    try {
      var r = await fetch('/waselah-preview/api/voice/token', { method: 'POST' });
      if (r.status === 429) { state = 'error'; setStatus(T.limit, '#B3261E'); stop(); return; }
      if (!r.ok) throw new Error('token ' + r.status);
      tok = await r.json();
      if (!tok.token) throw new Error('no token');
    } catch (e) {
      console.error('[voice] token failed:', e);
      state = 'error'; setStatus(T.error, '#B3261E'); stop(); return;
    }

    // 3. audio graph
    try {
      micCtx = new AudioContext({ sampleRate: 16000 });
      outCtx = new AudioContext({ sampleRate: 24000 });
      await micCtx.audioWorklet.addModule('/voice-capture.worklet.js');
      await outCtx.audioWorklet.addModule('/voice-playback.worklet.js');

      captureNode = new AudioWorkletNode(micCtx, 'voice-capture');
      micCtx.createMediaStreamSource(micStream).connect(captureNode);
      // A worklet only runs while it is connected to the graph; routing it into a muted gain
      // keeps it pulling without the caller hearing themselves.
      var mute = micCtx.createGain(); mute.gain.value = 0;
      captureNode.connect(mute).connect(micCtx.destination);

      playbackNode = new AudioWorkletNode(outCtx, 'voice-playback');
      playbackNode.connect(outCtx.destination);
      playbackNode.port.onmessage = function (e) {
        if (state !== 'live' && state !== 'speaking') return;
        state = e.data.type === 'speaking' ? 'speaking' : 'live';
        setStatus(state === 'speaking' ? T.speaking : T.live);
      };
    } catch (e) {
      console.error('[voice] audio graph failed:', e);
      state = 'error'; setStatus(T.error, '#B3261E'); stop(); return;
    }

    // 4. socket — the token goes in access_token, NOT key (a token sent as key is rejected)
    ws = new WebSocket(WS_BASE + '?access_token=' + encodeURIComponent(tok.token));
    ws.binaryType = 'arraybuffer';

    ws.onopen = function () {
      // The setup (model, voice, system instruction) is already locked into the token, so an
      // empty setup is all that is needed here.
      ws.send(JSON.stringify({ setup: {} }));
    };

    ws.onmessage = async function (ev) {
      var raw = ev.data instanceof Blob ? await ev.data.text()
        : (typeof ev.data === 'string' ? ev.data : new TextDecoder().decode(ev.data));
      var msg;
      try { msg = JSON.parse(raw); } catch (e) { return; }

      if (msg.setupComplete) {
        state = 'live';
        setStatus(T.live);
        // The model stays silent until something completes a turn, so an EMPTY turn is sent to
        // make it open the call with its greeting — without putting a fake user line in history.
        ws.send(JSON.stringify({ clientContent: { turns: [], turnComplete: true } }));

        captureNode.port.onmessage = function (e) {
          if (!ws || ws.readyState !== 1) return;
          // `realtimeInput.audio` — NOT the older `mediaChunks[]`, which the service now
          // rejects outright: it closes the socket with 1007 "realtime_input.media_chunks is
          // deprecated. Use audio, video, or text instead." (measured against the live API).
          ws.send(JSON.stringify({
            realtimeInput: { audio: { mimeType: 'audio/pcm;rate=16000', data: b64FromBuffer(e.data) } },
          }));
        };

        hardStop = setTimeout(stop, (tok.maxMinutes || 10) * 60 * 1000);
        return;
      }

      var sc = msg.serverContent;
      if (!sc) return;

      // the caller started talking: drop whatever is still queued so they are not talked over
      if (sc.interrupted && playbackNode) playbackNode.port.postMessage({ type: 'clear' });

      var parts = (sc.modelTurn && sc.modelTurn.parts) || [];
      for (var i = 0; i < parts.length; i++) {
        var d = parts[i].inlineData;
        if (d && d.mimeType && d.mimeType.indexOf('audio/pcm') === 0 && playbackNode) {
          var b = bufFromB64(d.data);
          playbackNode.port.postMessage(b, [b]);
        }
      }
    };

    ws.onerror = function () { if (state !== 'idle') { state = 'error'; setStatus(T.error, '#B3261E'); } };
    ws.onclose = function () { if (state !== 'idle') stop(); };
  }

  // ---------------------------------------------------------------- wiring
  function findCallButton() {
    var nodes = document.querySelectorAll('button, [role="button"], div[class*="cursor-pointer"]');
    for (var i = 0; i < nodes.length; i++) {
      var t = (nodes[i].textContent || '');
      if (/مكالمة صوتية|Voice call|Voice Call/i.test(t) && nodes[i].getBoundingClientRect().height > 24) {
        return nodes[i];
      }
    }
    return null;
  }

  function wire() {
    var btn = findCallButton();
    if (!btn || btn.hasAttribute('data-voice-gemini')) return;
    btn.setAttribute('data-voice-gemini', '1');

    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.setAttribute('data-voice-status', '1');
      statusEl.style.cssText = 'font-size:12px;margin-top:6px;text-align:center;font-weight:600;min-height:16px';
    }
    if (statusEl.parentElement !== btn.parentElement) {
      btn.parentElement && btn.parentElement.appendChild(statusEl);
    }

    // Capture phase + stopImmediatePropagation: React's own handler (which would call the
    // ElevenLabs path and fail) must never run.
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (state === 'idle' || state === 'error') start();
      else stop();
    }, true);
  }

  function ready(fn) {
    // Same reasoning as the glitch canvas: wait until hydration has committed before touching
    // anything React rendered.
    if (document.readyState === 'complete') setTimeout(fn, 600);
    else window.addEventListener('load', function () { setTimeout(fn, 600); }, { once: true });
  }

  ready(function () {
    wire();
    setInterval(wire, 1500);            // the widget mounts/unmounts as it is opened and closed
    window.addEventListener('beforeunload', stop);
  });
})();

/*__GLITCH_PORTRAIT_END__*/
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;/*__ABOUT_VIDEO_START__*/
/* perf-reveal.js — a deadline on the loading screen.
 *
 * THE PROBLEM, MEASURED
 * ---------------------
 * The preloader clears at exactly the moment `window.onload` fires — the two timestamps matched to
 * within 3 ms across every run, desktop and throttled mobile:
 *
 *     visible at  5246 ms | load  5249 ms     (desktop)
 *     visible at 23756 ms | load 23756 ms     (mobile, 4x CPU, 4 Mbps)
 *
 * `load` waits for the last byte of the last subresource. So on a slow connection the visitor sits
 * in front of a loading animation for the better part of half a minute, while the HTML, the CSS and
 * the text have all been ready since the second second. Lazy-loading the images helped the byte
 * count but could never fix this: one slow font, one stalled image, and the whole site is hidden
 * again. The gate itself is the defect.
 *
 * WHAT THIS DOES
 * --------------
 * Starts a deadline at DOMContentLoaded. If `load` wins, nothing happens at all and the designed
 * entrance plays exactly as authored — fast connections are untouched. If the deadline wins, the
 * preloader is dismissed and the hero's entrance elements are revealed directly.
 *
 * Revealing matters as much as dismissing: the hero is authored at `opacity-0` and animated in
 * afterwards, so hiding the preloader alone would hand the visitor a blank page. Only the hero is
 * forced — everything below it keeps its scroll-triggered animation, because the visitor has not
 * reached it yet and nothing is gained by spoiling it.
 *
 * The reveal is applied through a class on <html> plus a stylesheet rule using !important, which
 * beats the inline styles GSAP writes. Putting the class on <html> is deliberate: React owns the
 * body subtree and would reconcile a class away, but it never touches the root element.
 */
(function () {
  'use strict';

  // Measured from NAVIGATION START, not from DOMContentLoaded.
  //
  // The first version armed the timer at DOMContentLoaded, which quietly inherited that event's own
  // delay: on a deliberately slow run (1.2 Mbps, 4x CPU) DCL landed at ~17.7 s, so a "3.5 second"
  // deadline actually fired at 21.3 s. A deadline that is itself gated on a slow event is not a
  // deadline. Anchoring to navigation makes the promise absolute: the visitor sees the page about
  // BUDGET_MS after they asked for it, whatever the connection is doing.
  var BUDGET_MS = 4500;
  var CLASS = 'dw-revealed';

  var done = false;
  var timer = null;

  function reveal(why) {
    if (done) return;
    done = true;
    document.documentElement.classList.add(CLASS);
    if (window.console && console.debug) console.debug('[dawod] hero revealed:', why);
  }

  function cancel() {
    if (timer) { clearTimeout(timer); timer = null; }
    done = true;                 // load won — leave the authored sequence alone
  }

  // If the page has already finished by the time this runs, there is nothing to rescue.
  if (document.readyState === 'complete') return;

  window.addEventListener('load', cancel, { once: true });

  // Wait for DOMContentLoaded before revealing — showing a half-parsed document would trade one
  // bad experience for another — but spend no additional budget once it arrives.
  var arm = function () {
    var elapsed = (window.performance && performance.now) ? performance.now() : 0;
    timer = setTimeout(function () { reveal('deadline'); }, Math.max(0, BUDGET_MS - elapsed));
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arm, { once: true });
  } else {
    arm();
  }
})();

/*__ABOUT_VIDEO_END__*/
