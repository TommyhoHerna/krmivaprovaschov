/* ═══════════════════════════════════════════════════
   KRMIVA PRO VASCHOV — Main JS
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── Products Data ── */
const PRODUCTS = [
  {
    id: 1, name: 'Brit Premium Adult Large', cat: 'dogs', weight: '15 kg',
    price: 799, originalPrice: 999, badge: 'sale', badgeLabel: '-20%',
    emoji: '🥩', stars: 4.9, reviews: 214, inStock: true,
    catLabel: 'Psi — Granule'
  },
  {
    id: 2, name: 'Hill\'s Science Plan Kitten', cat: 'cats', weight: '1.5 kg',
    price: 389, originalPrice: null, badge: 'new', badgeLabel: 'Novinka',
    emoji: '🐟', stars: 4.8, reviews: 87, inStock: true,
    catLabel: 'Kočky — Granule'
  },
  {
    id: 3, name: 'Royal Canin Mini Adult', cat: 'dogs', weight: '2 kg',
    price: 479, originalPrice: null, badge: 'pop', badgeLabel: 'Oblíbené',
    emoji: '🦴', stars: 4.7, reviews: 162, inStock: true,
    catLabel: 'Psi — Granule'
  },
  {
    id: 4, name: 'Versele-Laga Complete Parrot', cat: 'birds', weight: '1 kg',
    price: 189, originalPrice: 229, badge: 'sale', badgeLabel: '-17%',
    emoji: '🌰', stars: 4.6, reviews: 53, inStock: true,
    catLabel: 'Ptáci — Semena'
  },
  {
    id: 5, name: 'Selective Adult Rabbit', cat: 'birds', weight: '1.5 kg',
    price: 259, originalPrice: null, badge: null, badgeLabel: null,
    emoji: '🥕', stars: 4.8, reviews: 41, inStock: true,
    catLabel: 'Hlodavci — Granule'
  },
  {
    id: 6, name: 'Brit Care Dog Salmon&Potato', cat: 'dogs', weight: '12 kg',
    price: 1249, originalPrice: 1499, badge: 'sale', badgeLabel: '-17%',
    emoji: '🐟', stars: 4.9, reviews: 178, inStock: true,
    catLabel: 'Psi — Bezobilné'
  },
  {
    id: 7, name: 'Whiskas Adult Ocean Fish', cat: 'cats', weight: '12× 85g',
    price: 289, originalPrice: null, badge: null, badgeLabel: null,
    emoji: '🐠', stars: 4.5, reviews: 246, inStock: true,
    catLabel: 'Kočky — Kapsičky'
  },
  {
    id: 8, name: 'Josera SensiPlus Adult', cat: 'dogs', weight: '4.5 kg',
    price: 789, originalPrice: null, badge: 'new', badgeLabel: 'Novinka',
    emoji: '🌾', stars: 4.7, reviews: 39, inStock: true,
    catLabel: 'Psi — Sensitiv'
  },
  {
    id: 9, name: 'Ontario Adult Herring', cat: 'cats', weight: '2 kg',
    price: 449, originalPrice: 519, badge: 'sale', badgeLabel: '-13%',
    emoji: '🐟', stars: 4.6, reviews: 71, inStock: true,
    catLabel: 'Kočky — Granule'
  },
  {
    id: 10, name: 'Tetra Goldfish Weekend', cat: 'cats', weight: '100 g',
    price: 89, originalPrice: null, badge: null, badgeLabel: null,
    emoji: '🐡', stars: 4.4, reviews: 33, inStock: true,
    catLabel: 'Ryby — Krmení'
  },
  {
    id: 11, name: 'Mifuma Geflügel Starter', cat: 'farm', weight: '10 kg',
    price: 349, originalPrice: null, badge: null, badgeLabel: null,
    emoji: '🐓', stars: 4.7, reviews: 58, inStock: true,
    catLabel: 'Drůbež — Startér'
  },
  {
    id: 12, name: 'Pedigree Adult Beef & Veg', cat: 'dogs', weight: '3 kg',
    price: 299, originalPrice: 359, badge: 'sale', badgeLabel: '-17%',
    emoji: '🥩', stars: 4.3, reviews: 305, inStock: true,
    catLabel: 'Psi — Granule'
  },
];

/* ── Cart State ── */
let cart = JSON.parse(localStorage.getItem('kpv-cart') || '[]');

/* ── Save Cart ── */
function saveCart() {
  localStorage.setItem('kpv-cart', JSON.stringify(cart));
}

/* ── Format Price ── */
function fmt(n) { return n.toLocaleString('cs-CZ') + ' Kč'; }

/* ── Stars ── */
function renderStars(r) {
  const full = Math.floor(r);
  const half = r % 1 >= .5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

/* ═══ PRODUCT GRID ═══ */
function renderProducts(filter = 'all') {
  const grid = document.getElementById('prodGrid');
  if (!grid) return;

  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => {
    if (filter === 'sale') return !!p.originalPrice;
    if (filter === 'dogs') return p.cat === 'dogs';
    if (filter === 'cats') return p.cat === 'cats';
    if (filter === 'birds') return p.cat === 'birds';
    if (filter === 'farm') return p.cat === 'farm';
    return true;
  });

  grid.innerHTML = list.map(p => `
    <div class="prod-card" data-id="${p.id}" data-cat="${p.cat}">
      <div class="prod-img" style="background:${prodBg(p.cat)}">
        <div class="prod-img-inner">${p.emoji}</div>
        ${p.badge ? `<span class="prod-badge badge-${p.badge}">${p.badgeLabel}</span>` : ''}
        <button class="prod-wish" data-id="${p.id}" aria-label="Přidat do oblíbených">
          <i class="far fa-heart"></i>
        </button>
      </div>
      <div class="prod-body">
        <div class="prod-cat-tag">${p.catLabel}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-weight">${p.weight}</div>
        <div class="prod-stars">
          <span class="stars">${renderStars(p.stars)}</span>
          <small>(${p.reviews})</small>
        </div>
        <div class="prod-foot">
          <div class="prod-price">
            <strong>${fmt(p.price)}</strong>
            ${p.originalPrice ? `<del>${fmt(p.originalPrice)}</del>` : ''}
          </div>
          <button class="add-cart" data-id="${p.id}" aria-label="Přidat do košíku">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  /* Bind events on fresh cards */
  grid.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = +btn.dataset.id;
      addToCart(id);
      btn.classList.add('added');
      btn.innerHTML = '<i class="fas fa-check"></i>';
      setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = '<i class="fas fa-plus"></i>';
      }, 1200);
    });
  });

  grid.querySelectorAll('.prod-wish').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('wished');
      btn.querySelector('i').className = btn.classList.contains('wished')
        ? 'fas fa-heart' : 'far fa-heart';
    });
  });
}

function prodBg(cat) {
  const m = {
    dogs: 'linear-gradient(135deg,#E8F5E9,#C8E6C9)',
    cats: 'linear-gradient(135deg,#FFF3E0,#FFE082)',
    birds: 'linear-gradient(135deg,#E3F2FD,#90CAF9)',
    farm: 'linear-gradient(135deg,#FFF8E1,#FFE082)',
    fish: 'linear-gradient(135deg,#E0F7FA,#80DEEA)',
    rabbit: 'linear-gradient(135deg,#F3E5F5,#CE93D8)',
  };
  return m[cat] || 'linear-gradient(135deg,#F5F5F5,#E0E0E0)';
}

/* ── Product Filters ── */
const filtersEl = document.getElementById('prodFilters');
if (filtersEl) {
  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('.filt');
    if (!btn) return;
    filtersEl.querySelectorAll('.filt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.f);
  });
}

/* ═══ CART ═══ */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function cartCount() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  const count = cartCount();
  badge.textContent = count;
  badge.classList.toggle('hide', count === 0);
  renderCartItems();
}

function renderCartItems() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  const totalEl = document.getElementById('cartTotal');
  const noteEl = document.getElementById('freeShipNote');

  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty-msg">
        <div class="empty-icon">🛒</div>
        <p>Košík je prázdný</p>
        <a href="#products" class="btn btn-primary" id="cartShopBtn">Začít nakupovat</a>
      </div>`;
    document.getElementById('cartShopBtn')?.addEventListener('click', closeCart);
    if (foot) foot.style.display = 'none';
    return;
  }

  body.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-img" style="background:${prodBg(p.cat)}">${p.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-weight">${p.weight}</div>
          <div class="cart-item-bottom">
            <div class="cart-qty">
              <button data-action="dec" data-id="${p.id}">−</button>
              <span>${item.qty}</span>
              <button data-action="inc" data-id="${p.id}">+</button>
            </div>
            <span class="cart-item-price">${fmt(p.price * item.qty)}</span>
          </div>
        </div>
        <button class="cart-item-del" data-action="del" data-id="${p.id}" aria-label="Odebrat">
          <i class="fas fa-times"></i>
        </button>
      </div>`;
  }).join('');

  body.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.id;
      if (btn.dataset.action === 'inc') changeQty(id, 1);
      if (btn.dataset.action === 'dec') changeQty(id, -1);
      if (btn.dataset.action === 'del') removeFromCart(id);
    });
  });

  const total = cartTotal();
  if (totalEl) totalEl.textContent = fmt(total);
  if (foot) foot.style.display = 'flex';

  const remaining = 1500 - total;
  if (noteEl) {
    noteEl.textContent = remaining > 0
      ? `Přidejte produkty za ${fmt(remaining)} a doprava bude zdarma!`
      : '✅ Dopravu máte zdarma!';
    noteEl.style.color = remaining <= 0 ? 'var(--green)' : 'var(--amber-d)';
  }
}

function openCart() {
  document.getElementById('cartSide')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSide')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cartToggle')?.addEventListener('click', openCart);
document.getElementById('cartClose')?.addEventListener('click', closeCart);
document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
document.querySelectorAll('.cart-close').forEach(b => b.addEventListener('click', closeCart));

/* ═══ HERO SLIDER ═══ */
let heroIdx = 0;
let heroTimer;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hdot');
const track = document.getElementById('heroTrack');

function goSlide(n) {
  heroIdx = (n + slides.length) % slides.length;
  if (track) track.style.transform = `translateX(-${heroIdx * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === heroIdx));
}

function startHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => goSlide(heroIdx + 1), 5000);
}

document.getElementById('heroNext')?.addEventListener('click', () => { goSlide(heroIdx + 1); startHeroTimer(); });
document.getElementById('heroPrev')?.addEventListener('click', () => { goSlide(heroIdx - 1); startHeroTimer(); });
dots.forEach(d => d.addEventListener('click', () => { goSlide(+d.dataset.i); startHeroTimer(); }));
startHeroTimer();

/* Touch swipe on hero */
(function () {
  const hero = document.getElementById('hero');
  if (!hero) return;
  let startX = 0;
  hero.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { goSlide(diff > 0 ? heroIdx + 1 : heroIdx - 1); startHeroTimer(); }
  });
}());

/* ═══ STICKY HEADER ═══ */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 80);
  document.getElementById('btt')?.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

/* ═══ MOBILE MENU ═══ */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger?.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav?.classList.toggle('mobile-open');
});

/* Accordion nav items on mobile */
document.querySelectorAll('.has-mega .nav-link, .has-drop .nav-link').forEach(link => {
  link.addEventListener('click', e => {
    if (window.innerWidth > 768) return;
    e.preventDefault();
    const item = link.closest('.nav-item');
    item.classList.toggle('mob-open');
  });
});

/* Close nav on link click (mobile) */
document.querySelectorAll('.mega a, .drop a').forEach(a => {
  a.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      nav?.classList.remove('mobile-open');
      burger?.classList.remove('open');
    }
  });
});

/* ═══ SEARCH ═══ */
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchInput?.addEventListener('input', debounce(function () {
  const q = this.value.trim().toLowerCase();
  if (!q || q.length < 2) { searchResults?.classList.remove('open'); return; }

  const hits = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.catLabel.toLowerCase().includes(q)
  ).slice(0, 5);

  if (!hits.length) { searchResults?.classList.remove('open'); return; }

  if (searchResults) {
    searchResults.innerHTML = hits.map(p => `
      <div class="search-result-item" data-id="${p.id}">
        <div class="search-result-icon" style="background:${prodBg(p.cat)};border-radius:8px;padding:4px">${p.emoji}</div>
        <div class="search-result-info">
          <b>${p.name}</b>
          <small>${p.catLabel} — ${fmt(p.price)}</small>
        </div>
      </div>`).join('');
    searchResults.classList.add('open');

    searchResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        addToCart(+item.dataset.id);
        searchResults.classList.remove('open');
        searchInput.value = '';
      });
    });
  }
}, 200));

document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrap')) {
    searchResults?.classList.remove('open');
  }
});

/* ═══ SCROLL REVEAL ═══ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ═══ NEWSLETTER ═══ */
document.getElementById('nlForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const originalText = btn.innerHTML;
  btn.innerHTML = '✅ Přihlášeno!';
  btn.disabled = true;
  btn.style.background = 'rgba(255,255,255,.3)';
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

/* ═══ BACK TO TOP ═══ */
document.getElementById('btt')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ═══ SMOOTH SCROLL for #anchors ═══ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = window.innerWidth <= 768 ? 80 : 166;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    if (window.innerWidth <= 768) {
      nav?.classList.remove('mobile-open');
      burger?.classList.remove('open');
    }
  });
});

/* ═══ DEBOUNCE UTIL ═══ */
function debounce(fn, ms) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), ms);
  };
}

/* ═══ INIT ═══ */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
});
