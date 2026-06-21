/* ============================================
   SREE SATYA SPORTS — App Initialization
   Master initialization for all pages
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // 1. Insert Navbar
  const navPlaceholder = document.getElementById('navbar-placeholder');
  if (navPlaceholder) {
    navPlaceholder.replaceWith(createNavbar());
  }

  // 2. Create Mobile Menu
  createMobileMenu();

  // 3. Insert Footer
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) {
    footerPlaceholder.replaceWith(createFooter());
  }

  // 4. Back to top button
  createBackToTop();

  // 5. Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 6. Initialize AOS
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
      delay: 0
    });
  }

  // 7. Navbar scroll behavior
  initNavbarScroll();

  // 8. Update cart badge
  Cart.updateBadge();

  // 9. Page entrance animation
  document.body.classList.add('page-enter');

  // 10. Remove page loader if exists
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 500);
    }, 300);
  }

  // 11. GSAP ScrollTrigger registration
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 12. Keyboard shortcut for search (Ctrl+K)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearchModal();
    }
  });

  console.log('🏏 Sree Satya Sports — Initialized');
}

// Recently viewed products
const RecentlyViewed = {
  KEY: 'satya_recently_viewed',
  MAX: 8,

  add(productId) {
    try {
      let items = JSON.parse(localStorage.getItem(this.KEY) || '[]');
      items = items.filter(id => id !== productId);
      items.unshift(productId);
      items = items.slice(0, this.MAX);
      localStorage.setItem(this.KEY, JSON.stringify(items));
    } catch (e) { /* ignore */ }
  },

  get() {
    try {
      const ids = JSON.parse(localStorage.getItem(this.KEY) || '[]');
      return ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    } catch (e) {
      return [];
    }
  }
};
