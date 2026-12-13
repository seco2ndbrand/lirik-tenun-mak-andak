/* =========================================================
   LIRIK TENUN MAK ANDAK - MAIN JAVASCRIPT
   (Detail Produk Modal, Keranjang Belanja, Search & Checkout WA)
   ========================================================= */

const WHATSAPP_NUMBER = '6282283866080';
const CART_STORAGE_KEY = 'lirik_tenun_cart_v1';

const PRODUCTS = [
  {
    id: 1,
    name: 'Set Kain Tenun Songket Riau Tradisional Lengkap Selendang - Kain Tenun Mamak Merah Emas (Katun)',
    category: 'Set Kain & Selendang',
    price: 1889000,
    priceFormatted: 'Rp1.889.000',
    image: 'assets/images/produk-1.jpg',
    bestseller: true,
    sizes: [],
    colors: [],
    description: 'Set lengkap kain tenun songket Riau berbahan katun lembut dengan motif tradisional khas Melayu berwarna merah emas beserta selendang serasi. Elegan untuk acara adat, pernikahan, maupun hari besar.'
  },
  {
    id: 2,
    name: 'Tanjak Melayu Riau Tenun Songket Pria Dewasa All Size - Tanjak Tenun Riau Hitam',
    category: 'Aksesoris Melayu',
    price: 245000,
    priceFormatted: 'Rp245.000',
    image: 'assets/images/produk-2.jpg',
    bestseller: true,
    sizes: ['All Size'],
    colors: ['Hitam', 'Hijau'],
    defaultColor: 'Hitam',
    description: 'Tanjak khas Melayu Riau yang dibuat menggunakan kain tenun songket dengan motif tradisional yang indah. Memiliki tampilan elegan dan mencerminkan budaya Melayu, cocok untuk acara adat, pernikahan, maupun kegiatan formal.'
  },
  {
    id: 3,
    name: 'Kain Tenun Bapak Hitam Motif Tidak Padat Songket Riau - Kain Samping Melayu Bunga Tabur Siku Awan',
    category: 'Kain Samping / Rumpak',
    price: 1333000,
    priceFormatted: 'Rp1.333.000',
    image: 'assets/images/produk-3.jpg',
    bestseller: true,
    sizes: [],
    colors: [],
    description: 'Kain samping tenun songket Riau warna hitam elegan dengan motif bunga tabur dan siku awan yang tidak padat. Nyaman dikenakan bersama baju kurung teluk belanga.'
  },
  {
    id: 4,
    name: 'Kemeja Tenun Riau Pria',
    category: 'Pakaian Tenun',
    price: 499000,
    priceFormatted: 'Rp499.000',
    image: 'assets/images/produk-4.jpg',
    bestseller: false,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Marun'],
    defaultColor: 'Marun',
    description: 'Kemeja pria berbahan tenun asli Riau dengan potongan modern yang rapi dan nyaman dipakai sepanjang hari. Memberikan sentuhan wibawa khas Melayu pada acara formal maupun semi-formal.'
  },
  {
    id: 5,
    name: 'Kain Tenun Bapak (Rumpak / Kain Samping Pria) - Tenun Khas Riau Warna Kombinasi',
    category: 'Kain Samping / Rumpak',
    price: 1850000,
    priceFormatted: 'Rp1.850.000',
    image: 'assets/images/produk-5.jpg',
    bestseller: false,
    sizes: [],
    colors: [],
    description: 'Rumpak atau kain samping tenun khas Riau dengan perpaduan warna klasik yang mewah dan detail tenunan halus hasil karya perajin lokal Pekanbaru.'
  },
  {
    id: 6,
    name: 'Kain Tenun Melayu Riau Kain Bapak Motif Bunga Cengkeh Bertali Air',
    category: 'Kain Samping / Rumpak',
    price: 1550000,
    priceFormatted: 'Rp1.550.000',
    image: 'assets/images/produk-6.jpg',
    bestseller: false,
    sizes: [],
    colors: [],
    description: 'Kain tenun pria bermotif filosofis Bunga Cengkeh Bertali Air yang melambangkan kemakmuran serta persaudaraan yang erat dalam budaya Melayu Riau.'
  },
  {
    id: 7,
    name: 'Kain Tenun Riau Kain Mamak Motif Bunga Cengkeh Bertali Air Tenun Melayu Asli',
    category: 'Set Kain & Selendang',
    price: 1650000,
    priceFormatted: 'Rp1.650.000',
    image: 'assets/images/produk-7.jpg',
    bestseller: false,
    sizes: [],
    colors: [],
    description: 'Set kain tenun perempuan (Kain Mamak) lengkap selendang asli Melayu Riau dengan motif Bunga Cengkeh Bertali Air yang anggun, ringan, dan berkilau lembut saat dikenakan.'
  },
  {
    id: 8,
    name: 'Kain Tenun Melayu Riau Kain Mamak Motif Tampuk Manggis Siku Awan',
    category: 'Set Kain & Selendang',
    price: 1750000,
    priceFormatted: 'Rp1.750.000',
    image: 'assets/images/produk-8.jpg',
    bestseller: false,
    sizes: [],
    colors: [],
    description: 'Set kain tenun songket perempuan lengkap selendang bermotif Tampuk Manggis dan Siku Awan yang melambangkan kejujuran serta keluhuran budi pekerti khas tenun Siak dan Riau.'
  },
  {
    id: 9,
    name: 'Kain Tenun Riau Kain Bapak Motif Bunga Cengkeh Pucuk Rebung Beradu',
    category: 'Set Kain & Selendang',
    price: 1690000,
    priceFormatted: 'Rp1.690.000',
    image: 'assets/images/produk-9.jpg',
    bestseller: false,
    sizes: [],
    colors: [],
    description: 'Kain tenun Melayu Riau lengkap selendang dengan kombinasi motif Bunga Cengkeh dan Pucuk Rebung Beradu yang melambangkan harapan baik, keteguhan, dan kehormatan.'
  },
  {
    id: 10,
    name: 'Tanjak Melayu Riau Tenun Songket Pria Dewasa All Size - Tanjak Tenun Riau Hijau',
    category: 'Aksesoris Melayu',
    price: 245000,
    priceFormatted: 'Rp245.000',
    image: 'assets/images/produk-10.jpg',
    bestseller: false,
    sizes: ['All Size'],
    colors: ['Hitam', 'Hijau'],
    defaultColor: 'Hijau',
    description: 'Tanjak Melayu Riau berbahan tenun songket warna hijau zamrud dengan ikatan kokoh dan rapi. Ukuran All Size dewasa yang nyaman dipakai untuk berbagai acara resmi maupun adat.'
  }
];

function normalizeCategoryKey(str) {
  const s = String(str || '').toLowerCase().trim();
  if (!s || s === 'semua' || s === 'semua produk') return 'all';
  if (s.includes('pakaian') || s.includes('kemeja') || s.includes('baju')) return 'pakaian';
  if (s.includes('set kain') || s.includes('selendang')) return 'set';
  if (s.includes('tanjak') || s.includes('aksesoris') || s.includes('aksesori')) return 'aksesoris';
  if (s.includes('kain') || s.includes('samping') || s.includes('rumpak')) return 'kain';
  return s;
}

function formatRupiah(num) {
  return 'Rp' + Number(num || 0).toLocaleString('id-ID');
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {
    // Ignore storage error
  }
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badges = document.querySelectorAll('.cart-count-badge');
  badges.forEach((badge) => {
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';
  });
}

function addItemToCart(product, selectedSize, selectedColor, qty) {
  const cart = getCart();
  const key = `${product.id}__${selectedSize || ''}__${selectedColor || ''}`;
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize || '',
      color: selectedColor || '',
      qty
    });
  }

  saveCart(cart);
  showToast('Produk ditambahkan ke keranjang');
}

function showToast(text) {
  let toast = document.getElementById('ltToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ltToast';
    toast.className = 'lt-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(window.__ltToastTimer);
  window.__ltToastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* =========================================================
   RENDER KARTU PRODUK (KLIK MEMBUKA MODAL DETAIL PRODUK)
   ========================================================= */
function createProductCardHTML(product, withBestsellerBadge = false) {
  const card = `
    <article class="product-card" data-product-id="${product.id}">
      <div>
        <div class="product-img-wrap product-clickable" data-open-product="${product.id}" title="Lihat detail ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='assets/images/produk-1.jpg'">
        </div>
        <h3 class="product-title product-clickable" data-open-product="${product.id}">${product.name}</h3>
      </div>
      <div>
        <p class="product-price">${product.priceFormatted}</p>
        <button type="button" class="btn-beli" data-open-product="${product.id}">Beli</button>
      </div>
    </article>
  `;

  if (withBestsellerBadge) {
    return `
      <div class="bestseller-slot">
        <span class="badge-terlaris">PRODUK TERLARIS</span>
        ${card}
      </div>
    `;
  }
  return card;
}

function initBestsellers() {
  const container = document.getElementById('bestsellerGrid');
  if (!container) return;
  const bestsellers = PRODUCTS.filter((p) => p.bestseller);
  container.innerHTML = bestsellers.map((item) => createProductCardHTML(item, true)).join('');
}

function initCatalog() {
  const grid = document.getElementById('catalogGrid');
  const filterButtons = document.querySelectorAll('.category-btn');
  if (!grid || !filterButtons.length) return;

  function renderCategory(rawCategory) {
    const targetKey = normalizeCategoryKey(rawCategory);
    const filtered =
      targetKey === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => normalizeCategoryKey(p.category) === targetKey);

    if (!filtered.length) {
      grid.innerHTML = `<div class="catalog-empty">Belum ada produk pada kategori ini.</div>`;
      return;
    }

    grid.innerHTML = filtered.map((item) => createProductCardHTML(item, false)).join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCategory(btn.getAttribute('data-category') || btn.textContent);
    });
  });

  const activeBtn = document.querySelector('.category-btn.active') || filterButtons[0];
  renderCategory(activeBtn ? (activeBtn.getAttribute('data-category') || activeBtn.textContent) : 'all');
}

/* =========================================================
   INJECT IKON KERANJANG & BRANDING FOOTER SEMUA HALAMAN
   ========================================================= */
function initHeaderCartIcon() {
  const headerActions = document.querySelector('.header-actions');
  const searchBtn = document.getElementById('openSearchBtn') || document.querySelector('.search-trigger');
  if (!headerActions || document.getElementById('openCartBtn')) return;

  const cartBtn = document.createElement('button');
  cartBtn.type = 'button';
  cartBtn.id = 'openCartBtn';
  cartBtn.className = 'cart-trigger';
  cartBtn.setAttribute('aria-label', 'Keranjang Belanja');
  cartBtn.innerHTML = `
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
    <span class="cart-count-badge" style="display:none;">0</span>
  `;

  if (searchBtn && searchBtn.nextSibling) {
    headerActions.insertBefore(cartBtn, searchBtn.nextSibling);
  } else {
    headerActions.prepend(cartBtn);
  }

  cartBtn.addEventListener('click', () => {
    cartBtn.blur();
    openCartDrawer();
  });
  updateCartBadge();
}

function initFooterBranding() {
  document.querySelectorAll('.site-footer').forEach((footer) => {
    const inner = footer.querySelector('.footer-inner');
    if (!inner) return;

    let logoLink = inner.querySelector('.footer-logo');
    if (!logoLink) {
      logoLink = document.createElement('a');
      logoLink.href = 'index.html';
      logoLink.className = 'footer-logo';
      logoLink.innerHTML = `<img src="assets/images/logoputih.png" alt="Lirik Tenun Mak Andak">`;
      inner.prepend(logoLink);
    }

    const img = logoLink.querySelector('img');
    const ensureFallback = () => {
      if (!logoLink.querySelector('.footer-logo-fallback')) {
        const span = document.createElement('span');
        span.className = 'footer-logo-fallback';
        span.textContent = 'LIRIK TENUN';
        logoLink.appendChild(span);
      }
    };

    if (img) {
      img.src = 'assets/images/logoputih.png';
      img.addEventListener('error', () => {
        if (!img.dataset.triedLogoFallback) {
          img.dataset.triedLogoFallback = '1';
          img.src = 'assets/images/logo.png';
        } else {
          img.style.display = 'none';
          ensureFallback();
        }
      });
      if (img.complete && img.naturalWidth === 0) {
        img.dataset.triedLogoFallback = '1';
        img.src = 'assets/images/logo.png';
      }
    } else {
      ensureFallback();
    }

    let addressEl = inner.querySelector('.footer-address');
    if (!addressEl) {
      addressEl = document.createElement('p');
      addressEl.className = 'footer-address';
      addressEl.textContent = 'Jl. Tj. Jati Gg. Artesis No. 40, Pesisir, Lima Puluh, Pekanbaru, Riau 28155.';
      logoLink.insertAdjacentElement('afterend', addressEl);
    }

    let socialsWrap = inner.querySelector('.footer-socials');
    if (!socialsWrap) {
      socialsWrap = document.createElement('div');
      socialsWrap.className = 'footer-socials';
      socialsWrap.innerHTML = `
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="social-link ig" aria-label="Instagram"></a>
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="social-link tt" aria-label="TikTok"></a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="social-link fb" aria-label="Facebook"></a>
      `;
      inner.appendChild(socialsWrap);
    }

    let copyrightEl = footer.querySelector('.footer-copyright');
    if (!copyrightEl) {
      copyrightEl = document.createElement('p');
      copyrightEl.className = 'footer-copyright';
      copyrightEl.textContent = '© 2026 Lirik Tenun. All Rights Reserved.';
      footer.appendChild(copyrightEl);
    }
  });

  document.querySelectorAll('.footer-socials a, .social-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    const cls = link.className.toLowerCase();

    const isFb = cls.includes('fb') || href.includes('facebook.com') || href.includes('fb.com');
    const isIg = cls.includes('ig') || href.includes('instagram.com');
    const isTt = cls.includes('tt') || href.includes('tiktok.com');

    if (isFb) {
      link.classList.add('social-link', 'fb');
      link.setAttribute('aria-label', 'Facebook');
      link.innerHTML = `
        <svg class="fb-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#ffffff"></circle>
          <path fill="#54100d" d="M13.6 19v-6.4h2.1l.3-2.5h-2.4V8.5c0-.7.2-1.2 1.2-1.2h1.3V5.1c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.2v1.9H9.5v2.5h2.2V19h1.9z"></path>
        </svg>
      `;
    } else if (isIg) {
      link.classList.add('social-link', 'ig');
      link.setAttribute('aria-label', 'Instagram');
      link.innerHTML = `
        <svg class="line-icon-svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect>
          <circle cx="12" cy="12" r="4"></circle>
          <circle cx="17.5" cy="6.5" r="1" fill="#ffffff" stroke="none"></circle>
        </svg>
      `;
    } else if (isTt) {
      link.classList.add('social-link', 'tt');
      link.setAttribute('aria-label', 'TikTok');
      link.innerHTML = `
        <svg class="line-icon-svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
        </svg>
      `;
    }
  });
}

function initMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  if (!navMenu) return;

  function setMenuState(open) {
    navMenu.classList.toggle('open', open);
    const toggleBtn = document.getElementById('mobileMenuBtn');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (!navMenu.querySelector('.mobile-drawer-top')) {
    const topBar = document.createElement('div');
    topBar.className = 'mobile-drawer-top';
    topBar.innerHTML = `
      <a href="index.html" class="mobile-drawer-logo" aria-label="Beranda">
        <img src="assets/images/logoputih.png" alt="Lirik Tenun" onerror="this.src='assets/images/logo.png'">
      </a>
      <button type="button" class="mobile-drawer-close" aria-label="Tutup Menu">&times;</button>
    `;
    navMenu.prepend(topBar);

    topBar.querySelector('.mobile-drawer-close').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuState(false);
    });
  }

  if (!navMenu.querySelector('.mobile-drawer-wa')) {
    const waBtn = document.createElement('a');
    waBtn.className = 'mobile-drawer-wa';
    waBtn.href = getWhatsAppUrl('Assalamualaikum Lirik Tenun Mak Andak, saya ingin bertanya mengenai koleksi tenun.');
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.textContent = 'WhatsApp';
    navMenu.appendChild(waBtn);
  }

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#mobileMenuBtn');
    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      setMenuState(!navMenu.classList.contains('open'));
      return;
    }

    if (e.target.closest('#navMenu .nav-link')) {
      setMenuState(false);
      return;
    }

    if (!e.target.closest('#navMenu')) {
      setMenuState(false);
    }
  });
}

/* =========================================================
   POP-UP DETAIL PRODUK & PILIH PESANAN (SESUAI DESAIN FIGMA)
   ========================================================= */
let activeModalProduct = null;
let modalSelectedSize = '';
let modalSelectedColor = '';
let modalQty = 1;

function ensureProductModalExists() {
  if (document.getElementById('productDetailModal')) return;

  const modalHTML = `
    <div class="pd-modal" id="productDetailModal" role="dialog" aria-modal="true" aria-labelledby="pdTitle">
      <div class="pd-modal-box">
        <button type="button" class="pd-close-btn" id="closePdModal" aria-label="Tutup Detail Produk">&times;</button>
        <div class="pd-grid">
          <div class="pd-gallery">
            <div class="pd-main-img">
              <img id="pdMainImg" src="" alt="" onerror="this.src='assets/images/produk-1.jpg'">
            </div>
            <div class="pd-thumbs" id="pdThumbs"></div>
          </div>

          <div class="pd-info">
            <span class="pd-category-pill" id="pdCategory"></span>
            <h2 class="pd-title" id="pdTitle"></h2>
            <p class="pd-desc" id="pdDesc"></p>
            <div class="pd-divider"><span>&#10022;</span></div>
            <p class="pd-price" id="pdUnitPrice"></p>
          </div>

          <div class="pd-order-card">
            <div class="pd-order-header">Pilih Detail Pesanan</div>

            <div class="pd-option-group" id="pdSizeGroup">
              <label class="pd-option-label">Ukuran</label>
              <div class="pd-option-pills" id="pdSizeOptions"></div>
            </div>

            <div class="pd-option-group" id="pdColorGroup">
              <label class="pd-option-label">Warna</label>
              <div class="pd-option-pills" id="pdColorOptions"></div>
            </div>

            <div class="pd-qty-block">
              <label class="pd-option-label">Kuantitas</label>
              <div class="pd-qty-control">
                <button type="button" id="pdQtyMinus" aria-label="Kurangi jumlah">&minus;</button>
                <span id="pdQtyValue">1</span>
                <button type="button" id="pdQtyPlus" aria-label="Tambah jumlah">+</button>
              </div>
            </div>

            <div class="pd-total-row">
              <span>Total Harga</span>
              <strong id="pdTotalPrice">Rp0</strong>
            </div>

            <div class="pd-action-buttons">
              <button type="button" class="btn-pd-cart" id="pdAddToCartBtn">+ Keranjang</button>
              <button type="button" class="btn-pd-wa" id="pdBuyNowWaBtn">Lanjut ke WhatsApp</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modal = document.getElementById('productDetailModal');
  document.getElementById('closePdModal').addEventListener('click', closeProductModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProductModal();
  });

  document.getElementById('pdQtyMinus').addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      updateProductModalTotals();
    }
  });

  document.getElementById('pdQtyPlus').addEventListener('click', () => {
    modalQty += 1;
    updateProductModalTotals();
  });

  document.getElementById('pdAddToCartBtn').addEventListener('click', () => {
    if (!activeModalProduct) return;
    addItemToCart(activeModalProduct, modalSelectedSize, modalSelectedColor, modalQty);
    closeProductModal();
    openCartDrawer();
  });

  document.getElementById('pdBuyNowWaBtn').addEventListener('click', () => {
    if (!activeModalProduct) return;
    const total = activeModalProduct.price * modalQty;
    let lines = [
      'Assalamualaikum Lirik Tenun Mak Andak, saya ingin memesan:',
      '',
      `• *Produk:* ${activeModalProduct.name}`
    ];
    if (modalSelectedSize) lines.push(`• *Ukuran:* ${modalSelectedSize}`);
    if (modalSelectedColor) lines.push(`• *Warna:* ${modalSelectedColor}`);
    lines.push(`• *Jumlah:* ${modalQty} pcs`);
    lines.push(`• *Total Harga:* ${formatRupiah(total)}`);
    lines.push('');
    lines.push('Mohon informasi ketersediaan stok dan ongkos kirimnya. Terima kasih!');

    window.open(getWhatsAppUrl(lines.join('\n')), '_blank', 'noopener');
  });
}

function updateProductModalTotals() {
  if (!activeModalProduct) return;
  document.getElementById('pdQtyValue').textContent = modalQty;
  document.getElementById('pdTotalPrice').textContent = formatRupiah(activeModalProduct.price * modalQty);
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  ensureProductModalExists();
  activeModalProduct = product;
  modalQty = 1;
  modalSelectedSize = product.sizes && product.sizes.length ? product.sizes[0] : '';
  modalSelectedColor =
    product.colors && product.colors.length
      ? product.defaultColor || product.colors[0]
      : '';

  document.getElementById('pdCategory').textContent = product.category;
  document.getElementById('pdTitle').textContent = product.name;
  document.getElementById('pdDesc').textContent = product.description;
  document.getElementById('pdUnitPrice').textContent = product.priceFormatted;

  const mainImg = document.getElementById('pdMainImg');
  mainImg.src = product.image;
  mainImg.alt = product.name;

  const thumbsWrap = document.getElementById('pdThumbs');
  thumbsWrap.innerHTML = [0, 1, 2]
    .map(
      (idx) => `
      <button type="button" class="pd-thumb-btn ${idx === 0 ? 'active' : ''}" data-thumb-idx="${idx}">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/images/produk-1.jpg'">
      </button>
    `
    )
    .join('');

  thumbsWrap.querySelectorAll('.pd-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      thumbsWrap.querySelectorAll('.pd-thumb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  const sizeGroup = document.getElementById('pdSizeGroup');
  const sizeOptions = document.getElementById('pdSizeOptions');
  if (product.sizes && product.sizes.length) {
    sizeGroup.style.display = 'block';
    sizeOptions.innerHTML = product.sizes
      .map(
        (sz) => `
        <button type="button" class="pd-pill-btn ${sz === modalSelectedSize ? 'active' : ''}" data-size="${sz}">
          ${sz}
        </button>
      `
      )
      .join('');
    sizeOptions.querySelectorAll('.pd-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalSelectedSize = btn.getAttribute('data-size');
        sizeOptions.querySelectorAll('.pd-pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  } else {
    sizeGroup.style.display = 'none';
    sizeOptions.innerHTML = '';
  }

  const colorGroup = document.getElementById('pdColorGroup');
  const colorOptions = document.getElementById('pdColorOptions');
  if (product.colors && product.colors.length) {
    colorGroup.style.display = 'block';
    colorOptions.innerHTML = product.colors
      .map(
        (clr) => `
        <button type="button" class="pd-pill-btn ${clr === modalSelectedColor ? 'active' : ''}" data-color="${clr}">
          ${clr}
        </button>
      `
      )
      .join('');
    colorOptions.querySelectorAll('.pd-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalSelectedColor = btn.getAttribute('data-color');
        colorOptions.querySelectorAll('.pd-pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  } else {
    colorGroup.style.display = 'none';
    colorOptions.innerHTML = '';
  }

  updateProductModalTotals();
  document.getElementById('productDetailModal').classList.add('open');
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal) modal.classList.remove('open');
}

/* =========================================================
   DRAWER KERANJANG BELANJA & CHECKOUT WHATSAPP
   ========================================================= */
function buildCartCheckoutMessage(cart) {
  let grandTotal = 0;
  const lines = ['Assalamualaikum Lirik Tenun Mak Andak, saya ingin memesan produk berikut:', ''];

  cart.forEach((item, idx) => {
    const subtotal = item.price * item.qty;
    grandTotal += subtotal;
    const details = [];
    if (item.size) details.push(`Ukuran: ${item.size}`);
    if (item.color) details.push(`Warna: ${item.color}`);
    const variantText = details.length ? ` (${details.join(', ')})` : '';

    lines.push(`${idx + 1}. *${item.name}*${variantText}`);
    lines.push(`   Jumlah: ${item.qty} pcs — Subtotal: ${formatRupiah(subtotal)}`);
  });

  lines.push('');
  lines.push(`*Total Keseluruhan: ${formatRupiah(grandTotal)}*`);
  lines.push('Mohon informasi ketersediaan stok dan ongkos kirimnya. Terima kasih!');

  return lines.join('\n');
}

function ensureCartDrawerExists() {
  if (document.getElementById('cartDrawerOverlay')) return;

  const drawerHTML = `
    <div class="cart-overlay" id="cartDrawerOverlay">
      <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Keranjang Belanja">
        <div class="cart-drawer-header">
          <h3>Keranjang Pesanan</h3>
          <button type="button" class="cart-close-btn" id="closeCartDrawer">&times;</button>
        </div>
        <div class="cart-drawer-body" id="cartDrawerBody"></div>
        <div class="cart-drawer-footer" id="cartDrawerFooter"></div>
      </aside>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', drawerHTML);

  const overlay = document.getElementById('cartDrawerOverlay');
  document.getElementById('closeCartDrawer').addEventListener('click', closeCartDrawer);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeCartDrawer();
  });
}

function renderCartDrawer() {
  ensureCartDrawerExists();
  const body = document.getElementById('cartDrawerBody');
  const footer = document.getElementById('cartDrawerFooter');
  const cart = getCart();

  if (!cart.length) {
    body.innerHTML = `
      <div class="cart-empty-state">
        <p>Keranjang belanja Anda masih kosong.</p>
        <span>Pilih kain tenun, kemeja, atau tanjak favorit Anda lalu tambahkan ke keranjang.</span>
      </div>
    `;
    footer.innerHTML = '';
    return;
  }

  let totalAmount = 0;
  body.innerHTML = cart
    .map((item) => {
      const subtotal = item.price * item.qty;
      totalAmount += subtotal;
      const meta = [];
      if (item.size) meta.push(`Ukuran: ${item.size}`);
      if (item.color) meta.push(`Warna: ${item.color}`);

      return `
        <div class="cart-item-card">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/produk-1.jpg'">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            ${meta.length ? `<p class="cart-item-meta">${meta.join(' • ')}</p>` : ''}
            <p class="cart-item-price">${formatRupiah(subtotal)}</p>
            <div class="cart-item-controls">
              <div class="cart-mini-qty">
                <button type="button" data-cart-dec="${item.key}">&minus;</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${item.key}">+</button>
              </div>
              <button type="button" class="cart-remove-btn" data-cart-del="${item.key}">Hapus</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  footer.innerHTML = `
    <div class="cart-summary-row">
      <span>Total Pesanan</span>
      <strong>${formatRupiah(totalAmount)}</strong>
    </div>
    <button type="button" class="btn-cart-checkout" id="cartCheckoutWaBtn">Lanjut ke WhatsApp</button>
    <button type="button" class="btn-cart-copy" id="cartCopyMsgBtn">Salin Format Pesan</button>
  `;

  body.querySelectorAll('[data-cart-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-cart-dec');
      const current = getCart();
      const target = current.find((i) => i.key === key);
      if (!target) return;
      if (target.qty > 1) {
        target.qty -= 1;
        saveCart(current);
      } else {
        saveCart(current.filter((i) => i.key !== key));
      }
      renderCartDrawer();
    });
  });

  body.querySelectorAll('[data-cart-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-cart-inc');
      const current = getCart();
      const target = current.find((i) => i.key === key);
      if (!target) return;
      target.qty += 1;
      saveCart(current);
      renderCartDrawer();
    });
  });

  body.querySelectorAll('[data-cart-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-cart-del');
      saveCart(getCart().filter((i) => i.key !== key));
      renderCartDrawer();
    });
  });

  document.getElementById('cartCheckoutWaBtn').addEventListener('click', () => {
    const msg = buildCartCheckoutMessage(getCart());
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener');
  });

  document.getElementById('cartCopyMsgBtn').addEventListener('click', async () => {
    const msg = buildCartCheckoutMessage(getCart());
    try {
      await navigator.clipboard.writeText(msg);
      showToast('Format pesanan berhasil disalin');
    } catch (e) {
      showToast('Gagal menyalin otomatis, gunakan tombol WhatsApp');
    }
  });
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cartDrawerOverlay').classList.add('open');
}

function closeCartDrawer() {
  const overlay = document.getElementById('cartDrawerOverlay');
  if (overlay) overlay.classList.remove('open');
}

/* =========================================================
   GLOBAL SEARCH MODAL & MOBILE MENU
   ========================================================= */
function getSearchResultsContainer() {
  let resultsBox = document.getElementById('searchResultsList');
  if (!resultsBox) {
    resultsBox =
      document.getElementById('searchResults') ||
      document.querySelector('.search-results-list') ||
      document.querySelector('.search-results');
  }

  const modalBox = document.querySelector('#searchModal .search-modal-box');
  if (!resultsBox && modalBox) {
    resultsBox = document.createElement('div');
    resultsBox.id = 'searchResultsList';
    resultsBox.className = 'search-results-list';
    modalBox.appendChild(resultsBox);
  }

  return resultsBox;
}

function renderSearchResults(keyword) {
  const resultsBox = getSearchResultsContainer();
  if (!resultsBox) return;

  const q = String(keyword || '').trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          String(p.name || '').toLowerCase().includes(q) ||
          String(p.category || '').toLowerCase().includes(q) ||
          String(p.description || '').toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 5);

  if (!matches.length) {
    resultsBox.innerHTML = `<p style="text-align:center; padding:20px; color:#5c4340;">Produk "${keyword}" tidak ditemukan.</p>`;
    return;
  }

  resultsBox.innerHTML = matches
    .map(
      (p) => `
      <div class="search-result-item">
        <div class="search-result-left">
          <img src="${p.image}" alt="${p.name}" onerror="this.src='assets/images/produk-1.jpg'">
          <div class="search-result-info">
            <h4>${p.name}</h4>
            <span>${p.priceFormatted}</span>
          </div>
        </div>
        <button type="button" class="search-result-btn" data-open-product="${p.id}">Pilih</button>
      </div>
    `
    )
    .join('');
}

function ensureSearchModalExists() {
  let modal = document.getElementById('searchModal');
  if (!modal) {
    const searchHTML = `
      <div class="search-modal" id="searchModal" role="dialog" aria-modal="true" aria-labelledby="searchModalTitle">
        <div class="search-modal-box">
          <div class="search-modal-top">
            <h3 id="searchModalTitle">Cari Koleksi Tenun</h3>
            <button type="button" class="search-close-btn" id="closeSearchBtn" aria-label="Tutup Pencarian">&times;</button>
          </div>
          <div class="search-input-wrap">
            <input type="text" id="searchInput" class="search-input" placeholder="Ketik nama produk, motif, atau kategori..." autocomplete="off">
          </div>
          <div class="search-results-list" id="searchResultsList"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', searchHTML);
    modal = document.getElementById('searchModal');
  } else {
    getSearchResultsContainer();
  }

  if (!modal.dataset.bound) {
    modal.dataset.bound = '1';
    const closeBtn = modal.querySelector('#closeSearchBtn, .search-close-btn');
    const input = modal.querySelector('#searchInput, .search-input');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeSearchModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSearchModal();
    });

    if (input) {
      const handleFilter = () => renderSearchResults(input.value);
      input.addEventListener('input', handleFilter);
      input.addEventListener('keyup', handleFilter);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleFilter();
        }
      });
    }
  }

  return modal;
}

function openSearchModal() {
  const modal = ensureSearchModalExists();
  const input = modal.querySelector('#searchInput, .search-input');
  modal.classList.add('open');
  if (input) {
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 60);
  }
}

function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  if (modal) modal.classList.remove('open');
}

function initSearchModal() {
  ensureSearchModalExists();
}

function initMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  if (!navMenu) return;

  function setMenuState(open) {
    navMenu.classList.toggle('open', open);
    const toggleBtn = document.getElementById('mobileMenuBtn');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (!navMenu.querySelector('.mobile-drawer-top')) {
    const topBar = document.createElement('div');
    topBar.className = 'mobile-drawer-top';
    topBar.innerHTML = `
      <a href="index.html" class="mobile-drawer-logo" aria-label="Beranda">
        <img src="assets/images/logoputih.png" alt="Lirik Tenun" onerror="this.src='assets/images/logo.png'">
      </a>
      <button type="button" class="mobile-drawer-close" aria-label="Tutup Menu">&times;</button>
    `;
    navMenu.prepend(topBar);

    topBar.querySelector('.mobile-drawer-close').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuState(false);
    });
  }

  if (!navMenu.querySelector('.mobile-drawer-wa')) {
    const waBtn = document.createElement('a');
    waBtn.className = 'mobile-drawer-wa';
    waBtn.href = getWhatsAppUrl('Assalamualaikum Lirik Tenun Mak Andak, saya ingin bertanya mengenai koleksi tenun.');
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.textContent = 'WhatsApp';
    navMenu.appendChild(waBtn);
  }

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#mobileMenuBtn');
    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      setMenuState(!navMenu.classList.contains('open'));
      return;
    }

    if (e.target.closest('#navMenu .nav-link')) {
      setMenuState(false);
      return;
    }

    if (!e.target.closest('#navMenu')) {
      setMenuState(false);
    }
  });
}
/* =========================================================
   GLOBAL DELEGATION (SEARCH, PRODUK, BELI, ESC KEY)
   ========================================================= */
document.addEventListener('click', (e) => {
  const searchTrigger = e.target.closest('#openSearchBtn, .search-trigger, [data-open-search]');
  if (searchTrigger) {
    e.preventDefault();
    searchTrigger.blur();
    openSearchModal();
    return;
  }

  const productTrigger = e.target.closest('[data-open-product]');
  if (productTrigger) {
    e.preventDefault();
    closeSearchModal();
    openProductModal(productTrigger.getAttribute('data-open-product'));
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearchModal();
    closeProductModal();
    closeCartDrawer();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initHeaderCartIcon();
  initFooterBranding();
  initBestsellers();
  initCatalog();
  initSearchModal();
  initMobileMenu();
  initSplashScreen();
});

function initSplashScreen() {
  if (document.getElementById('ltSplashScreen')) return;

  const splash = document.createElement('div');
  splash.id = 'ltSplashScreen';
  splash.className = 'lt-splash';
  splash.setAttribute('aria-hidden', 'true');
  splash.innerHTML = `
    <div class="lt-splash-circle"></div>
    <div class="lt-splash-content">
      <img src="assets/images/logoputih.png" alt="Lirik Tenun" class="lt-splash-logo" onerror="this.src='assets/images/logo.png'">
      <p class="lt-splash-tagline">Merajut warisan<br>menyulam keindahan</p>
    </div>
  `;

  document.body.prepend(splash);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      splash.classList.add('is-expanding');
    });
  });

  setTimeout(() => {
    splash.classList.add('is-branding');
  }, 650);

  setTimeout(() => {
    splash.classList.add('is-exit');
  }, 1950);

  setTimeout(() => {
    splash.remove();
  }, 2600);
}
