/* cart.js — the store's basket. No framework, no build step, no network.
 *
 * The catalogue pages are static HTML, so the basket lives entirely in the browser: localStorage
 * holds the lines, every page re-reads it on load, and the header badge is updated from the same
 * source. That keeps a real shop flow — browse, add, keep browsing, check out — on a site that is
 * just files on disk.
 *
 * The order is NOT submitted from here to a payment provider yet: the store has no gateway keys.
 * Checkout builds a complete, itemised order and hands it to WhatsApp, which is a path that works
 * today. `submitOrder()` is the single function to replace when the gateway is wired.
 */
(function () {
  'use strict';

  var KEY = 'sameer_cart_v1';
  // 2026-12-10 (owner: «شيل تمارا من الموقع لانه ماشغال حاليا»): no Tamara button on the payment page.
  // true brings it back (and TAMARA in nawat/nawat_pay.mjs for the logos, footer and service pages).
  // 2026-12-13: back on (tested: MyFatoorah opens Tamara's checkout)
  var TAMARA = true;
  // KSA standard rate — from MADA's VAT start date only (2026-12-01, Riyadh; the owner's decision).
  // The server applies the same date (App\Taxes\MadaTaxDriver), and its total is the one charged.
  var VAT = Date.now() >= Date.parse('2026-12-01T00:00:00+03:00') ? 0.15 : 0;
  var money = function (n) { return Number(n).toLocaleString('en-US'); };

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var v = raw ? JSON.parse(raw) : [];
      return Array.isArray(v) ? v.filter(function (x) { return x && x.sku && x.price; }) : [];
    } catch (e) { return []; }   // private mode, cleared storage, corrupt value — all mean "empty"
  }
  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paint();
    document.dispatchEvent(new CustomEvent('cart:change'));
  }

  var Cart = {
    items: read,
    count: function () {
      return read().reduce(function (n, i) { return n + (i.qty || 1); }, 0);
    },
    subtotal: function () {
      return read().reduce(function (n, i) { return n + i.price * (i.qty || 1); }, 0);
    },
    // 2026-12-01 (owner): prices are VAT-INCLUSIVE — the VAT is the part already inside them
    vat: function () { return VAT ? Math.round(Cart.subtotal() - Cart.subtotal() / (1 + VAT)) : 0; },
    total: function () { return Cart.subtotal(); },
    add: function (item, qty) {
      var items = read();
      var found = items.filter(function (i) { return i.sku === item.sku; })[0];
      if (found) found.qty = (found.qty || 1) + (qty || 1);
      else items.push({ sku: item.sku, name: item.name, price: item.price, url: item.url,
                        cat: item.cat, days: item.days, qty: qty || 1 });
      write(items);
    },
    setQty: function (sku, qty) {
      var items = read().map(function (i) {
        if (i.sku === sku) i.qty = Math.max(1, Math.min(20, qty || 1));
        return i;
      });
      write(items);
    },
    remove: function (sku) {
      write(read().filter(function (i) { return i.sku !== sku; }));
    },
    clear: function () { write([]); },
  };
  window.SameerCart = Cart;

  // ---------------------------------------------------------------- header badge
  function paint() {
    var n = Cart.count();
    // The homepage nav is rendered by React from a data array, so it has no [data-cart-count] span
    // to fill. Rather than editing that component, any link pointing at the basket is decorated
    // here — one place, works on every page including the ones this script did not build.
    [].forEach.call(document.querySelectorAll('a[href="/waselah-preview/سلة/"]'), function (a) {
      if (a.querySelector('[data-cart-count]')) return;
      var s = document.createElement('span');
      s.setAttribute('data-cart-count', '');
      s.className = 'cart-badge';
      a.appendChild(document.createTextNode(' '));
      a.appendChild(s);
    });
    [].forEach.call(document.querySelectorAll('[data-cart-count]'), function (el) {
      el.textContent = String(n);
      var link = el.closest('[data-cart-link]');
      if (link) link.classList.toggle('has-items', n > 0);
    });
    renderCart();
    renderCheckout();
  }

  // ---------------------------------------------------------------- product page
  function product() {
    var tag = document.querySelector('[data-product]');
    if (!tag) return null;
    try { return JSON.parse(tag.textContent); } catch (e) { return null; }
  }
  function qtyValue() {
    var input = document.querySelector('[data-qty-input]');
    return input ? Math.max(1, Math.min(20, parseInt(input.value, 10) || 1)) : 1;
  }

  function bindProduct() {
    var p = product();
    if (!p) return;
    var input = document.querySelector('[data-qty-input]');
    var step = function (d) {
      if (!input) return;
      input.value = Math.max(1, Math.min(20, (parseInt(input.value, 10) || 1) + d));
    };
    var minus = document.querySelector('[data-qty-minus]');
    var plus = document.querySelector('[data-qty-plus]');
    if (minus) minus.addEventListener('click', function () { step(-1); });
    if (plus) plus.addEventListener('click', function () { step(1); });

    // Durations: each radio is its own SKU and price (the server prices it again at checkout).
    var baseName = p.name;
    var pick = function (sku) {
      var x = (p.plans || []).filter(function (q) { return q.sku === sku; })[0];
      if (!x) return;
      p.sku = x.sku; p.price = x.priceSar;
      p.name = x.sku === (p.plans[0] || {}).sku ? baseName : baseName + ' — ' + x.label;
      var amount = document.querySelector('[data-price-amount]');
      if (amount) amount.textContent = money(x.priceSar);
      // 2026-12-01: the struck-through «was» price and the saving follow the chosen package
      var was = document.querySelector('[data-was]'), off = document.querySelector('[data-off]');
      var hasWas = x.compareSar && x.compareSar > x.priceSar;
      if (was) { was.textContent = hasWas ? money(x.compareSar) : ''; was.hidden = !hasWas; }
      if (off) { off.textContent = hasWas ? 'وفّر ' + Math.round((1 - x.priceSar / x.compareSar) * 100) + '%' : ''; off.hidden = !hasWas; }
      // 2026-12-02: Tamara's first payment (a quarter) follows the chosen package
      var tf = document.querySelector('[data-tamara-first]');
      if (tf) { var q = Math.round(x.priceSar * 25) / 100; tf.textContent = q.toLocaleString('en-US', { minimumFractionDigits: q % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
    };
    document.querySelectorAll('[data-plans] input[name=plan]').forEach(function (r) {
      r.addEventListener('change', function () { if (r.checked) pick(r.value); });
      if (r.checked) pick(r.value);
    });

    var add = document.querySelector('[data-add-cart]');
    if (add) add.addEventListener('click', function () {
      Cart.add(p, qtyValue());
      add.textContent = 'أُضيفت إلى السلة ✓';
      add.classList.add('is-done');
      setTimeout(function () {
        add.textContent = 'أضف إلى السلة';
        add.classList.remove('is-done');
      }, 1800);
    });
    var buy = document.querySelector('[data-buy-now]');
    if (buy) buy.addEventListener('click', function () {
      Cart.add(p, qtyValue());
      location.href = '/waselah-preview/الدفع/';
    });
  }

  // ---------------------------------------------------------------- cart page
  function lineRow(i) {
    return '<div class="line" data-sku="' + i.sku + '">'
      + '<div class="line-main"><a class="line-name" href="' + i.url + '">' + i.name + '</a>'
      + '<span class="line-cat">' + (i.cat || '') + ' · ' + (i.days || 0) + ' يوم عمل</span></div>'
      + '<div class="line-qty"><button type="button" data-line-minus aria-label="إنقاص">−</button>'
      + '<span>' + (i.qty || 1) + '</span>'
      + '<button type="button" data-line-plus aria-label="زيادة">+</button></div>'
      + '<div class="line-price">' + money(i.price * (i.qty || 1)) + ' ﷼</div>'
      + '<button type="button" class="line-del" data-line-del aria-label="حذف">×</button>'
      + '</div>';
  }
  function totalsBlock() {
    return '<div class="totals">'
      + '<div><span>المجموع</span><b>' + money(Cart.subtotal()) + ' ﷼</b></div>'
      + (VAT ? '<div><span>منها ضريبة القيمة المضافة 15%</span><b>' + money(Cart.vat()) + ' ﷼</b></div>' : '')
      + '<div class="grand"><span>الإجمالي</span><b>' + money(Cart.total()) + ' ﷼</b></div>'
      + '</div>';
  }
  function renderCart() {
    var host = document.querySelector('[data-cart-render]');
    if (!host) return;
    var items = read();
    if (!items.length) {
      host.innerHTML = '<div class="empty"><p>سلتك فارغة.</p>'
        + '<a class="btn primary" href="/waselah-preview/الأقسام/">تصفّح الأقسام</a></div>';
      return;
    }
    host.innerHTML = '<div class="lines">' + items.map(lineRow).join('') + '</div>'
      + totalsBlock()
      + '<div class="cart-actions"><a class="btn primary" href="/waselah-preview/الدفع/">إتمام الطلب</a>'
      + '<a class="btn ghost" href="/waselah-preview/الأقسام/">أكمل التصفّح</a>'
      + '<button type="button" class="btn text" data-cart-clear>إفراغ السلة</button></div>';

    [].forEach.call(host.querySelectorAll('.line'), function (row) {
      var sku = row.getAttribute('data-sku');
      var cur = read().filter(function (i) { return i.sku === sku; })[0];
      row.querySelector('[data-line-minus]').addEventListener('click', function () {
        Cart.setQty(sku, (cur.qty || 1) - 1);
      });
      row.querySelector('[data-line-plus]').addEventListener('click', function () {
        Cart.setQty(sku, (cur.qty || 1) + 1);
      });
      row.querySelector('[data-line-del]').addEventListener('click', function () {
        Cart.remove(sku);
      });
    });
    var clear = host.querySelector('[data-cart-clear]');
    if (clear) clear.addEventListener('click', function () { Cart.clear(); });
  }

  // ---------------------------------------------------------------- checkout
  /* Hand the order to the shop backend, which prices it, records it and returns where to pay.
   *
   * Only SKUs and quantities are sent. The prices this file shows are for the shopper's benefit;
   * the ones that bind are looked up server-side, so a tampered basket cannot buy a 6,999 riyal
   * service for one riyal. The totals here and there agree because both compute the same way. */
  function submitOrder(form, button, showError) {
    var items = read();
    if (!items.length) return;

    var payload = {
      lines: items.map(function (i) { return { sku: i.sku, qty: i.qty || 1 }; }),
      coupon: COUPON ? COUPON.code : '',
      customer: {
        name: form.name || '', phone: form.phone || '', email: form.email || '',
        address: form.address || '', city: form.city || '', notes: form.notes || '',
      },
      // «فاتورة باسم منشأة»: a standard (B2B) tax invoice. Checked again on the server.
      buyer: form.b2b === '1' ? {
        company: form.b2b_company || '', vat: form.b2b_vat || '', cr: form.b2b_cr || '',
        street: form.b2b_street || '', building: form.b2b_building || '', district: form.b2b_district || '',
        city: form.b2b_city || '', postal: form.b2b_postal || '',
      } : null,
    };

    if (button) { button.disabled = true; button.textContent = 'جارٍ إنشاء الطلب…'; }
    showError('');

    fetch('/waselah-preview/shop/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
    }).then(function (r) {
      return r.json().then(function (d) { return { ok: r.ok, data: d }; });
    }).then(function (res) {
      if (!res.ok || !res.data || !res.data.ok || !res.data.payUrl) {
        throw new Error((res.data && res.data.message) || 'تعذّر إنشاء الطلب.');
      }
      /* The basket is emptied only once the order exists on the server. Clearing it earlier would
       * lose the shopper's selection on any failure. */
      Cart.clear();
      saveCode('');
      if (res.data.gateway === 'myfatoorah' && res.data.session) {
        startPayment({ ref: res.data.reference, t: res.data.token, session: res.data.session,
                       total: res.data.total });
        return;
      }
      location.href = res.data.payUrl;
    }).catch(function (e) {
      if (button) { button.disabled = false; button.textContent = 'المتابعة إلى الدفع'; }
      showError(e && e.message ? e.message : 'تعذّر الاتصال. تحقّق من الشبكة وحاول مرة أخرى.');
    });
  }

  // ---------------------------------------------------------------- discount code
  /* A code comes from the box on the checkout page, or from a shared link (?code=MOHANNAD on any
   * page — a rep's referral link). Only the CODE is remembered; the discount itself is always priced
   * by the server (/waselah-preview/shop/coupon), and the order is priced again when it is created, so a code that
   * has expired in between is caught there too. */
  var CKEY = 'mada_coupon_v1';
  var COUPON = null;          // the server's quote for the current basket: {code, sub_total, …}
  function savedCode() { try { return localStorage.getItem(CKEY) || ''; } catch (e) { return ''; } }
  function saveCode(c) { try { if (c) localStorage.setItem(CKEY, c); else localStorage.removeItem(CKEY); } catch (e) {} }
  (function () {
    try {
      var c = new URLSearchParams(location.search).get('code');
      if (c && /^[A-Za-z0-9_-]{2,40}$/.test(c)) saveCode(c.toUpperCase());
    } catch (e) {}
  })();

  function applyCoupon(code, quiet) {
    var items = read();
    // Looked up on every call: renderCheckout() replaces the box, so a captured node goes stale.
    var say = function (t, bad) {
      var msg = document.querySelector('[data-coupon-msg]');
      if (msg) { msg.textContent = t || ''; msg.className = 'coupon-msg' + (bad ? ' bad' : ''); }
    };
    code = (code || '').trim().toUpperCase();
    if (!code || !items.length) return;
    say('جارٍ التحقق…');
    post('/waselah-preview/shop/coupon', {
      coupon: code,
      lines: items.map(function (i) { return { sku: i.sku, qty: i.qty || 1 }; }),
    }).then(function (res) {
      if (!res.ok || !res.data || !res.data.ok) {
        COUPON = null;
        if (quiet) saveCode('');
        var typed = (document.querySelector('[data-coupon-input]') || {}).value;
        renderCheckout();
        var again = document.querySelector('[data-coupon-input]');
        if (again && typed) again.value = typed;
        if (!quiet) say((res.data && res.data.message) || 'كود الخصم غير صحيح.', true);
        return;
      }
      COUPON = res.data;
      saveCode(COUPON.code);
      renderCheckout();
    }).catch(function () { if (!quiet) say('تعذّر التحقق من الكود. حاول مرة أخرى.', true); });
  }

  function couponBox() {
    if (COUPON) {
      // 2026-12-10: a sales rep's code gives no discount; it is only recorded with the order
      return '<div class="coupon applied"><span>' + (COUPON.rep ? 'كود المندوب <b>' + COUPON.code + '</b> مسجّل' : 'كود الخصم <b>' + COUPON.code + '</b> مطبّق') + '</span>'
        + '<button type="button" class="btn text" data-coupon-remove>إزالة</button></div>';
    }
    return '<div class="coupon"><label for="coupon-code">عندك كود خصم أو كود مندوب؟</label>'
      + '<div class="coupon-row"><input id="coupon-code" data-coupon-input autocomplete="off" '
      + 'spellcheck="false" placeholder="أدخل الكود" value="' + (savedCode() || '') + '">'
      + '<button type="button" class="btn ghost" data-coupon-apply>تطبيق</button></div>'
      + '<p class="coupon-msg" data-coupon-msg aria-live="polite"></p></div>';
  }

  function bindCouponBox(host) {
    var input = host.querySelector('[data-coupon-input]');
    var apply = host.querySelector('[data-coupon-apply]');
    var remove = host.querySelector('[data-coupon-remove]');
    if (apply) apply.addEventListener('click', function () { applyCoupon(input.value); });
    if (input) input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); applyCoupon(input.value); }
    });
    if (remove) remove.addEventListener('click', function () { COUPON = null; saveCode(''); renderCheckout(); });
  }

  /* Totals for the checkout summary: the server's figures when a code is applied (they are the
   * ones that will be charged), the basket's own otherwise. Minor units → riyals. */
  function checkoutTotals() {
    if (!COUPON) return totalsBlock();
    var m = function (minor) { return Number((minor / 100).toFixed(2)).toLocaleString('en-US'); };
    return '<div class="totals">'
      + '<div><span>المجموع</span><b>' + m(COUPON.sub_total) + ' ﷼</b></div>'
      + '<div class="disc"><span>الخصم (' + COUPON.code + ')</span><b>− ' + m(COUPON.discount_total) + ' ﷼</b></div>'
      + (COUPON.tax_total ? '<div><span>منها ضريبة القيمة المضافة 15%</span><b>' + m(COUPON.tax_total) + ' ﷼</b></div>' : '')
      + '<div class="grand"><span>الإجمالي</span><b>' + m(COUPON.total) + ' ﷼</b></div>'
      + '</div>';
  }

  // ---------------------------------------------------------------- embedded payment (MyFatoorah)
  /* The card form is MyFatoorah's own frame, placed inside this page: card numbers never touch our
   * server or this script. The flow: the order exists → a card-view session → the buyer fills the
   * card (or taps Apple Pay) → /waselah-preview/shop/mf/execute charges that session for the ORDER's total and
   * returns the bank's 3-D Secure page → it opens in a frame over this page → MyFatoorah returns to
   * /waselah-preview/shop/mf/return, which asks MyFatoorah what happened and lands on the order page, which leaves
   * the frame. The URL keeps ?ref&t, so a refresh or the failure page's «إعادة المحاولة» resumes. */
  var PAYING = null;

  function loadScript(src) {
    return new Promise(function (ok, bad) {
      if (document.querySelector('script[src="' + src + '"]')) return ok();
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { ok(); };
      s.onerror = function () { bad(new Error('script')); };
      document.head.appendChild(s);
    });
  }
  function post(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body),
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); });
  }
  function orderPage(o) {
    return '/waselah-preview/الطلب/?ref=' + encodeURIComponent(o.ref) + '&t=' + encodeURIComponent(o.t);
  }

  function renderOrderSummary(o) {
    var host = document.querySelector('[data-checkout-render]');
    if (!host) return;
    fetch('/waselah-preview/shop/order/' + encodeURIComponent(o.ref) + '?t=' + encodeURIComponent(o.t), {
      headers: { 'Accept': 'application/json' },
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) return;
      // 2026-12-01: halalas are shown (VAT makes them common); whole amounts keep no decimals
      var m = function (minor) { minor = Math.round(minor); return (minor / 100).toLocaleString('en-US', { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 }); };
      host.innerHTML = '<div class="summary"><h2>طلب رقم ' + d.reference + '</h2>'
        + '<div class="lines">' + d.lines.map(function (l) {
            return '<div class="line static"><div class="line-main">'
              + '<span class="line-name">' + l.name + '</span>'
              + '<span class="line-cat">' + l.qty + ' × ' + m(l.unit) + ' ﷼</span></div>'
              + '<div class="line-price">' + m(l.sum) + ' ﷼</div></div>';
          }).join('') + '</div><div class="totals">'
        + (d.tax_total || d.discount_total ? '<div><span>المجموع</span><b>' + m(d.sub_total) + ' ﷼</b></div>' : '')
        + (d.discount_total ? '<div class="disc"><span>الخصم' + (d.coupon ? ' (' + d.coupon + ')' : '') + '</span><b>− '
          + m(d.discount_total) + ' ﷼</b></div>' : '')
        + (d.tax_total ? '<div><span>منها ضريبة القيمة المضافة 15%</span><b>' + m(d.tax_total) + ' ﷼</b></div>' : '')
        + '<div class="grand"><span>الإجمالي</span><b>' + m(d.total) + ' ﷼</b></div></div></div>';
    }).catch(function () {});
  }

  function startPayment(o) {
    var form = document.querySelector('[data-checkout-form]');
    if (!form) { location.href = orderPage(o); return; }
    PAYING = o;
    try {
      history.replaceState(null, '', location.pathname + '?ref=' + encodeURIComponent(o.ref)
                                     + '&t=' + encodeURIComponent(o.t));
    } catch (e) {}
    renderOrderSummary(o);
    var amount = (function (minor) { minor = Math.round(minor); return (minor / 100).toLocaleString('en-US', { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 }); })(o.total);
    form.outerHTML = '<div class="checkout-form pay-step" data-pay-step>'
      + '<h2>الدفع</h2>'
      + '<p class="pay-sum">المبلغ المستحق <b>' + amount + ' ﷼</b></p>'
      + '<div id="mf-applepay" class="mf-applepay" hidden></div>'
      + '<div class="mf-card-box"><div id="mf-card" class="mf-card">'
      + '<p class="lede">جارٍ تحميل نموذج الدفع الآمن…</p></div></div>'
      + '<button type="button" class="btn primary wide" data-pay-btn disabled>ادفع ' + amount + ' ﷼</button>'
      + '<p class="checkout-error" data-pay-error hidden></p>'
      // 2026-11-30: Tamara instalments through MyFatoorah (a full-page redirect to Tamara and back)
      // 2026-12-10 (owner: «ماشغال حاليا»): off — TAMARA below; true brings the button back
      + (!TAMARA ? '' : '<div class="pay-or"><span>أو</span></div>'
      // 2026-12-02 (owner): the button in Tamara's look, with the first of the 4 payments
      + '<button type="button" class="btn wide tamara-btn" data-tamara-btn><span class="tm-word">tamara</span>'
      // 2026-12-13 (owner, mobile): two set lines instead of one sentence that wrapped at random
      + '<span class="tm-txt"><span class="tm-l1">قسّمها على 4 دفعات بدون فوائد</span><span class="tm-l2">ادفع <b>' + (function (minor) { minor = Math.round(minor / 4); return (minor / 100).toLocaleString('en-US', { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 }); })(o.total) + ' ﷼</b> اليوم</span></span></button>')
      + '<p class="checkout-note pay-badges"><span>مدى · فيزا · ماستركارد · Apple Pay' + (TAMARA ? ' · تمارا' : '') + '</span><span>الدفع آمن عبر ماي فاتورة</span></p></div>';
    var box = document.querySelector('[data-pay-step]');
    var btn = box.querySelector('[data-pay-btn]');
    var err = box.querySelector('[data-pay-error]');
    var showErr = function (msg) {
      err.textContent = msg || '';
      if (msg) err.removeAttribute('hidden'); else err.setAttribute('hidden', '');
    };
    var busy = function (on) {
      btn.disabled = on;
      btn.textContent = on ? 'جارٍ الدفع…' : 'ادفع ' + amount + ' ﷼';
    };

    function openVerify(url) {
      var ov = document.createElement('div');
      ov.className = 'mf-verify';
      ov.innerHTML = '<div class="mf-verify-box"><div class="mf-verify-head"><b>التحقق من البطاقة</b>'
        + '<a class="mf-verify-alt">افتح صفحة التحقق</a></div>'
        + '<iframe title="التحقق من البطاقة"></iframe></div>';
      ov.querySelector('a').setAttribute('href', url);
      ov.querySelector('iframe').setAttribute('src', url);
      document.body.appendChild(ov);
    }

    function execute(sessionId) {
      busy(true);
      showErr('');
      post('/waselah-preview/shop/mf/execute', { ref: o.ref, t: o.t, sessionId: sessionId }).then(function (res) {
        if (res.data && res.data.paid) { location.href = orderPage(o); return; }
        if (!res.ok || !res.data || !res.data.verifyUrl) {
          throw new Error((res.data && res.data.message) || 'تعذّر تنفيذ الدفع.');
        }
        openVerify(res.data.verifyUrl);
      }).catch(function (e) {
        busy(false);
        showErr(e && e.message ? e.message : 'تعذّر الاتصال. حاول مرة أخرى.');
        refreshSession();
      });
    }

    function mount(session) {
      var cardEl = document.getElementById('mf-card');
      loadScript(session.cardJs).then(function () {
        cardEl.innerHTML = '';
        window.myFatoorah.init({
          countryCode: session.countryCode,
          sessionId: session.sessionId,
          cardViewId: 'mf-card',
          supportedNetworks: 'v,m,md',
          style: {
            direction: 'rtl',
            // tall enough for the three rows (+ an error line) with no scroll bar inside the frame
            cardHeight: window.innerWidth < 480 ? 205 : 190,
            input: {
              color: '#0B191B', fontSize: '15px', fontFamily: 'sans-serif', inputHeight: '36px',
              inputMargin: '8px', borderColor: 'rgba(0,77,90,0.16)', borderWidth: '1px',
              borderRadius: '10px', boxShadow: '',
              placeHolder: { holderName: 'الاسم على البطاقة', cardNumber: 'رقم البطاقة',
                             expiryDate: 'MM / YY', securityCode: 'CVV' },
            },
            label: { display: false },
            error: { borderColor: '#C0392B', borderRadius: '10px', boxShadow: '0px' },
          },
        });
        btn.disabled = false;
      }).catch(function () {
        cardEl.innerHTML = '';
        showErr('تعذّر تحميل نموذج الدفع. حدّث الصفحة أو تواصل معنا.');
      });

      // Apple Pay: only on a device that can actually pay with it.
      if (session.applePayJs && window.ApplePaySession && window.ApplePaySession.canMakePayments
          && window.ApplePaySession.canMakePayments()) {
        loadScript(session.applePayJs).then(function () {
          var ap = document.getElementById('mf-applepay');
          ap.removeAttribute('hidden');
          window.myFatoorahAP.init({
            sessionId: session.sessionId,
            countryCode: session.countryCode,
            currencyCode: 'SAR',
            amount: String(o.total / 100),
            cardViewId: 'mf-applepay',
            callback: function (r) { if (r && r.sessionId) execute(r.sessionId); },
            style: { frameHeight: 52, button: { height: '46px', text: 'ادفع عبر', borderRadius: '12px',
                                                color: 'black', language: 'ar' } },
          });
        }).catch(function () {});
      }
    }

    function refreshSession() {
      post('/waselah-preview/shop/mf/session', { ref: o.ref, t: o.t }).then(function (res) {
        if (res.data && res.data.paid) { location.href = orderPage(o); return; }
        if (res.ok && res.data && res.data.session) { o.session = res.data.session; mount(o.session); }
      }).catch(function () {});
    }

    var tam = box.querySelector('[data-tamara-btn]');
    if (tam) tam.addEventListener('click', function () {
      tam.disabled = true;
      showErr('');
      var label = tam.innerHTML;
      tam.textContent = 'جارٍ فتح تمارا…';
      post('/waselah-preview/shop/mf/tamara', { ref: o.ref, t: o.t }).then(function (res) {
        if (res.data && res.data.paid) { location.href = orderPage(o); return; }
        if (!res.ok || !res.data || !res.data.url) throw new Error((res.data && res.data.message) || 'تعذّر فتح تمارا.');
        location.href = res.data.url;
        // 2026-12-13 (owner: «اذا دخلت تمارا وقفلتها يعلق جاري فتح تمارا»): if the page is still here
        // after a while (navigation blocked, or the timer resumes on a page restored by «back»), hand
        // the button back instead of leaving it on «جارٍ فتح تمارا…».
        setTimeout(function () { tam.disabled = false; tam.innerHTML = label; }, 12000);
      }).catch(function (e) {
        tam.disabled = false;
        tam.innerHTML = label;
        showErr(e && e.message ? e.message : 'تعذّر الاتصال. حاول مرة أخرى.');
      });
    });

    btn.addEventListener('click', function () {
      if (!window.myFatoorah) return;
      busy(true);
      showErr('');
      // With a field missing, MyFatoorah marks it inside its frame and its promise may never settle —
      // the button must not stay stuck on «جارٍ الدفع…». Give it a few seconds, then hand it back.
      var settled = false;
      var guard = setTimeout(function () {
        if (settled) return;
        busy(false);
        showErr('أكمل بيانات البطاقة ثم اضغط «ادفع».');
      }, 4000);
      window.myFatoorah.submit().then(function (r) {
        settled = true; clearTimeout(guard);
        execute(r.sessionId || r.SessionId);
      }).catch(function (e) {
        settled = true; clearTimeout(guard);
        busy(false);
        showErr(typeof e === 'string' && e ? e : 'أكمل بيانات البطاقة ثم اضغط «ادفع».');
      });
    });

    if (o.session) mount(o.session); else refreshSession();
  }

  // 2026-12-13: back from Tamara (or the card's 3-D Secure page) the browser may restore this page from
  // its back/forward cache exactly as it was left, buttons stuck on «جارٍ…». The URL already carries
  // ?ref&t, so a reload resumes the same order's payment fresh (resumePayment below).
  window.addEventListener('pageshow', function (e) { if (e.persisted && PAYING) location.reload(); });

  /* /waselah-preview/الدفع/?ref&t — an existing unpaid order: resume its payment (refresh, or «إعادة المحاولة»). */
  function resumePayment() {
    if (!document.querySelector('[data-checkout-form]')) return;
    var q = new URLSearchParams(location.search);
    var ref = q.get('ref'), t = q.get('t');
    if (!ref || !t) return;
    post('/waselah-preview/shop/mf/session', { ref: ref, t: t }).then(function (res) {
      if (res.data && res.data.paid) { location.href = orderPage({ ref: ref, t: t }); return; }
      if (res.data && res.data.cancelled) { showCancelled(ref); return; }
      if (res.ok && res.data && res.data.session) {
        startPayment({ ref: ref, t: t, session: res.data.session, total: res.data.total });
      }
    }).catch(function () {});
  }

  /* 2026-12-22: a bill the team cancelled with its quote (the server answers 410 {cancelled:true}).
   * An old payment link then says so, instead of showing an empty basket. */
  function cancelledNote(ref) {
    return 'لا يمكن دفع الطلب' + (ref ? ' رقم <b dir="ltr">' + ref + '</b>' : '')
      + ' لأنه أُلغي. للاستفسار تواصل معنا برقم الطلب.';
  }
  function showCancelled(ref) {
    var box = document.querySelector('.checkout');
    if (!box) return;
    PAYING = { cancelled: true };
    var h1 = document.querySelector('main h1');
    if (h1) h1.textContent = 'أُلغي هذا الطلب';
    var kicker = document.querySelector('main .kicker');
    if (kicker) kicker.hidden = true;
    box.outerHTML = '<div class="empty"><p>' + cancelledNote(ref) + '</p>'
      + '<a class="btn primary" href="/waselah-preview/تواصل/">تواصل معنا</a></div>';
  }

  function renderCheckout() {
    var host = document.querySelector('[data-checkout-render]');
    if (!host || PAYING) return;
    var items = read();
    if (!items.length) {
      host.innerHTML = '<div class="empty"><p>لا يوجد ما تدفع ثمنه — سلتك فارغة.</p>'
        + '<a class="btn primary" href="/waselah-preview/الأقسام/">تصفّح الأقسام</a></div>';
      return;
    }
    host.innerHTML = '<div class="summary"><h2>ملخّص الطلب</h2>'
      + '<div class="lines">' + items.map(function (i) {
          return '<div class="line static"><div class="line-main">'
            + '<span class="line-name">' + i.name + '</span>'
            + '<span class="line-cat">' + (i.qty || 1) + ' × ' + money(i.price) + ' ﷼</span></div>'
            + '<div class="line-price">' + money(i.price * (i.qty || 1)) + ' ﷼</div></div>';
        }).join('') + '</div>' + checkoutTotals() + couponBox() + '</div>';
    bindCouponBox(host);
  }

  function bindCheckoutForm() {
    var form = document.querySelector('[data-checkout-form]');
    if (!form) return;
    // A code remembered from a referral link or an earlier visit is applied on arrival, quietly:
    // if it no longer works, it is just dropped rather than greeting the buyer with an error.
    if (savedCode() && !new URLSearchParams(location.search).get('ref')) applyCoupon(savedCode(), true);
    var errBox = document.querySelector('[data-checkout-error]');
    var showError = function (msg) {
      if (!errBox) return;
      errBox.textContent = msg || '';
      if (msg) { errBox.removeAttribute('hidden'); } else { errBox.setAttribute('hidden', ''); }
    };
    // 2026-12-01: «فاتورة باسم منشأة» — the company fields show, and become required, only when ticked.
    var b2bBox = form.querySelector('[data-b2b-toggle]');
    var b2bSet = form.querySelector('[data-b2b-fields]');
    var syncB2b = function () {
      if (!b2bBox || !b2bSet) return;
      if (b2bBox.checked) { b2bSet.removeAttribute('hidden'); } else { b2bSet.setAttribute('hidden', ''); }
      [].forEach.call(b2bSet.querySelectorAll('[data-b2b-req]'), function (el) { el.required = b2bBox.checked; });
    };
    if (b2bBox) { b2bBox.addEventListener('change', syncB2b); syncB2b(); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!read().length) return;
      var d = {};
      [].forEach.call(form.elements, function (el) {
        if (!el.name) return;
        d[el.name] = el.type === 'checkbox' ? (el.checked ? '1' : '') : el.value.trim();
      });
      if (d.b2b === '1') {
        var digits = function (v) {
          return String(v || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); })
            .replace(/[۰-۹]/g, function (c) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c); }).replace(/\s+/g, '');
        };
        var msg = !/^3\d{13}3$/.test(digits(d.b2b_vat)) ? 'الرقم الضريبي 15 رقمًا، يبدأ بـ 3 وينتهي بـ 3.'
          : !/^\d{4}$/.test(digits(d.b2b_building)) ? 'رقم المبنى 4 أرقام.'
          : !/^\d{5}$/.test(digits(d.b2b_postal)) ? 'الرمز البريدي 5 أرقام.' : '';
        if (msg) { showError('بيانات فاتورة المنشأة: ' + msg); return; }
      }
      submitOrder(d, form.querySelector('button[type="submit"]'), showError);
    });
  }

  // ---------------------------------------------------------------- order page
  /* The thank-you and failure pages are static files. They carry the order reference and its
   * one-time token in the query string, and read the order back through the same API that made it,
   * so nothing about the order is baked into the HTML. */
  function renderOrder() {
    var host = document.querySelector('[data-order-render]');
    if (!host) return;
    // MyFatoorah returns here inside the verification frame — show the result in the whole tab.
    try { if (window.top !== window.self) { window.top.location.href = location.href; return; } } catch (e) {}
    var q = new URLSearchParams(location.search);
    var ref = q.get('ref');
    var token = q.get('t');
    if (ref && token) {
      [].forEach.call(document.querySelectorAll('a[href="/waselah-preview/الدفع/"], a[href="/waselah-preview/الدفع/"]'), function (a) {
        a.setAttribute('href', '/waselah-preview/الدفع/?ref=' + encodeURIComponent(ref) + '&t=' + encodeURIComponent(token));
      });
    }
    if (!ref || !token) {
      host.innerHTML = '<div class="empty"><p>لا يوجد طلب لعرضه.</p>'
        + '<a class="btn primary" href="/waselah-preview/الأقسام/">تصفّح الأقسام</a></div>';
      return;
    }
    fetch('/waselah-preview/shop/order/' + encodeURIComponent(ref) + '?t=' + encodeURIComponent(token), {
      headers: { 'Accept': 'application/json' },
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok) throw new Error('not found');
      var m = function (minor) { minor = Math.round(minor); return (minor / 100).toLocaleString('en-US', { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 }); };
      var off = !d.paid && d.cancelled;
      if (off) {
        // cancelled with its quote (2026-12-22): no «تم استلام طلبك», no retry link to the payment page
        var h1 = document.querySelector('main h1');
        if (h1) h1.textContent = 'أُلغي هذا الطلب';
        [].forEach.call(document.querySelectorAll('main .kicker, main .lede, a[href^="/waselah-preview/الدفع/"], a[href^="/waselah-preview/الدفع/"]'), function (el) { el.hidden = true; });
      }
      host.innerHTML =
        '<div class="order-head"><span class="tag">رقم الطلب</span>'
        + '<b class="order-ref">' + d.reference + '</b>'
        + (off
            ? '<span class="order-state" style="background:#EEF0F3;color:#5D6270;border:1.5px solid #C9CDD4">ملغى</span></div>'
            : '<span class="order-state ' + (d.paid ? 'is-paid' : 'is-pending') + '">'
              + (d.paid ? 'مدفوع' : 'بانتظار الدفع') + '</span></div>')
        + '<div class="lines">' + d.lines.map(function (l) {
            return '<div class="line static"><div class="line-main">'
              + '<a class="line-name" href="/waselah-preview/خدمة/' + l.sku.replace(/-(?:\d+m|\d+oils)$/, '') + '/">' + l.name + '</a>'
              + '<span class="line-cat">' + l.qty + ' × ' + m(l.unit) + ' ﷼</span></div>'
              + '<div class="line-price">' + m(l.sum) + ' ﷼</div></div>';
          }).join('') + '</div>'
        + '<div class="totals">'
        + '<div><span>المجموع</span><b>' + m(d.sub_total) + ' ﷼</b></div>'
        + (d.tax_total ? '<div><span>منها ضريبة القيمة المضافة 15%</span><b>' + m(d.tax_total) + ' ﷼</b></div>' : '')
        + '<div class="grand"><span>الإجمالي</span><b>' + m(d.total) + ' ﷼</b></div>'
        + '</div>'
        // 2026-12-01: the ZATCA tax invoice, once issued (the server sends its token-gated link).
        + (d.invoice && d.invoice.url
            ? '<p class="order-invoice" style="margin-top:16px"><a class="btn primary" href="' + d.invoice.url
              + '" target="_blank" rel="noopener">عرض الفاتورة الضريبية</a></p>'
            : '')
        + (off
            ? '<p class="checkout-note">' + cancelledNote('') + '</p>'
            : '<p class="checkout-note">احتفظ برقم الطلب. تصلك الفاتورة الإلكترونية على بريدك، '
              + 'ونتواصل معك لبدء التنفيذ.</p>');
    }).catch(function () {
      host.innerHTML = '<div class="empty"><p>تعذّر العثور على هذا الطلب. '
        + 'تأكّد من الرابط كما وصلك، أو تواصل معنا برقم الطلب.</p>'
        + '<a class="btn primary" href="/waselah-preview/تواصل/">تواصل معنا</a></div>';
    });
  }

  function boot() { paint(); bindProduct(); bindCheckoutForm(); resumePayment(); renderOrder(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
