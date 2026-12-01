/* Hallazgo — interacciones del tema. Sin dependencias. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
  var T = window.hallazgoStrings || {};
  var money = function (cents) {
    var fmt = (window.hallazgoMoneyFormat || '${{amount}}');
    var value = (cents / 100).toFixed(2);
    var withComma = value.replace('.', ',');
    var noDecimals = Math.round(cents / 100).toString();
    return fmt
      .replace(/\{\{\s*amount_with_comma_separator\s*\}\}/, withComma)
      .replace(/\{\{\s*amount_no_decimals\s*\}\}/, noDecimals)
      .replace(/\{\{\s*amount\s*\}\}/, value.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
  };

  /* ---------- menú móvil y buscador ---------- */
  var menuBtn = document.querySelector('[data-menu-open]');
  var menu = document.getElementById('mobile-menu');
  if (menuBtn && menu) {
    var closeBtn = menu.querySelector('[data-menu-close]');
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus(); else menuBtn.focus();
    };
    menuBtn.addEventListener('click', function () { setMenu(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    menu.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }
  var searchBtn = document.querySelector('[data-search-toggle]');
  var searchBar = document.getElementById('search-bar');
  if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var open = !searchBar.classList.contains('is-open');
      searchBar.classList.toggle('is-open', open);
      searchBtn.setAttribute('aria-expanded', String(open));
      if (open) { var i = searchBar.querySelector('input'); if (i) i.focus(); }
    });
  }

  /* ---------- contador del carrito ---------- */
  function setCount(n) {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      el.hidden = n < 1;
    });
  }

  /* ---------- aviso "añadido al carrito" ---------- */
  var toast = document.getElementById('cart-toast');
  var toastTimer;
  function showToast(item) {
    if (!toast) { window.location.href = root + 'cart'; return; }
    var img = toast.querySelector('img');
    var title = toast.querySelector('[data-toast-title]');
    if (img) {
      if (item.image) { img.src = item.image + (item.image.indexOf('?') > -1 ? '&' : '?') + 'width=160'; img.alt = item.product_title; img.hidden = false; }
      else img.hidden = true;
    }
    if (title) title.textContent = item.product_title + (item.variant_title ? ', ' + item.variant_title : '');
    toast.classList.add('is-open');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 6000);
  }
  function hideToast() { if (toast) { toast.classList.remove('is-open'); toast.setAttribute('aria-hidden', 'true'); } }
  if (toast) {
    var tc = toast.querySelector('[data-toast-close]');
    if (tc) tc.addEventListener('click', hideToast);
  }

  /* ---------- añadir al carrito por AJAX ---------- */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches('form[data-ajax-cart]')) return;
    e.preventDefault();
    var btn = form.querySelector('[type="submit"]');
    var err = form.querySelector('[data-form-error]');
    if (err) { err.hidden = true; err.textContent = ''; }
    if (btn) { btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true'); }
    fetch(root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, data: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.data.description || res.data.message || T.error || 'Error');
        showToast(res.data);
        return fetch(root + 'cart.js').then(function (r) { return r.json(); }).then(function (c) { setCount(c.item_count); });
      })
      .catch(function (error) {
        if (err) { err.textContent = error.message; err.hidden = false; }
      })
      .finally(function () { if (btn) { btn.classList.remove('is-loading'); btn.removeAttribute('aria-busy'); } });
  });

  /* ---------- selector de cantidad ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-qty]');
    if (!b) return;
    var input = b.parentElement.querySelector('input');
    var step = parseInt(b.getAttribute('data-qty'), 10);
    var min = parseInt(input.min || '0', 10);
    var v = Math.max(min, (parseInt(input.value, 10) || 0) + step);
    input.value = v;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* ---------- página del carrito: cambiar cantidades ---------- */
  document.querySelectorAll('[data-cart-line]').forEach(function (row) {
    var line = row.getAttribute('data-cart-line');
    var input = row.querySelector('input[name="updates[]"]');
    var remove = row.querySelector('[data-cart-remove]');
    var update = function (q) {
      row.style.opacity = '.5';
      fetch(root + 'cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ line: parseInt(line, 10), quantity: q })
      }).then(function () { window.location.reload(); });
    };
    if (input) input.addEventListener('change', function () { update(parseInt(input.value, 10) || 0); });
    if (remove) remove.addEventListener('click', function (e) { e.preventDefault(); update(0); });
  });

  /* ---------- producto: variantes y galería ---------- */
  document.querySelectorAll('[data-product]').forEach(function (section) {
    var jsonEl = section.querySelector('[data-product-json]');
    if (!jsonEl) return;
    var product = JSON.parse(jsonEl.textContent);
    var form = section.querySelector('form[data-ajax-cart]');
    var idInput = form && form.querySelector('input[name="id"]');
    var priceEl = section.querySelector('[data-price]');
    var addBtn = section.querySelector('[data-add-button]');
    var stickyBtn = document.querySelector('[data-sticky-add]');
    var stickyPrice = document.querySelector('[data-sticky-price]');
    var mainImg = section.querySelector('[data-gallery-main]');
    var thumbs = section.querySelectorAll('[data-thumb]');

    function selectImage(src, alt, btn) {
      if (!mainImg || !src) return;
      mainImg.src = src;
      mainImg.removeAttribute('srcset');
      if (alt) mainImg.alt = alt;
      thumbs.forEach(function (t) { t.setAttribute('aria-current', String(t === btn)); });
    }
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () { selectImage(t.getAttribute('data-src'), t.getAttribute('data-alt'), t); });
    });

    function currentOptions() {
      return Array.prototype.map.call(section.querySelectorAll('[data-option-index]'), function (fs) {
        var c = fs.querySelector('input:checked');
        return c ? c.value : null;
      });
    }
    function renderPrice(v) {
      if (!priceEl) return;
      var html = '';
      if (v.compare_at_price && v.compare_at_price > v.price) {
        var pct = Math.round((1 - v.price / v.compare_at_price) * 100);
        priceEl.classList.add('price--sale');
        html = '<span class="price__current">' + money(v.price) + '</span> <s>' + money(v.compare_at_price) + '</s> <span class="price__save">-' + pct + '%</span>';
      } else {
        priceEl.classList.remove('price--sale');
        html = '<span class="price__current">' + money(v.price) + '</span>';
      }
      priceEl.innerHTML = html;
      if (stickyPrice) stickyPrice.textContent = money(v.price);
    }
    function markAvailability(opts) {
      section.querySelectorAll('[data-option-index]').forEach(function (fs) {
        var idx = parseInt(fs.getAttribute('data-option-index'), 10);
        fs.querySelectorAll('.variant-pill').forEach(function (pill) {
          var val = pill.querySelector('input').value;
          var test = opts.slice(); test[idx] = val;
          var ok = product.variants.some(function (v) {
            return v.available && v.options.every(function (o, i) { return o === test[i]; });
          });
          pill.classList.toggle('is-unavailable', !ok);
        });
      });
    }
    function onChange() {
      var opts = currentOptions();
      var v = product.variants.find(function (x) { return x.options.every(function (o, i) { return o === opts[i]; }); });
      markAvailability(opts);
      if (!v) {
        if (addBtn) { addBtn.disabled = true; addBtn.textContent = T.unavailable || 'No disponible'; }
        if (stickyBtn) stickyBtn.disabled = true;
        return;
      }
      if (idInput) idInput.value = v.id;
      renderPrice(v);
      if (addBtn) { addBtn.disabled = !v.available; addBtn.textContent = v.available ? (T.addToCart || 'Añadir al carrito') : (T.soldOut || 'Agotado'); }
      if (stickyBtn) stickyBtn.disabled = !v.available;
      if (v.featured_image) {
        var mid = v.featured_media ? v.featured_media.id : null;
        var btn = mid ? section.querySelector('[data-thumb][data-media-id="' + mid + '"]') : null;
        selectImage(v.featured_image.src, v.featured_image.alt, btn);
      }
      var url = new URL(window.location.href);
      url.searchParams.set('variant', v.id);
      window.history.replaceState({}, '', url.toString());
    }
    section.querySelectorAll('[data-option-index] input').forEach(function (i) { i.addEventListener('change', onChange); });
    if (product.variants.length > 1) markAvailability(currentOptions());

    /* barra fija de compra en móvil */
    var bar = document.querySelector('.sticky-atc');
    if (bar && addBtn && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        bar.classList.toggle('is-visible', !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0);
      }).observe(addBtn);
      if (stickyBtn) stickyBtn.addEventListener('click', function () {
        if (form.requestSubmit) form.requestSubmit(); else form.querySelector('[type="submit"]').click();
      });
    }
  });

  /* ---------- fecha estimada de entrega (días hábiles) ---------- */
  function addBusinessDays(date, days) {
    var d = new Date(date.getTime());
    var added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      var w = d.getDay();
      if (w !== 0 && w !== 6) added++;
    }
    return d;
  }
  document.querySelectorAll('[data-delivery]').forEach(function (el) {
    var min = parseInt(el.getAttribute('data-min'), 10) || 7;
    var max = parseInt(el.getAttribute('data-max'), 10) || 15;
    var lang = document.documentElement.lang || 'es';
    var f = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long' });
    var now = new Date();
    var out = el.querySelector('[data-delivery-dates]');
    if (out) out.textContent = f.format(addBusinessDays(now, min)) + ' y el ' + f.format(addBusinessDays(now, max));
  });

  /* ---------- rastreo de pedido ---------- */
  var track = document.querySelector('form[data-track]');
  if (track) {
    track.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = track.querySelector('input');
      var err = track.querySelector('[data-form-error]');
      var num = (input.value || '').trim().replace(/\s+/g, '');
      if (num.length < 6) {
        err.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      err.hidden = true;
      input.removeAttribute('aria-invalid');
      var base = track.getAttribute('data-provider') || 'https://t.17track.net/es#nums=';
      window.open(base + encodeURIComponent(num), '_blank', 'noopener');
    });
  }
})();
