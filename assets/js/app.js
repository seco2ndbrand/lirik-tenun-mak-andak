/* =========================================================
   LIRIK TENUN MAK ANDAK - DATA PRODUK, FILTER & PENCARIAN
   ========================================================= */

const WA_LINK = "https://wa.link/q5elx1";

// Daftar lengkap produk sesuai seluruh desain katalog Figma
const PRODUCTS = [
  {
    id: 1,
    name: "Set Kain Tenun Songket Riau Tradisional Lengkap Selendang - Kain Tenun Mamak Merah Emas (Katun)",
    price: "Rp1.889.000",
    category: "Set Kain & Selendang",
    bestseller: true,
    image: "assets/images/produk-1.jpg"
  },
  {
    id: 2,
    name: "Tanjak Melayu Riau Tenun Songket Pria Dewasa All Size - Tanjak Tenun Riau Hitam",
    price: "Rp245.000",
    category: "Aksesoris Melayu",
    bestseller: true,
    image: "assets/images/produk-2.jpg"
  },
  {
    id: 3,
    name: "Kain Tenun Bapak Hitam Motif Tidak Padat Songket Riau - Kain Samping Melayu Bunga Tabur Siku Awan",
    price: "Rp1.333.000",
    category: "Kain Samping / Rumpak",
    bestseller: true,
    image: "assets/images/produk-3.jpg"
  },
  {
    id: 4,
    name: "Kemeja Tenun Riau Pria",
    price: "Rp500.000",
    category: "Pakaian Tenun",
    bestseller: false,
    image: "assets/images/produk-4.jpg"
  },
  {
    id: 5,
    name: "Kain Tenun Bapak (Rumpak / Kain Samping Pria) - Tenun Khas Riau Warna Kombinasi",
    price: "Rp245.000",
    category: "Kain Samping / Rumpak",
    bestseller: false,
    image: "assets/images/produk-5.jpg"
  },
  {
    id: 6,
    name: "Kain Tenun Melayu Riau Kain Bapak Motif Bunga Cengkeh Bertali Air",
    price: "Rp245.000",
    category: "Kain Samping / Rumpak",
    bestseller: false,
    image: "assets/images/produk-6.jpg"
  },
  {
    id: 7,
    name: "Kain Tenun Riau Kain Mamak Motif Bunga Cengkeh Bertali Air Tenun Melayu Asli",
    price: "Rp1.700.000",
    category: "Set Kain & Selendang",
    bestseller: false,
    image: "assets/images/produk-7.jpg"
  },
  {
    id: 8,
    name: "Kain Tenun Melayu Riau Kain Mamak Motif Tampuk Manggis Siku Awan",
    price: "Rp1.700.000",
    category: "Set Kain & Selendang",
    bestseller: false,
    image: "assets/images/produk-8.jpg"
  },
  {
    id: 9,
    name: "Kain Tenun Riau Kain Bapak Motif Bunga Cengkeh Pucuk Rebung Beradu",
    price: "Rp1.700.000",
    category: "Set Kain & Selendang",
    bestseller: false,
    image: "assets/images/produk-9.jpg"
  },
  {
    id: 10,
    name: "Tanjak Melayu Riau Tenun Songket Pria Dewasa All Size - Tanjak Tenun Riau Hijau",
    price: "Rp245.000",
    category: "Aksesoris Melayu",
    bestseller: false,
    image: "assets/images/produk-10.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initSearchModal();
  initCatalogFilter();
});

/* 1. Toggle Menu Mobile */
function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("navMenu");
  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

/* 2. Modal Pencarian Produk (Aktif di Semua Halaman) */
function initSearchModal() {
  const openBtn = document.getElementById("openSearchBtn");
  const closeBtn = document.getElementById("closeSearchBtn");
  const modal = document.getElementById("searchModal");
  const input = document.getElementById("searchInput");
  const resultsBox = document.getElementById("searchResults");

  if (!openBtn || !modal || !input || !resultsBox) return;

  function renderSearchResults(keyword = "") {
    const query = keyword.trim().toLowerCase();
    const filtered = PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
      resultsBox.innerHTML = `<p style="text-align:center; padding: 20px; color: #5c4340;">Produk tidak ditemukan. Coba kata kunci lain seperti <strong>Tanjak</strong>, <strong>Songket</strong>, atau <strong>Kemeja</strong>.</p>`;
      return;
    }

    resultsBox.innerHTML = filtered
      .map(
        (item) => `
        <div class="search-result-item">
          <div class="search-result-left">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/produk-1.jpg'">
            <div class="search-result-info">
              <h4>${item.name}</h4>
              <span>${item.price}</span>
            </div>
          </div>
          <a href="${WA_LINK}" target="_blank" rel="noopener noreferrer" class="search-result-btn">Beli</a>
        </div>
      `
      )
      .join("");
  }

  openBtn.addEventListener("click", () => {
    modal.classList.add("open");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 100);
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      modal.classList.remove("open");
    }
  });

  input.addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });
}

/* 3. Filter Kategori Interaktif di Halaman Katalog */
function initCatalogFilter() {
  const catalogGrid = document.getElementById("catalogGrid");
  const categoryBtns = document.querySelectorAll(".category-btn");

  if (!catalogGrid || categoryBtns.length === 0) return;

  function renderCatalog(category = "Semua Produk") {
    const filtered =
      category === "Semua Produk"
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === category);

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `<div class="catalog-empty">Belum ada produk pada kategori ini.</div>`;
      return;
    }

    catalogGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="product-card">
          <div>
            <div class="product-img-wrap">
              <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/produk-1.jpg'">
            </div>
            <h3 class="product-title">${item.name}</h3>
          </div>
          <div>
            <p class="product-price">${item.price}</p>
            <a href="${WA_LINK}" target="_blank" rel="noopener noreferrer" class="btn-beli">Beli</a>
          </div>
        </article>
      `
      )
      .join("");
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const selectedCategory = btn.getAttribute("data-category");
      renderCatalog(selectedCategory);
    });
  });

  // Render awal saat halaman katalog dibuka
  renderCatalog("Semua Produk");
}
