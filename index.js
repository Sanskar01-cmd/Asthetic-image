// =============================================================
// 1. DATA — 12 images with categories & captions
//    using picsum.photos for free images
// =============================================================
const images = [
  { id: 1, src: 'https://picsum.photos/id/10/400/300', category: 'nature', caption: 'Misty Forest' },
  { id: 2, src: 'https://picsum.photos/id/11/400/300', category: 'nature', caption: 'Lake Reflection' },
  { id: 3, src: 'https://picsum.photos/id/12/400/300', category: 'nature', caption: 'Rocky Coast' },
  { id: 4, src: 'https://tse2.mm.bing.net/th/id/OIP.6M5alBTCP8asxcKdQMx8kwHaEK?pid=Api&P=0&h=180', category: 'nature', caption: 'Green Valley' },
  { id: 5, src: 'https://tse3.mm.bing.net/th/id/OIP.KrmOICsMgDpmPcCrA0BWGgHaEK?pid=Api&P=0&h=180', category: 'cars', caption: 'Classic Coupe' },
  { id: 6, src: 'https://tse4.mm.bing.net/th/id/OIP.zVRnjNuN0bvrjEP9lCCLxwHaE7?pid=Api&P=0&h=180', category: 'cars', caption: 'Modern Sedan' },
  { id: 7, src: 'https://tse2.mm.bing.net/th/id/OIP.QcaUaKs3vwS5G6yt6AYmwwHaEK?pid=Api&P=0&h=180', category: 'cars', caption: 'Off-road SUV' },
  { id: 8, src: 'https://tse1.mm.bing.net/th/id/OIP.BQbPNeu83SI48Z9lfcvzJgHaE7?pid=Api&P=0&h=180', category: 'cars', caption: 'Sports Car' },
  { id: 9, src: 'https://tse1.mm.bing.net/th/id/OIP.VZEZlVThxtCO-dEnXAS1twHaEK?pid=Api&P=0&h=180', category: 'animals', caption: 'Wild Wolf' },
  { id: 10, src: 'https://tse2.mm.bing.net/th/id/OIP.0DbHonrA3UNtxmPrB0-41AHaEo?pid=Api&P=0&h=180', category: 'animals', caption: 'Eagle Soaring' },
  { id: 11, src: 'https://img.freepik.com/premium-photo/whitetail-deer-autumn-woods_1040335-12676.jpg', category: 'animals', caption: 'Deer in Woods' },
  { id: 12, src: 'https://tse4.mm.bing.net/th/id/OIP.5YGOab0unE8c6g1k-AySjwHaEK?pid=Api&P=0&h=180', category: 'animals', caption: 'Fox Glance' },
];

// =============================================================
// 2. STATE
// =============================================================
let currentFilter = 'all';
let currentSearch = '';
let currentImages = [...images];
let lightboxIndex = 0;

// DOM refs
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeBtn = document.getElementById('closeLightbox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');

// =============================================================
// 3. RENDER GALLERY
// =============================================================
function renderGallery() {
  // filter by category + search (search matches category name)
  const filtered = images.filter(img => {
    const matchCategory = currentFilter === 'all' || img.category === currentFilter;
    const matchSearch = img.category.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  currentImages = filtered;

  if (filtered.length === 0) {
    galleryGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-secondary);">No images found 😕</p>`;
    return;
  }

  let html = '';
  filtered.forEach((img, index) => {
    html += `
      <div class="gallery-item" data-index="${index}" data-id="${img.id}">
        <img src="${img.src}" alt="${img.caption}" loading="lazy" />
        <div class="caption-badge">${img.caption}</div>
      </div>
    `;
  });
  galleryGrid.innerHTML = html;

  // attach click listeners to each gallery item
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function () {
      const idx = parseInt(this.dataset.index, 10);
      openLightbox(idx);
    });
  });
}

// =============================================================
// 4. LIGHTBOX
// =============================================================
function openLightbox(index) {
  if (currentImages.length === 0) return;
  lightboxIndex = index;
  updateLightboxImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightboxImage() {
  const img = currentImages[lightboxIndex];
  if (!img) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.caption;
  lightboxCaption.textContent = img.caption;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function prevImage() {
  if (currentImages.length === 0) return;
  lightboxIndex = (lightboxIndex - 1 + currentImages.length) % currentImages.length;
  updateLightboxImage();
}

function nextImage() {
  if (currentImages.length === 0) return;
  lightboxIndex = (lightboxIndex + 1) % currentImages.length;
  updateLightboxImage();
}

// =============================================================
// 5. EVENT LISTENERS
// =============================================================

// --- Lightbox controls ---
closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

// click outside image to close
lightbox.addEventListener('click', function (e) {
  if (e.target === this) closeLightbox();
});

// --- Keyboard support ---
document.addEventListener('keydown', function (e) {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') prevImage();
  if (e.key === 'ArrowRight') nextImage();
});

// --- Filter buttons ---
filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.dataset.filter;
    renderGallery();
  });
});

// --- Search (bonus) ---
searchInput.addEventListener('input', function () {
  currentSearch = this.value.trim();
  renderGallery();
});

// --- Dark/Light theme toggle (bonus) ---
themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('light-theme');
  const icon = this.querySelector('i');
  if (document.body.classList.contains('light-theme')) {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
});

// =============================================================
// 6. INIT
// =============================================================
renderGallery();