/* nawat-motion.js — entrance motion for the catalogue pages.
 *
 * Everything starts VISIBLE in the HTML. This script hides the elements it is about to animate,
 * and only after GSAP has actually loaded. If the CDN is blocked, the script never runs, nothing
 * is hidden, and the page reads exactly as the server sent it — which is the only acceptable
 * failure mode for a page whose job is to sell.
 */
(function () {
  'use strict';

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  function load(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = ok; s.onerror = no;
      document.head.appendChild(s);
    });
  }

  Promise.all([
    load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'),
  ]).then(function () {
    return load('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');
  }).then(function () {
    var gsap = window.gsap;
    if (!gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);

    /* The header settles once, on load. */
    gsap.from('.nav', { y: -18, opacity: 0, duration: .5, ease: 'power2.out' });

    /* The page's own opening: kicker, title, lede. A short stagger reads as one movement. */
    gsap.from(['.wrap .kicker', '.wrap h1', '.wrap > .lede'].join(','), {
      y: 16, opacity: 0, duration: .55, ease: 'power3.out', stagger: .07, delay: .05,
    });

    /* Cards rise as they enter. «once: true» matters: re-animating on every scroll past turns a
       catalogue into a flicker, and a buyer scrolls up and down a lot. */
    gsap.utils.toArray('.grid .card').forEach(function (el, i) {
      gsap.from(el, {
        y: 26, opacity: 0, duration: .5, ease: 'power3.out',
        delay: (i % 3) * .06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    /* The product page: the image and the buy panel arrive from opposite sides, which is the one
       place a little theatre is earned. Small screens get a plain fade — a horizontal slide on a
       360px phone is just a jolt. */
    var wide = window.innerWidth > 860;
    if (document.querySelector('.product')) {
      gsap.from('.product-media', {
        x: wide ? 24 : 0, opacity: 0, duration: .6, ease: 'power3.out',
      });
      gsap.from('.product-buy', {
        x: wide ? -24 : 0, y: wide ? 0 : 16, opacity: 0, duration: .6, ease: 'power3.out', delay: .08,
      });

      /* The price counts up. It is the number the whole page exists to deliver, and it is the only
         thing on the page that animates its own content. */
      var amount = document.querySelector('.price .amount');
      if (amount) {
        var target = parseInt(String(amount.textContent).replace(/[^\d]/g, ''), 10);
        if (target > 0 && target < 1000000) {
          var box = { v: 0 };
          gsap.to(box, {
            v: target, duration: 1.1, ease: 'power2.out', delay: .25,
            onUpdate: function () {
              amount.textContent = Math.round(box.v).toLocaleString('en-US');
            },
            onComplete: function () {
              amount.textContent = target.toLocaleString('en-US');
            },
          });
        }
      }

      gsap.utils.toArray('.product-meta li').forEach(function (el, i) {
        gsap.from(el, { x: 10, opacity: 0, duration: .4, ease: 'power2.out', delay: .35 + i * .06 });
      });
    }

    /* Section headings and the closing band. */
    gsap.utils.toArray('.wrap h2, .cta-band').forEach(function (el) {
      gsap.from(el, {
        y: 18, opacity: 0, duration: .5, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    /* The free-AI ribbon gets one attention pulse when it first appears, then stops. A permanently
       pulsing element stops being noticed within seconds and starts being irritating. */
    gsap.utils.toArray('.tag.ai, .product-ai').forEach(function (el) {
      gsap.fromTo(el, { scale: .92, opacity: 0 },
        { scale: 1, opacity: 1, duration: .5, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
  }).catch(function () {
    /* GSAP did not load. The page is already fully visible; there is nothing to undo. */
  });
})();
