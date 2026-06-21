/* ============================================
   SREE SATYA SPORTS — UI Utilities
   Component Loader, Toasts, Modals, Navbar
   ============================================ */

// ---- BASE PATH DETECTION ----
const BASE_PATH = window.location.pathname.includes('/pages/') ? '..' : '.';

// ---- TOAST NOTIFICATION SYSTEM ----
function showToast(message, type = 'success', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '<i data-lucide="check-circle" class="w-5 h-5 text-green-500"></i>',
    error: '<i data-lucide="x-circle" class="w-5 h-5 text-red-500"></i>',
    warning: '<i data-lucide="alert-triangle" class="w-5 h-5 text-amber-500"></i>',
    info: '<i data-lucide="info" class="w-5 h-5 text-blue-500"></i>'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    ${icons[type] || icons.info}
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" class="ml-auto text-gray-400 hover:text-gray-600">
      <i data-lucide="x" class="w-4 h-4"></i>
    </button>
  `;

  container.appendChild(toast);
  
  // Re-initialize lucide icons in toast
  if (window.lucide) lucide.createIcons();
  
  // Animate in
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- NAVBAR COMPONENT ----
function createNavbar() {
  const currentPage = getCurrentPage();
  
  const navbar = document.createElement('nav');
  navbar.className = 'navbar';
  navbar.id = 'main-navbar';
  navbar.setAttribute('role', 'navigation');
  navbar.setAttribute('aria-label', 'Main Navigation');
  
  navbar.innerHTML = `
    <div class="container-custom">
      <div class="flex items-center justify-between h-[72px]">
        <!-- Logo -->
        <a href="${BASE_PATH}/index.html" class="flex items-center gap-3 shrink-0" aria-label="Sree Satya Sports Home">
          <img src="https://res.cloudinary.com/dplgrdf2f/image/upload/v1782012342/cbhvw5i5wqpcs99sdxr8.png" alt="Sree Satya Sports" class="h-12 w-auto">
          <div class="hidden sm:block">
            <span class="font-heading font-bold text-lg text-dark leading-tight block">Satya</span>
            <span class="text-xs text-gray-500 font-medium -mt-1 block">Sports Store</span>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <div class="desktop-nav hidden lg:flex items-center gap-1">
          <a href="${BASE_PATH}/index.html" class="nav-link ${currentPage === 'index' ? 'active' : ''}">Home</a>
          <a href="${BASE_PATH}/pages/products.html" class="nav-link ${currentPage === 'products' ? 'active' : ''}">Sports Products</a>
          <a href="${BASE_PATH}/pages/sportswear.html" class="nav-link ${currentPage === 'sportswear' ? 'active' : ''}">Sports Wear</a>
          <a href="${BASE_PATH}/pages/contact.html" class="nav-link ${currentPage === 'contact' ? 'active' : ''}">Contact</a>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-2">


          <!-- Cart Button -->
          <a href="${BASE_PATH}/pages/cart.html" class="btn-icon flex items-center justify-center w-10 h-10 rounded-xl text-gray-600 hover:text-primary hover:bg-red-50 transition-all relative" aria-label="View Cart">
            <i data-lucide="shopping-bag" class="w-5 h-5"></i>
            <span class="cart-badge badge absolute -top-1 -right-1" style="display: none;">0</span>
          </a>

          <!-- Mobile Menu Toggle -->
          <button onclick="toggleMobileMenu()" class="mobile-toggle flex lg:hidden items-center justify-center w-10 h-10 rounded-xl text-gray-600 hover:text-primary hover:bg-red-50 transition-all" aria-label="Open Menu" aria-expanded="false">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  return navbar;
}

// ---- MOBILE MENU ----
function createMobileMenu() {
  const currentPage = getCurrentPage();
  
  // Overlay
  const overlay = document.createElement('div');
  overlay.className = 'mobile-menu-overlay';
  overlay.id = 'mobile-overlay';
  overlay.onclick = toggleMobileMenu;

  // Menu
  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.id = 'mobile-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', 'Mobile Navigation');

  menu.innerHTML = `
    <div class="flex items-center justify-between p-5 border-b border-gray-100">
      <div class="flex items-center gap-3">
        <img src="https://res.cloudinary.com/dplgrdf2f/image/upload/v1782012342/cbhvw5i5wqpcs99sdxr8.png" alt="Sree Satya Sports" class="h-10 w-auto">
        <span class="font-heading font-bold text-dark">Satya Sports</span>
      </div>
      <button onclick="toggleMobileMenu()" class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-all" aria-label="Close Menu">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="py-2">
      <a href="${BASE_PATH}/index.html" class="nav-link ${currentPage === 'index' ? 'active' : ''}">
        <i data-lucide="home" class="w-5 h-5"></i> Home
      </a>
      <a href="${BASE_PATH}/pages/products.html" class="nav-link ${currentPage === 'products' ? 'active' : ''}">
        <i data-lucide="package" class="w-5 h-5"></i> Sports Products
      </a>
      <a href="${BASE_PATH}/pages/sportswear.html" class="nav-link ${currentPage === 'sportswear' ? 'active' : ''}">
        <i data-lucide="shirt" class="w-5 h-5"></i> Sports Wear
      </a>
      <a href="${BASE_PATH}/pages/contact.html" class="nav-link ${currentPage === 'contact' ? 'active' : ''}">
        <i data-lucide="map-pin" class="w-5 h-5"></i> Contact
      </a>
      <a href="${BASE_PATH}/pages/cart.html" class="nav-link ${currentPage === 'cart' ? 'active' : ''}">
        <i data-lucide="shopping-bag" class="w-5 h-5"></i> Cart
        <span class="cart-badge badge ml-auto" style="display: none;">0</span>
      </a>
    </div>

    <div class="p-5 border-t border-gray-100 mt-4">
      <a href="https://wa.me/${STORE_SETTINGS.whatsapp}" target="_blank" class="btn btn-whatsapp w-full mb-3">
        <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp Us
      </a>
      <a href="tel:${STORE_SETTINGS.phone}" class="btn btn-outline w-full">
        <i data-lucide="phone" class="w-4 h-4"></i> Call Now
      </a>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(menu);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-overlay');
  const toggle = document.querySelector('.mobile-toggle');

  if (menu && overlay) {
    const isActive = menu.classList.contains('active');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = isActive ? '' : 'hidden';
    if (toggle) toggle.setAttribute('aria-expanded', !isActive);
  }
}

// ---- SEARCH MODAL ----
function openSearchModal() {
  let modal = document.getElementById('search-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'search-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-content w-full max-w-2xl p-0" style="top: 20%; transform: translate(-50%, 0) scale(0.9);">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-heading text-lg font-bold text-dark">Search Products</h3>
            <button onclick="closeSearchModal()" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100" aria-label="Close Search">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          <div class="relative">
            <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"></i>
            <input type="text" id="global-search-input" class="search-input" placeholder="Search for cricket bats, shoes, jerseys..." 
                   oninput="handleGlobalSearch(this.value)" autocomplete="off" autofocus>
          </div>
          <div id="search-results" class="mt-4 max-h-[400px] overflow-y-auto"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    if (window.lucide) lucide.createIcons();
  }

  modal.classList.add('active');
  modal.querySelector('.modal-content').classList.add('active');
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    document.getElementById('global-search-input')?.focus();
  }, 300);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSearchModal();
  });

  // Close on Escape
  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') {
      closeSearchModal();
      document.removeEventListener('keydown', escHandler);
    }
  });
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.querySelector('.modal-content').classList.remove('active');
    setTimeout(() => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }, 200);
  }
}

function handleGlobalSearch(query) {
  const resultsContainer = document.getElementById('search-results');
  if (!resultsContainer) return;

  if (query.length < 2) {
    resultsContainer.innerHTML = '<p class="text-gray-400 text-sm text-center py-8">Type at least 2 characters to search...</p>';
    return;
  }

  const q = query.toLowerCase();
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  ).slice(0, 8);

  if (results.length === 0) {
    resultsContainer.innerHTML = `
      <div class="text-center py-8">
        <i data-lucide="search-x" class="w-12 h-12 text-gray-300 mx-auto mb-3"></i>
        <p class="text-gray-500 font-medium">No products found</p>
        <p class="text-gray-400 text-sm mt-1">Try a different search term</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  resultsContainer.innerHTML = results.map(product => {
    const discounted = getDiscountedPrice(product);
    const productUrl = `${BASE_PATH}/pages/product.html?id=${product.id}`;
    return `
      <a href="${productUrl}" class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all group" onclick="closeSearchModal()">
        <img src="${optimizeImageUrl(product.images[0], 150)}" alt="${product.name}" class="w-14 h-14 rounded-lg object-cover bg-gray-100" loading="lazy">
        <div class="flex-1 min-w-0">
          <p class="font-medium text-dark text-sm line-clamp-1 group-hover:text-primary transition-colors">${product.name}</p>
          <p class="text-xs text-gray-500">${product.brand} · ${product.category}</p>
        </div>
        <div class="text-right shrink-0">
          <p class="font-number font-bold text-dark text-sm">${formatPrice(discounted)}</p>
          ${product.mrp > product.price ? `<p class="text-xs text-gray-400 line-through font-number">${formatPrice(product.mrp)}</p>` : ''}
        </div>
      </a>
    `;
  }).join('');

  if (results.length >= 8) {
    resultsContainer.innerHTML += `
      <a href="${BASE_PATH}/pages/products.html?search=${encodeURIComponent(query)}" 
         class="block text-center py-3 text-primary font-medium text-sm hover:underline" onclick="closeSearchModal()">
        View all results →
      </a>
    `;
  }

  if (window.lucide) lucide.createIcons();
}

// ---- FOOTER COMPONENT ----
function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.setAttribute('role', 'contentinfo');

  footer.innerHTML = `
    <div class="container-custom">
      <div class="footer-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- About -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <img src="https://res.cloudinary.com/dplgrdf2f/image/upload/v1782012342/cbhvw5i5wqpcs99sdxr8.png" alt="Sree Satya Sports" class="h-12 w-auto rounded-lg">
            <div>
              <h4 class="!mb-0">Satya Sports</h4>
              <span class="text-xs text-gray-400">Since 2017</span>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-gray-400 mb-4">Your trusted partner for premium sports equipment and sportswear in Rajam. We offer 100% original products from top brands.</p>
          <div class="flex items-center gap-3">
            <a href="${STORE_SETTINGS.instagramUrl}" target="_blank" class="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-primary transition-all" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://wa.me/${STORE_SETTINGS.whatsapp}" target="_blank" class="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-[#25D366] transition-all" aria-label="WhatsApp">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
            </a>
            <a href="tel:${STORE_SETTINGS.phone}" class="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-primary transition-all" aria-label="Call">
              <i data-lucide="phone" class="w-4 h-4"></i>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4>Quick Links</h4>
          <ul class="space-y-3 text-sm">
            <li><a href="${BASE_PATH}/index.html" class="flex items-center gap-2"><i data-lucide="chevron-right" class="w-3 h-3"></i> Home</a></li>
            <li><a href="${BASE_PATH}/pages/products.html" class="flex items-center gap-2"><i data-lucide="chevron-right" class="w-3 h-3"></i> Sports Products</a></li>
            <li><a href="${BASE_PATH}/pages/sportswear.html" class="flex items-center gap-2"><i data-lucide="chevron-right" class="w-3 h-3"></i> Sports Wear</a></li>
            <li><a href="${BASE_PATH}/pages/cart.html" class="flex items-center gap-2"><i data-lucide="chevron-right" class="w-3 h-3"></i> Cart</a></li>
            <li><a href="${BASE_PATH}/pages/contact.html" class="flex items-center gap-2"><i data-lucide="chevron-right" class="w-3 h-3"></i> Contact</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4>Contact Us</h4>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-3">
              <i data-lucide="map-pin" class="w-4 h-4 shrink-0 mt-0.5 text-primary-light"></i>
              <span>${STORE_SETTINGS.address.line1}, ${STORE_SETTINGS.address.line2}, ${STORE_SETTINGS.address.city} - ${STORE_SETTINGS.address.pin}</span>
            </li>
            <li class="flex items-center gap-3">
              <i data-lucide="phone" class="w-4 h-4 shrink-0 text-primary-light"></i>
              <a href="tel:${STORE_SETTINGS.phone}" class="hover:text-primary-light">${STORE_SETTINGS.phone}</a>
            </li>
            <li class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0 text-primary-light"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <a href="${STORE_SETTINGS.instagramUrl}" target="_blank" class="hover:text-primary-light">@${STORE_SETTINGS.instagram}</a>
            </li>
          </ul>
        </div>

        <!-- Business Hours -->
        <div>
          <h4>Business Hours</h4>
          <div class="bg-white/5 rounded-xl p-4 border border-white/10">
            <div class="flex items-center gap-3 mb-3">
              <i data-lucide="clock" class="w-5 h-5 text-accent"></i>
              <span class="font-medium text-white">Open Now</span>
            </div>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-400">${STORE_SETTINGS.hours.days}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-white font-medium">${STORE_SETTINGS.hours.time}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Sree Satya Sports, Rajam. All rights reserved.</p>
      </div>
    </div>
  `;

  return footer;
}

// ---- BACK TO TOP BUTTON ----
function createBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.id = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<i data-lucide="chevron-up" class="w-5 h-5"></i>';
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
}

// ---- PAGE DETECTION ----
function getCurrentPage() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('product.html') && !path.includes('products.html')) return 'product';
  if (path.includes('products.html')) return 'products';
  if (path.includes('sportswear.html')) return 'sportswear';
  if (path.includes('contact.html')) return 'contact';
  if (path.includes('cart.html')) return 'cart';
  if (path.includes('admin.html')) return 'admin';
  return 'index';
}

// ---- NAVBAR SCROLL BEHAVIOR ----
function initNavbarScroll() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });
}

// ---- PRODUCT CARD GENERATOR ----
function createProductCard(product, index = 0) {
  const discounted = getDiscountedPrice(product);
  const stockStatus = getStockStatus(product);
  const stockLabel = getStockLabel(product);
  const productUrl = `${BASE_PATH}/pages/product.html?id=${product.id}`;
  const isOutOfStock = product.stock === 0;

  return `
    <div class="product-card" data-aos="fade-up" data-aos-delay="${(index % 4) * 100}">
      <a href="${productUrl}" class="product-image-wrap block">
        <img src="${product.images && product.images[0].includes('shopify.com') ? product.images[0] + '&width=400' : product.images[0]}" alt="${product.name}" loading="lazy">
        ${product.mrp > product.price ? `<span class="discount-badge">-${Math.round(((product.mrp - product.price) / product.mrp) * 100)}%</span>` : ''}
        <span class="stock-badge ${stockStatus}">${stockLabel}</span>
        <div class="product-overlay">
          <span class="btn btn-white btn-sm">View Details</span>
        </div>
      </a>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <h3 class="product-name"><a href="${productUrl}">${product.name}</a></h3>
        <div class="product-price">
          <span class="price-current">${formatPrice(discounted)}</span>
          ${product.mrp > product.price ? `<span class="price-original">${formatPrice(product.mrp)}</span>` : ''}
        </div>
      </div>
      <div class="product-actions">
        <button onclick="addToCartFromCard('${product.id}')" 
                class="btn ${isOutOfStock ? 'btn-outline opacity-50 cursor-not-allowed' : 'btn-primary'} btn-sm flex-1"
                ${isOutOfStock ? 'disabled' : ''}>
          <i data-lucide="shopping-bag" class="w-4 h-4"></i>
          ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `;
}

function addToCartFromCard(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    Cart.addItem(product);
  }
}

// ---- IMAGE LIGHTBOX ----
function openLightbox(imageUrl, alt = '') {
  let lightbox = document.getElementById('lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'modal-backdrop';
    lightbox.innerHTML = `
      <div class="flex items-center justify-center w-full h-full p-4">
        <button onclick="closeLightbox()" class="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 text-white transition-all z-10" aria-label="Close">
          <i data-lucide="x" class="w-6 h-6"></i>
        </button>
        <img id="lightbox-image" src="" alt="" class="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain">
      </div>
    `;
    lightbox.onclick = (e) => { if (e.target === lightbox) closeLightbox(); };
    document.body.appendChild(lightbox);
    if (window.lucide) lucide.createIcons();
  }

  document.getElementById('lightbox-image').src = imageUrl;
  document.getElementById('lightbox-image').alt = alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}
