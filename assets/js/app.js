/* ==========================================================================
   ZYVEN — Pure Vanilla JavaScript Application Logic (Zero Build Step)
   Works immediately on Cloudflare Pages via Drag & Drop.
   ========================================================================== */

(function () {
  'use strict';

  const CFG = window.ZYVEN_CONFIG;
  const PRODUCTS = window.ZYVEN_PRODUCTS || [];
  const DEFAULT_ORDER = window.ZYVEN_DEFAULT_ORDER;
  const FAQS = window.ZYVEN_FAQS || [];

  const STORAGE_CART = 'zyven_fa_cart_v1';
  const STORAGE_USER = 'zyven_fa_user_v1';
  const STORAGE_ORDERS = 'zyven_fa_orders_v1';
  const STORAGE_PROMO = 'zyven_fa_promo_v1';

  // ---------- Helpers ----------
  function toFaDigits(input) {
    const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(input).replace(/\d/g, function (d) {
      return map[Number(d)];
    });
  }

  function formatToman(amount) {
    const formatted = Math.max(0, Math.round(Number(amount) || 0))
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    return toFaDigits(formatted) + ' تومان';
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      if (val === null || val === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // ignore storage errors
    }
  }

  function showToast(msg) {
    let el = document.getElementById('zyven-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'zyven-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 2800);
  }

  function findProduct(id) {
    return PRODUCTS.find(function (p) {
      return p.id === id;
    }) || PRODUCTS[0];
  }

  function renderProductThumb(item, className) {
    if (item.isCustomDock) {
      return '<div class="' + (className || 'dock-thumb') + '">' + window.ZYVEN_DOCK_SVG + '</div>';
    }
    return '<img src="' + item.image + '" alt="' + item.name + '" class="' + (className || '') + '" />';
  }

  function buildTelegramUrl(message) {
    const user = (CFG.telegramUsername || 'zyvenaudio').replace(/^@/, '');
    return 'https://t.me/' + encodeURIComponent(user) + '?text=' + encodeURIComponent(message);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {});
    }
    return Promise.resolve();
  }

  // ---------- Persistent State ----------
  let cart = readStorage(STORAGE_CART, []);
  let promoActive = readStorage(STORAGE_PROMO, false);
  let user = readStorage(STORAGE_USER, null);
  let orders = readStorage(STORAGE_ORDERS, []);
  if (!orders.some(function (o) { return o.id === DEFAULT_ORDER.id; })) {
    orders = [DEFAULT_ORDER].concat(orders);
  }

  function getCartSubtotal() {
    return cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
  }

  function getDiscount(subtotal) {
    return promoActive ? Math.round(subtotal * CFG.promoDiscountRate) : 0;
  }

  function saveCart() {
    writeStorage(STORAGE_CART, cart);
    writeStorage(STORAGE_PROMO, promoActive);
    updateCartUI();
    if (typeof window.__zyvenSyncCheckout === 'function') {
      window.__zyvenSyncCheckout();
    }
  }

  function addToCart(payload, openDrawer) {
    const product = findProduct(payload.productId);
    const finishLabel = payload.finish || product.finishes[0].label;
    const editionLabel = payload.edition || product.editions[0].name;
    const price = Number(payload.price || product.price);
    const qty = Math.max(1, Number(payload.qty || 1));
    const image = payload.image || product.image;
    const key = [product.id, finishLabel, editionLabel].join('|');

    const existing = cart.find(function (c) { return c.key === key; });
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key: key,
        productId: product.id,
        name: product.name,
        sku: product.sku,
        price: price,
        image: image,
        isCustomDock: Boolean(product.isCustomDock),
        finish: finishLabel,
        edition: editionLabel,
        qty: qty,
      });
    }
    saveCart();
    showToast(product.name + ' به سبد خرید اضافه شد.');
    if (openDrawer) openCartDrawer();
  }

  function buildOrderTelegramMessage(order) {
    const lines = [
      'سلام، سفارش جدید من در فروشگاه ZYVEN:',
      'شماره سفارش: ' + order.id,
      '--------------------------',
    ];
    order.items.forEach(function (item, idx) {
      lines.push(
        toFaDigits(idx + 1) + '. ' + item.name + ' (' + item.finish + ' · ' + item.edition + ')',
      );
      lines.push(
        '   تعداد: ' + toFaDigits(item.qty) + ' — مبلغ: ' + formatToman(item.price * item.qty),
      );
    });
    lines.push('--------------------------');
    if (order.discount > 0) {
      lines.push('تخفیف کد ' + CFG.promoCode + ': -' + formatToman(order.discount));
    }
    lines.push(
      'ارسال: ' + (order.shipping > 0 ? formatToman(order.shipping) : 'رایگان (اکسپرس ۲ روزه)'),
    );
    lines.push('مبلغ قابل پرداخت: ' + formatToman(order.total));
    if (order.customerName) lines.push('نام و نام خانوادگی: ' + order.customerName);
    if (order.phone) lines.push('شماره تماس: ' + order.phone);
    if (order.city || order.address) {
      lines.push('آدرس: ' + [order.city, order.address].filter(Boolean).join('، '));
    }
    if (order.postalCode) lines.push('کد پستی: ' + order.postalCode);
    if (order.note) lines.push('توضیحات: ' + order.note);
    return lines.join('\n');
  }

  function updateCartUI() {
    const totalCount = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = toFaDigits(totalCount);
    });

    const listEl = document.getElementById('drawer-cart-items');
    const subEl = document.getElementById('drawer-subtotal');
    const discRow = document.getElementById('drawer-discount-row');
    const discEl = document.getElementById('drawer-discount');
    const checkoutBtn = document.getElementById('drawer-checkout-btn');
    const tgBtn = document.getElementById('drawer-telegram-btn');

    const subtotal = getCartSubtotal();
    const discount = getDiscount(subtotal);
    const total = Math.max(0, subtotal - discount);

    if (subEl) subEl.textContent = formatToman(total);
    if (discRow && discEl) {
      discRow.hidden = discount === 0;
      discEl.textContent = '-' + formatToman(discount);
    }
    if (checkoutBtn) checkoutBtn.toggleAttribute('disabled', cart.length === 0);
    if (tgBtn) tgBtn.toggleAttribute('disabled', cart.length === 0);

    if (!listEl) return;
    if (cart.length === 0) {
      listEl.innerHTML =
        '<div class="glass-panel" style="padding:20px;border-radius:16px;display:flex;flex-direction:column;gap:14px;">' +
        '<p class="body-md">سبد خرید شما در حال حاضر خالی است. یک مدل ZYVEN انتخاب کنید.</p>' +
        '<button type="button" class="btn btn-glass btn-sm" id="quick-add-one">+ افزودن ZYVEN ONE</button>' +
        '</div>';
      const qa = document.getElementById('quick-add-one');
      if (qa) {
        qa.addEventListener('click', function () {
          addToCart({ productId: 'zyven-one' }, false);
        });
      }
      return;
    }

    listEl.innerHTML = cart
      .map(function (item) {
        return (
          '<div class="cart-item" data-key="' + item.key + '">' +
          renderProductThumb(item, item.isCustomDock ? 'dock-thumb' : '') +
          '<div class="cart-item-info">' +
          '<div class="cart-item-top">' +
          '<span class="ltr-inline">' + item.name + '</span>' +
          '<span class="tabular-nums">' + formatToman(item.price * item.qty) + '</span>' +
          '</div>' +
          '<p class="text-sm text-muted" style="margin-top:2px;">' + item.finish + ' · ' + item.edition + '</p>' +
          '<div class="cart-item-controls">' +
          '<div class="mini-stepper">' +
          '<button type="button" data-qty-delta="-1" aria-label="کاهش تعداد">-</button>' +
          '<span class="tabular-nums">' + toFaDigits(item.qty) + '</span>' +
          '<button type="button" data-qty-delta="1" aria-label="افزایش تعداد">+</button>' +
          '</div>' +
          '<button type="button" data-remove-item class="text-sm text-muted" aria-label="حذف کالا">حذف</button>' +
          '</div></div></div>'
        );
      })
      .join('');

    listEl.querySelectorAll('.cart-item').forEach(function (row) {
      const key = row.getAttribute('data-key');
      row.querySelectorAll('[data-qty-delta]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const delta = Number(btn.getAttribute('data-qty-delta'));
          const found = cart.find(function (c) { return c.key === key; });
          if (!found) return;
          found.qty += delta;
          if (found.qty <= 0) {
            cart = cart.filter(function (c) { return c.key !== key; });
          }
          saveCart();
        });
      });
      const rm = row.querySelector('[data-remove-item]');
      if (rm) {
        rm.addEventListener('click', function () {
          cart = cart.filter(function (c) { return c.key !== key; });
          saveCart();
        });
      }
    });
  }

  function updateAccountUI() {
    const label = user
      ? user.firstName
        ? user.firstName
        : '···' + user.mobile.slice(-4)
      : 'حساب کاربری';
    document.querySelectorAll('[data-auth-label]').forEach(function (el) {
      el.textContent = label;
    });
  }

  // ---------- Modals & Drawers ----------
  function openCartDrawer() {
    const el = document.getElementById('cart-drawer');
    if (el) {
      el.hidden = false;
      updateCartUI();
    }
  }

  function closeCartDrawer() {
    const el = document.getElementById('cart-drawer');
    if (el) el.hidden = true;
  }

  function openAuthModal() {
    const el = document.getElementById('auth-modal');
    if (el) el.hidden = false;
  }

  function closeAuthModal() {
    const el = document.getElementById('auth-modal');
    if (el) el.hidden = true;
  }

  function openQuickView(productId, finishLabel) {
    const product = findProduct(productId);
    const modal = document.getElementById('quick-view-modal');
    if (!modal) return;
    const fin =
      product.finishes.find(function (f) { return f.label === finishLabel; }) ||
      product.finishes[0];
    const media = document.getElementById('qv-media');
    if (media) {
      media.innerHTML = product.isCustomDock
        ? window.ZYVEN_DOCK_SVG
        : '<img src="' + (fin.image || product.image) + '" alt="' + product.name + '" class="hero-headphone-cutout" style="width:100%;height:100%;object-fit:contain;" />';
    }
    const title = document.getElementById('qv-title');
    const price = document.getElementById('qv-price');
    const desc = document.getElementById('qv-desc');
    const meta = document.getElementById('qv-meta');
    const addBtn = document.getElementById('qv-add-btn');
    const detailLink = document.getElementById('qv-detail-link');
    const tgLink = document.getElementById('qv-tg-link');

    if (title) title.textContent = product.name;
    if (price) price.textContent = formatToman(product.price);
    if (desc) desc.textContent = product.longDesc;
    if (meta) meta.textContent = 'موجود · رنگ ' + fin.label + ' · ارسال رایگان';
    if (detailLink) detailLink.setAttribute('href', './products.html?id=' + product.id + '#product-detail');

    const msg = buildOrderTelegramMessage({
      id: 'ZYV-QUICK',
      items: [{ name: product.name, finish: fin.label, edition: product.editions[0].name, qty: 1, price: product.price }],
      discount: 0,
      shipping: 0,
      total: product.price,
    });
    if (tgLink) tgLink.setAttribute('href', buildTelegramUrl(msg));

    if (addBtn) {
      addBtn.onclick = function () {
        addToCart({
          productId: product.id,
          finish: fin.label,
          edition: product.editions[0].name,
          price: product.price,
          image: fin.image || product.image,
          qty: 1,
        }, true);
        modal.hidden = true;
      };
    }

    modal.hidden = false;
  }

  // ---------- Bind Global Chrome ----------
  function bindGlobalChrome() {
    document.querySelectorAll('[data-open-cart]').forEach(function (btn) {
      btn.addEventListener('click', openCartDrawer);
    });
    document.querySelectorAll('[data-close-cart]').forEach(function (btn) {
      btn.addEventListener('click', closeCartDrawer);
    });
    document.querySelectorAll('[data-open-auth]').forEach(function (btn) {
      btn.addEventListener('click', openAuthModal);
    });
    document.querySelectorAll('[data-close-auth]').forEach(function (btn) {
      btn.addEventListener('click', closeAuthModal);
    });

    const authModal = document.getElementById('auth-modal');
    if (authModal) {
      authModal.addEventListener('click', function (e) {
        if (e.target === authModal) closeAuthModal();
      });
    }

    const qvModal = document.getElementById('quick-view-modal');
    if (qvModal) {
      qvModal.addEventListener('click', function (e) {
        if (e.target === qvModal) qvModal.hidden = true;
      });
      const closeBtn = document.getElementById('qv-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          qvModal.hidden = true;
        });
      }
    }

    // Mobile Menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', function () {
        mobileNav.classList.toggle('is-open');
      });
    }

    // Drawer promo apply
    const promoBtn = document.getElementById('drawer-promo-btn');
    const promoInput = document.getElementById('drawer-promo-input');
    const promoMsg = document.getElementById('drawer-promo-msg');
    if (promoBtn && promoInput) {
      promoBtn.addEventListener('click', function () {
        const code = promoInput.value.trim().toUpperCase();
        if (code === CFG.promoCode) {
          promoActive = true;
          if (promoMsg) {
            promoMsg.hidden = false;
            promoMsg.textContent = 'کد تخفیف ZYVEN10 اعمال شد (۱۰٪ تخفیف استودیویی).';
          }
        } else {
          promoActive = false;
          if (promoMsg) {
            promoMsg.hidden = false;
            promoMsg.textContent = 'کد نامعتبر است. کد ZYVEN10 را امتحان کنید.';
          }
        }
        saveCart();
      });
    }

    // Drawer Telegram quick order
    const drawerTgBtn = document.getElementById('drawer-telegram-btn');
    if (drawerTgBtn) {
      drawerTgBtn.addEventListener('click', function () {
        if (cart.length === 0) return;
        const subtotal = getCartSubtotal();
        const discount = getDiscount(subtotal);
        const order = {
          id: 'ZYV-' + Math.floor(10000 + Math.random() * 89999),
          items: cart.slice(),
          discount: discount,
          shipping: 0,
          total: Math.max(0, subtotal - discount),
        };
        const msg = buildOrderTelegramMessage(order);
        copyText(msg);
        window.open(buildTelegramUrl(msg), '_blank', 'noopener,noreferrer');
        showToast('پیام سفارش کپی شد و در تلگرام باز گردید.');
      });
    }

    // Auth Modal tabs & form
    const loginTab = document.getElementById('auth-tab-login');
    const regTab = document.getElementById('auth-tab-register');
    const regFields = document.getElementById('auth-register-fields');
    const authSubmit = document.getElementById('auth-submit-btn');
    const authForm = document.getElementById('auth-form');
    const authErr = document.getElementById('auth-feedback');
    let authMode = 'login';

    function setAuthMode(mode) {
      authMode = mode;
      const isReg = mode === 'register';
      if (regFields) regFields.hidden = !isReg;
      if (authSubmit) authSubmit.textContent = isReg ? 'ساخت حساب کاربری' : 'ورود به حساب';
      if (loginTab) loginTab.classList.toggle('is-active', !isReg);
      if (regTab) regTab.classList.toggle('is-active', isReg);
      if (authErr) authErr.hidden = true;
    }

    if (loginTab) loginTab.addEventListener('click', function () { setAuthMode('login'); });
    if (regTab) regTab.addEventListener('click', function () { setAuthMode('register'); });

    if (authForm) {
      authForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const mobile = (document.getElementById('auth-mobile')?.value || '').trim();
        const pass = (document.getElementById('auth-password')?.value || '').trim();
        if (!mobile || !pass) {
          if (authErr) {
            authErr.hidden = false;
            authErr.textContent = 'شماره موبایل و رمز عبور الزامی است.';
          }
          return;
        }
        const firstName = (document.getElementById('auth-firstname')?.value || '').trim();
        const city = (document.getElementById('auth-city')?.value || '').trim();
        user = { mobile: mobile, firstName: firstName, city: city };
        writeStorage(STORAGE_USER, user);
        updateAccountUI();
        showToast(authMode === 'register' ? 'حساب کاربری با موفقیت ساخته شد.' : 'با موفقیت وارد شدید.');
        closeAuthModal();
      });
    }

    // Newsletter form
    const nlForm = document.getElementById('newsletter-form');
    const nlInput = document.getElementById('newsletter-email');
    const nlFeedback = document.getElementById('newsletter-feedback');
    if (nlForm && nlInput && nlFeedback) {
      nlForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = nlInput.value.trim();
        if (!email || email.indexOf('@') === -1) {
          nlFeedback.hidden = false;
          nlFeedback.textContent = 'لطفاً یک ایمیل معتبر وارد کنید.';
          return;
        }
        nlFeedback.hidden = false;
        nlFeedback.textContent = 'به ZYVEN خوش آمدید. کد تخفیف شما: ZYVEN10';
        nlInput.value = '';
      });
    }

    // Direct add buttons anywhere
    document.querySelectorAll('[data-direct-add]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-direct-add');
        addToCart({ productId: id, qty: 1 }, true);
      });
    });

    // Escape closes modals
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeAuthModal();
        if (qvModal) qvModal.hidden = true;
      }
    });

    updateCartUI();
    updateAccountUI();
  }

  // ---------- Scroll Reveal Observer ----------
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-up');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach(function (el) { io.observe(el); });
  }

  // ---------- Hero Particle Canvas (Zero External Dependency) ----------
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.parentElement.clientWidth || window.innerWidth;
      h = canvas.parentElement.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    for (let i = 0; i < 95; i += 1) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.9 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.22,
        a: Math.random() * 0.5 + 0.2,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(function (p) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96, 165, 250, ' + p.a + ')';
        ctx.fill();
      });
      if (!reduced) requestAnimationFrame(draw);
    }
    draw();
  }

  // ---------- Scroll 360° Reveal & Lifestyle Parallax ----------
  function initScrollMotion() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const revealSection = document.getElementById('reveal');
    const revealImg = document.getElementById('reveal-headphone-img');
    const degreeTag = document.getElementById('reveal-degree-tag');
    const lifeSection = document.getElementById('lifestyle');
    const lifeImg = document.getElementById('lifestyle-parallax-img');

    function onScroll() {
      const vh = window.innerHeight;
      if (revealSection && revealImg) {
        const rect = revealSection.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const deg = Math.round(prog * 360);
        revealImg.style.transform = 'rotateY(' + deg + 'deg)';
        if (degreeTag) degreeTag.textContent = toFaDigits(String(deg).padStart(3, '0')) + '°';
      }
      if (lifeSection && lifeImg) {
        const rect = lifeSection.getBoundingClientRect();
        const prog = (vh - rect.top) / (vh + rect.height);
        const y = (prog - 0.5) * -42;
        lifeImg.style.transform = 'translate3d(0, ' + y.toFixed(1) + 'px, 0) scale(1.06)';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Render Reusable Product Card ----------
  function createProductCardHTML(product, mode) {
    const activeFin = product.finishes[0];
    const mediaHTML = product.isCustomDock
      ? window.ZYVEN_DOCK_SVG
      : '<img src="' + (activeFin.image || product.image) + '" alt="' + product.name + '" class="hero-headphone-cutout js-card-img" />';

    const swatchesHTML = product.finishes
      .map(function (fin, idx) {
        return (
          '<button type="button" class="swatch ' + fin.swatch + (idx === 0 ? ' is-active' : '') +
          '" aria-label="' + fin.label + '" data-finish-label="' + fin.label +
          '" data-finish-img="' + (fin.image || '') + '"></button>'
        );
      })
      .join('');

    return (
      '<article class="product-card glass-panel" data-product-id="' + product.id +
      '" data-cat="' + product.category + '" data-price="' + product.price +
      '" data-name="' + product.name + ' ' + product.kicker + ' ' + product.shortDesc + '">' +
      '<div style="display:flex;flex-direction:column;gap:14px;">' +
      '<div class="product-media">' + mediaHTML +
      (product.tag ? '<span class="product-tag">' + product.tag + '</span>' : '') +
      '<span class="product-hover-cta">' + (mode === 'catalog' ? 'مشاهده جزئیات ←' : 'نمایش سریع ←') + '</span>' +
      '</div>' +
      '<div class="product-head">' +
      '<h3 class="product-title ltr-inline">' + product.name + '</h3>' +
      '<span class="product-price tabular-nums">' + formatToman(product.price) + '</span>' +
      '</div>' +
      '<div class="product-meta">' +
      '<span class="text-tertiary tabular-nums">★ ' + product.rating + ' (' + product.reviewsCount + ')</span>' +
      '<span class="text-primary font-mono">' + product.sku + '</span>' +
      '</div>' +
      '<p class="body-md">' + product.shortDesc + '</p>' +
      '</div>' +
      '<div class="product-footer">' +
      '<span class="text-muted">رنگ: <strong class="js-selected-finish" style="color:var(--text);">' + activeFin.label + '</strong></span>' +
      '<div class="swatch-group">' + swatchesHTML + '</div>' +
      '</div></article>'
    );
  }

  function bindProductCards(container, mode) {
    if (!container) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.querySelectorAll('.product-card').forEach(function (card) {
      const id = card.getAttribute('data-product-id');
      const finishText = card.querySelector('.js-selected-finish');
      const imgEl = card.querySelector('.js-card-img');

      card.querySelectorAll('.swatch').forEach(function (sw) {
        sw.addEventListener('click', function (e) {
          e.stopPropagation();
          card.querySelectorAll('.swatch').forEach(function (o) {
            o.classList.toggle('is-active', o === sw);
          });
          if (finishText) finishText.textContent = sw.getAttribute('data-finish-label');
          const newImg = sw.getAttribute('data-finish-img');
          if (imgEl && newImg) imgEl.src = newImg;
        });
      });

      if (!reduced) {
        card.addEventListener('mousemove', function (e) {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform =
            'perspective(900px) rotateY(' + (x * 6).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg) translateY(-5px)';
        });
        card.addEventListener('mouseleave', function () {
          card.style.transform = '';
        });
      }

      card.addEventListener('click', function () {
        const chosenFinish = finishText ? finishText.textContent : '';
        if (mode === 'catalog' && typeof window.__zyvenLoadProduct === 'function') {
          window.__zyvenLoadProduct(id, chosenFinish);
          const sec = document.getElementById('product-detail');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          openQuickView(id, chosenFinish);
        }
      });
    });
  }

  // ---------- Home Page Init ----------
  function initHomePage() {
    const grid = document.getElementById('featured-products-grid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.slice(0, 3)
      .map(function (p) { return createProductCardHTML(p, 'home'); })
      .join('');
    bindProductCards(grid, 'home');
  }

  // ---------- Products Catalog & Detail Init ----------
  function initProductsPage() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    grid.innerHTML = PRODUCTS.map(function (p) {
      return createProductCardHTML(p, 'catalog');
    }).join('');
    bindProductCards(grid, 'catalog');

    // Filter, search, sort
    let activeCat = 'all';
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const emptyState = document.getElementById('catalog-empty');
    const cards = Array.from(grid.querySelectorAll('.product-card'));

    function applyFilter() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let shown = 0;
      cards.forEach(function (card) {
        const matchCat = activeCat === 'all' || card.getAttribute('data-cat') === activeCat;
        const matchQ = !q || (card.getAttribute('data-name') || '').toLowerCase().indexOf(q) !== -1;
        const visible = matchCat && matchQ;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      if (emptyState) emptyState.hidden = shown > 0;
    }

    document.querySelectorAll('.filter-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeCat = tab.getAttribute('data-filter');
        document.querySelectorAll('.filter-tab').forEach(function (o) {
          o.classList.toggle('is-active', o === tab);
        });
        applyFilter();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilter);
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        const mode = sortSelect.value;
        const sorted = cards.slice().sort(function (a, b) {
          const pa = Number(a.getAttribute('data-price'));
          const pb = Number(b.getAttribute('data-price'));
          if (mode === 'price-asc') return pa - pb;
          if (mode === 'price-desc') return pb - pa;
          return 0;
        });
        sorted.forEach(function (c) { grid.appendChild(c); });
      });
    }

    // Product Detail Configurator
    let currentProduct = PRODUCTS[0];
    let selectedFinish = currentProduct.finishes[0];
    let selectedEdition = currentProduct.editions[0];
    let qty = 1;

    function updatePdpTotal() {
      const btn = document.getElementById('pdp-add-btn');
      const priceEl = document.getElementById('pdp-price');
      const tgBtn = document.getElementById('pdp-tg-btn');
      const qtyEl = document.getElementById('pdp-qty');
      if (qtyEl) qtyEl.textContent = toFaDigits(qty);
      if (priceEl) priceEl.textContent = formatToman(selectedEdition.price);
      if (btn) btn.textContent = 'افزودن به سبد — ' + formatToman(selectedEdition.price * qty);
      if (tgBtn) {
        const msg = buildOrderTelegramMessage({
          id: 'ZYV-DIRECT',
          items: [
            {
              name: currentProduct.name,
              finish: selectedFinish.label,
              edition: selectedEdition.name,
              qty: qty,
              price: selectedEdition.price,
            },
          ],
          discount: 0,
          shipping: 0,
          total: selectedEdition.price * qty,
        });
        tgBtn.setAttribute('href', buildTelegramUrl(msg));
      }
    }

    function setMainVisual(item) {
      const stage = document.getElementById('pdp-main-visual');
      if (!stage) return;
      if (item.kind === 'dock') stage.innerHTML = window.ZYVEN_DOCK_SVG;
      else if (item.kind === 'exploded') stage.innerHTML = window.ZYVEN_EXPLODED_SVG;
      else {
        stage.innerHTML =
          '<img src="' + item.image + '" alt="' + currentProduct.name + '" class="hero-headphone-cutout" />';
      }
    }

    function renderProductDetail(productId, preferredFinish) {
      currentProduct = findProduct(productId);
      selectedFinish =
        currentProduct.finishes.find(function (f) { return f.label === preferredFinish; }) ||
        currentProduct.finishes[0];
      selectedEdition = currentProduct.editions[0];
      qty = 1;

      const crumb = document.getElementById('pdp-breadcrumb-name');
      const kicker = document.getElementById('pdp-kicker');
      const rating = document.getElementById('pdp-rating');
      const title = document.getElementById('pdp-title');
      const desc = document.getElementById('pdp-desc');
      const finishLbl = document.getElementById('pdp-finish-label');
      const tag = document.getElementById('pdp-stage-tag');

      if (crumb) crumb.textContent = currentProduct.name;
      if (kicker) kicker.textContent = currentProduct.sku + ' · ' + currentProduct.kicker;
      if (rating) rating.textContent = '★ ' + currentProduct.rating + ' (' + currentProduct.reviewsCount + ' دیدگاه)';
      if (title) title.textContent = currentProduct.name;
      if (desc) desc.textContent = currentProduct.longDesc;
      if (finishLbl) finishLbl.textContent = selectedFinish.label;
      if (tag) tag.textContent = (currentProduct.tag ? currentProduct.tag + ' · ' : '') + 'موجود';

      // Main gallery + thumbs
      const firstVisual = currentProduct.gallery[0];
      setMainVisual(
        selectedFinish.image ? { image: selectedFinish.image } : firstVisual,
      );

      const thumbsWrap = document.getElementById('pdp-thumbs');
      if (thumbsWrap) {
        thumbsWrap.innerHTML = currentProduct.gallery
          .map(function (g, idx) {
            const inner = g.kind === 'dock'
              ? window.ZYVEN_DOCK_SVG
              : g.kind === 'exploded'
                ? window.ZYVEN_EXPLODED_SVG
                : '<img src="' + g.image + '" alt="' + g.label + '" />';
            return (
              '<button type="button" class="pdp-thumb' + (idx === 0 ? ' is-active' : '') +
              '" data-thumb-idx="' + idx + '" aria-label="' + g.label + '">' + inner + '</button>'
            );
          })
          .join('');
        thumbsWrap.querySelectorAll('.pdp-thumb').forEach(function (t) {
          t.addEventListener('click', function () {
            const idx = Number(t.getAttribute('data-thumb-idx'));
            setMainVisual(currentProduct.gallery[idx]);
            thumbsWrap.querySelectorAll('.pdp-thumb').forEach(function (o) {
              o.classList.toggle('is-active', o === t);
            });
          });
        });
      }

      // Finishes
      const finWrap = document.getElementById('pdp-finishes');
      if (finWrap) {
        finWrap.innerHTML = currentProduct.finishes
          .map(function (fin) {
            const act = fin.label === selectedFinish.label;
            return (
              '<button type="button" class="swatch swatch-lg ' + fin.swatch + (act ? ' is-active' : '') +
              '" aria-label="' + fin.label + '" data-fin="' + fin.label + '"></button>'
            );
          })
          .join('');
        finWrap.querySelectorAll('[data-fin]').forEach(function (sw) {
          sw.addEventListener('click', function () {
            const lbl = sw.getAttribute('data-fin');
            selectedFinish = currentProduct.finishes.find(function (f) { return f.label === lbl; }) || currentProduct.finishes[0];
            if (finishLbl) finishLbl.textContent = selectedFinish.label;
            if (selectedFinish.image) setMainVisual({ image: selectedFinish.image });
            finWrap.querySelectorAll('[data-fin]').forEach(function (o) {
              o.classList.toggle('is-active', o === sw);
            });
            updatePdpTotal();
          });
        });
      }

      // Editions
      const edWrap = document.getElementById('pdp-editions');
      if (edWrap) {
        edWrap.innerHTML = currentProduct.editions
          .map(function (ed, idx) {
            return (
              '<button type="button" class="edition-card' + (idx === 0 ? ' is-active' : '') + '" data-ed-idx="' + idx + '">' +
              '<div><div style="font-size:14px;font-weight:600;color:var(--text);">' + ed.name + '</div>' +
              '<div class="text-sm text-muted">' + ed.desc + '</div></div>' +
              '<span class="title-lg tabular-nums" style="white-space:nowrap;">' + formatToman(ed.price) + '</span>' +
              '</button>'
            );
          })
          .join('');
        edWrap.querySelectorAll('[data-ed-idx]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-ed-idx'));
            selectedEdition = currentProduct.editions[idx];
            edWrap.querySelectorAll('[data-ed-idx]').forEach(function (o) {
              o.classList.toggle('is-active', o === btn);
            });
            updatePdpTotal();
          });
        });
      }

      // Tabs content
      const specsWrap = document.getElementById('pdp-tab-specs');
      const boxWrap = document.getElementById('pdp-tab-box');
      const revWrap = document.getElementById('pdp-tab-reviews');
      if (specsWrap) {
        specsWrap.innerHTML = currentProduct.specs
          .map(function (s) {
            return '<div class="hairline-row"><span class="kicker">' + s.label + '</span><span style="font-size:15px;">' + s.value + '</span></div>';
          })
          .join('');
      }
      if (boxWrap) {
        boxWrap.innerHTML = currentProduct.inBox
          .map(function (b) {
            return '<div class="hairline-row"><span style="font-size:15px;">' + b.item + '</span><span class="kicker tabular-nums">' + b.qty + '</span></div>';
          })
          .join('');
      }
      if (revWrap) {
        revWrap.innerHTML = currentProduct.reviews
          .map(function (r) {
            return (
              '<article class="review-card glass-panel">' +
              '<span class="text-sm text-tertiary">★★★★★ · خریدار تاییدشده</span>' +
              '<h3 class="title-lg">' + r.title + '</h3>' +
              '<p class="body-md">' + r.body + '</p>' +
              '<span class="text-sm text-muted">' + r.author + '</span></article>'
            );
          })
          .join('');
      }

      updatePdpTotal();
    }

    // Expose for card click
    window.__zyvenLoadProduct = renderProductDetail;

    // Qty & Add controls
    const decBtn = document.getElementById('pdp-qty-dec');
    const incBtn = document.getElementById('pdp-qty-inc');
    const addBtn = document.getElementById('pdp-add-btn');
    if (decBtn) decBtn.addEventListener('click', function () { if (qty > 1) { qty -= 1; updatePdpTotal(); } });
    if (incBtn) incBtn.addEventListener('click', function () { qty += 1; updatePdpTotal(); });
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        addToCart({
          productId: currentProduct.id,
          finish: selectedFinish.label,
          edition: selectedEdition.name,
          price: selectedEdition.price,
          image: selectedFinish.image || currentProduct.image,
          qty: qty,
        }, true);
      });
    }

    // 3D tilt on PDP main stage
    const stageEl = document.getElementById('pdp-stage');
    if (stageEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stageEl.addEventListener('pointermove', function (e) {
        const r = stageEl.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -9;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 11;
        stageEl.style.transform = 'perspective(1200px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
      stageEl.addEventListener('pointerleave', function () {
        stageEl.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      });
    }

    // Specs / Box / Reviews Tabs
    document.querySelectorAll('[data-pdp-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.getAttribute('data-pdp-tab');
        document.querySelectorAll('[data-pdp-tab]').forEach(function (o) {
          o.classList.toggle('is-active', o === tab);
        });
        ['specs', 'box', 'reviews'].forEach(function (k) {
          const panel = document.getElementById('pdp-tab-' + k);
          if (panel) panel.hidden = k !== target;
        });
      });
    });

    // Load initial product from ?id=... query param
    const params = new URLSearchParams(window.location.search);
    renderProductDetail(params.get('id') || 'zyven-one');
  }

  // ---------- Contact / Support / Telegram Checkout Init ----------
  function initContactPage() {
    const tabBtns = document.querySelectorAll('[data-contact-tab]');
    if (!tabBtns.length) return;

    function switchTab(target) {
      tabBtns.forEach(function (b) {
        const active = b.getAttribute('data-contact-tab') === target;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      ['order', 'track', 'rma', 'faq'].forEach(function (k) {
        const p = document.getElementById('panel-' + k);
        if (p) p.hidden = k !== target;
      });
    }

    tabBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        switchTab(b.getAttribute('data-contact-tab'));
      });
    });

    // Check URL hash or ?tab=
    const params = new URLSearchParams(window.location.search);
    const initialTab = params.get('tab');
    if (initialTab && ['order', 'track', 'rma', 'faq'].indexOf(initialTab) !== -1) {
      switchTab(initialTab);
    }

    // Checkout / Telegram order summary sync
    let shipCost = 0;

    function getEffectiveItems() {
      if (cart.length > 0) return cart;
      const p = PRODUCTS[0];
      return [{
        productId: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        finish: p.finishes[0].label,
        edition: p.editions[0].name,
        qty: 1,
      }];
    }

    function syncSummary() {
      const items = getEffectiveItems();
      const wrap = document.getElementById('chk-summary-items');
      const subEl = document.getElementById('chk-subtotal');
      const discRow = document.getElementById('chk-discount-row');
      const discEl = document.getElementById('chk-discount');
      const shipEl = document.getElementById('chk-ship-val');
      const totalEl = document.getElementById('chk-grand-total');
      const submitBtn = document.getElementById('chk-tg-submit');

      const subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      const discount = getDiscount(subtotal);
      const grand = Math.max(0, subtotal - discount + shipCost);

      if (wrap) {
        wrap.innerHTML = items
          .map(function (i) {
            return (
              '<div class="cart-item">' +
              renderProductThumb(i, i.isCustomDock ? 'dock-thumb' : '') +
              '<div class="cart-item-info">' +
              '<div class="cart-item-top"><span class="ltr-inline">' + i.name + '</span>' +
              '<span class="tabular-nums">' + formatToman(i.price * i.qty) + '</span></div>' +
              '<p class="text-sm text-muted" style="margin-top:4px;">' + i.finish + ' · ' + i.edition + ' · تعداد ' + toFaDigits(i.qty) + '</p>' +
              '</div></div>'
            );
          })
          .join('');
      }
      if (subEl) subEl.textContent = formatToman(subtotal);
      if (discRow && discEl) {
        discRow.hidden = discount === 0;
        discEl.textContent = '-' + formatToman(discount);
      }
      if (shipEl) shipEl.textContent = shipCost === 0 ? 'رایگان' : formatToman(shipCost);
      if (totalEl) totalEl.textContent = formatToman(grand);
      if (submitBtn) submitBtn.textContent = 'ثبت سفارش و ارسال به تلگرام — ' + formatToman(grand);
    }

    window.__zyvenSyncCheckout = syncSummary;

    document.querySelectorAll('input[name="chk-ship"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        shipCost = Number(radio.value || 0);
        document.querySelectorAll('.radio-card').forEach(function (lbl) {
          lbl.classList.toggle('is-active', lbl.contains(radio));
        });
        syncSummary();
      });
    });

    const promoBtn = document.getElementById('chk-promo-btn');
    const promoInput = document.getElementById('chk-promo-code');
    const promoMsg = document.getElementById('chk-promo-msg');
    if (promoBtn && promoInput) {
      promoBtn.addEventListener('click', function () {
        const code = promoInput.value.trim().toUpperCase();
        if (code === CFG.promoCode) {
          promoActive = true;
          if (promoMsg) {
            promoMsg.hidden = false;
            promoMsg.textContent = 'کد تخفیف ZYVEN10 با موفقیت اعمال شد (۱۰٪ تخفیف).';
          }
        } else {
          promoActive = false;
          if (promoMsg) {
            promoMsg.hidden = false;
            promoMsg.textContent = 'کد نامعتبر است. از ZYVEN10 استفاده کنید.';
          }
        }
        saveCart();
      });
    }

    // Checkout form submit -> save order + open Telegram
    const chkForm = document.getElementById('telegram-order-form');
    const chkErr = document.getElementById('chk-err');
    const chkGrid = document.getElementById('checkout-form-grid');
    const confirmView = document.getElementById('order-confirmed-view');

    if (chkForm) {
      chkForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = (document.getElementById('chk-name')?.value || '').trim();
        const phone = (document.getElementById('chk-phone')?.value || '').trim();
        const city = (document.getElementById('chk-city')?.value || '').trim();
        const address = (document.getElementById('chk-address')?.value || '').trim();
        const postalCode = (document.getElementById('chk-zip')?.value || '').trim();
        const note = (document.getElementById('chk-note')?.value || '').trim();

        if (!name || !phone || !address) {
          if (chkErr) chkErr.hidden = false;
          return;
        }
        if (chkErr) chkErr.hidden = true;

        const items = getEffectiveItems().slice();
        const subtotal = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
        const discount = getDiscount(subtotal);
        const total = Math.max(0, subtotal - discount + shipCost);
        const orderId = 'ZYV-' + Math.floor(10000 + Math.random() * 89999);

        const newOrder = {
          id: orderId,
          customerName: name,
          phone: phone,
          city: city || 'تهران',
          address: address,
          postalCode: postalCode,
          note: note,
          items: items,
          discount: discount,
          shipping: shipCost,
          total: total,
          status: 'در صف پردازش و هماهنگی تلگرام',
          eta: shipCost > 0 ? 'تحویل تخمینی: فردا' : 'تحویل تخمینی: ۲ روز کاری',
          steps: [
            { title: '۱. ثبت سفارش', detail: 'همین الان', state: 'active' },
            { title: '۲. تایید در تلگرام', detail: 'در انتظار پیام', state: 'pending' },
            { title: '۳. ارسال اکسپرس', detail: 'زمان‌بندی نشده', state: 'pending' },
            { title: '۴. تحویل نهایی', detail: 'در انتظار', state: 'pending' },
          ],
        };

        orders.unshift(newOrder);
        writeStorage(STORAGE_ORDERS, orders);

        const message = buildOrderTelegramMessage(newOrder);
        const tgUrl = buildTelegramUrl(message);
        copyText(message);

        // Clear cart if real items were checked out
        if (cart.length > 0) {
          cart = [];
          promoActive = false;
          saveCart();
        }

        if (chkGrid) chkGrid.hidden = true;
        if (confirmView) confirmView.hidden = false;
        const confId = document.getElementById('conf-id');
        const confMsg = document.getElementById('conf-msg');
        const confTgLink = document.getElementById('conf-tg-link');
        const confCopyBtn = document.getElementById('conf-copy-btn');
        const confTrackBtn = document.getElementById('conf-track-btn');

        if (confId) confId.textContent = 'سفارش #' + orderId;
        if (confMsg) {
          confMsg.textContent =
            'سفارش شما به نام ' + name + ' به مبلغ ' + formatToman(total) +
            ' ثبت شد. متن سفارش کپی شده و آماده ارسال در تلگرام است.';
        }
        if (confTgLink) confTgLink.setAttribute('href', tgUrl);
        if (confCopyBtn) {
          confCopyBtn.onclick = function () {
            copyText(message);
            showToast('متن سفارش در حافظه کپی شد.');
          };
        }
        if (confTrackBtn) {
          confTrackBtn.onclick = function () {
            const input = document.getElementById('track-input');
            if (input) input.value = orderId;
            renderTracking(orderId);
            switchTab('track');
          };
        }

        window.open(tgUrl, '_blank', 'noopener,noreferrer');
        showToast('سفارش ثبت شد و صفحه تلگرام باز گردید.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    syncSummary();

    // Tracking tab
    function renderTracking(id) {
      const target = (id || 'ZYV-84920').trim().toUpperCase();
      const found = orders.find(function (o) {
        return o.id.toUpperCase() === target;
      });
      const titleEl = document.getElementById('track-order-title');
      const etaEl = document.getElementById('track-order-eta');
      const stepsEl = document.getElementById('track-timeline');
      const metaEl = document.getElementById('track-order-meta');

      if (!found) {
        if (titleEl) titleEl.textContent = 'سفارش #' + target + ' پیدا نشد';
        if (etaEl) etaEl.textContent = 'کد نمونه: ZYV-84920';
        if (stepsEl) stepsEl.innerHTML = '';
        if (metaEl) metaEl.textContent = 'لطفاً شماره سفارش را بررسی کنید یا از کد نمونه ZYV-84920 استفاده نمایید.';
        return;
      }

      if (titleEl) titleEl.textContent = 'سفارش #' + found.id + ' · ' + found.status;
      if (etaEl) etaEl.textContent = found.eta;
      if (metaEl) {
        metaEl.textContent =
          'تحویل‌گیرنده: ' + found.customerName + ' · مبلغ کل: ' + formatToman(found.total);
      }
      if (stepsEl) {
        stepsEl.innerHTML = found.steps
          .map(function (s) {
            const cls = s.state === 'active' ? 'is-active' : s.state === 'done' ? 'is-done' : '';
            const titleColor = s.state === 'pending' ? 'var(--text-muted)' : 'var(--primary)';
            return (
              '<div class="timeline-step ' + cls + '">' +
              '<span style="font-size:12px;font-weight:600;color:' + titleColor + ';">' + s.title + '</span>' +
              '<span class="text-sm text-muted">' + s.detail + '</span></div>'
            );
          })
          .join('');
      }
    }

    const trackForm = document.getElementById('track-form');
    const trackInput = document.getElementById('track-input');
    if (trackForm && trackInput) {
      trackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        renderTracking(trackInput.value);
      });
    }
    renderTracking(params.get('order') || 'ZYV-84920');

    // RMA form
    document.querySelectorAll('[data-rma-type]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-rma-type]').forEach(function (o) {
          o.classList.toggle('is-active', o === b);
        });
      });
    });

    const rmaForm = document.getElementById('rma-form');
    const rmaFeedback = document.getElementById('rma-feedback');
    if (rmaForm && rmaFeedback) {
      rmaForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const rmaId = 'ZYV-RMA-' + Math.floor(100 + Math.random() * 899);
        rmaFeedback.hidden = false;
        rmaFeedback.textContent =
          'درخواست #' + rmaId + ' با موفقیت ثبت شد. برچسب ارسال رایگان به ایمیل شما ارسال می‌شود.';
        showToast('درخواست گارانتی ثبت شد.');
      });
    }

    // FAQ accordion
    const faqWrap = document.getElementById('faq-list');
    if (faqWrap) {
      faqWrap.innerHTML = FAQS.map(function (item, idx) {
        return (
          '<button type="button" class="faq-item glass-panel' + (idx === 0 ? ' is-open' : '') + '">' +
          '<div class="faq-head">' +
          '<span class="title-lg">' + item.q + '</span>' +
          '<svg class="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
          '</div>' +
          '<p class="body-md faq-ans"' + (idx === 0 ? '' : ' hidden') + '>' + item.a + '</p>' +
          '</button>'
        );
      }).join('');

      faqWrap.querySelectorAll('.faq-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const ans = btn.querySelector('.faq-ans');
          const willOpen = ans.hidden;
          ans.hidden = !willOpen;
          btn.classList.toggle('is-open', willOpen);
        });
      });
    }
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', function () {
    bindGlobalChrome();
    initScrollReveal();
    initHeroCanvas();
    initScrollMotion();
    initHomePage();
    initProductsPage();
    initContactPage();
  });
})();
