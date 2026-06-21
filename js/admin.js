/* ============================================
   ADMIN DASHBOARD LOGIC
   ============================================ */

const Admin = {
  products: [],
  filteredProducts: [],
  displayedCount: 0,
  PAGE_SIZE: 15,

  // Filter state
  typeFilter: 'all',
  stockFilter: 'all',

  equipmentCategories: [
    "Cricket", "Football", "Basketball", "Badminton", "Volleyball", "Tennis", "Gym & Fitness", "Accessories", "Indoor Sports", "Other"
  ],
  sportswearCategories: [
    "T-Shirt", "Trackpants", "Shorts", "Jacket", "Sweatshirt", "Tights", "Other"
  ],

  // ===================== AUTH =====================
  login(e) {
    e.preventDefault();
    const user = document.getElementById('admin-username').value.trim();
    const pass = document.getElementById('admin-password').value.trim();

    if (user === 'admin' && pass === 'admin123') {
      document.getElementById('login-modal').classList.remove('active');
      document.getElementById('admin-dashboard').classList.add('active');
      this.init();
    } else {
      document.getElementById('login-error').classList.remove('hidden');
    }
  },

  logout() {
    document.getElementById('admin-username').value = '';
    document.getElementById('admin-password').value = '';
    document.getElementById('login-error').classList.add('hidden');
    document.getElementById('admin-dashboard').classList.remove('active');
    document.getElementById('login-modal').classList.add('active');
  },

  // ===================== INIT =====================
  async init() {
    if (window.lucide) lucide.createIcons();
    await this.fetchProducts();
  },

  async fetchProducts() {
    this.showLoading();

    try {
      const { data, error } = await supabaseClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      this.products = data || [];
      this.applyFilters();
      this.updateStats();
    } catch (err) {
      console.error('Error fetching products:', err);
      document.getElementById('admin-table-body').innerHTML =
        `<tr><td colspan="5" class="px-5 py-8 text-center text-red-500 text-sm">Failed to load products. Please refresh.</td></tr>`;
      document.getElementById('admin-card-list').innerHTML =
        `<p class="text-center text-red-500 text-sm py-8">Failed to load products. Please refresh.</p>`;
    }
  },

  showLoading() {
    document.getElementById('admin-table-body').innerHTML = `
      <tr>
        <td colspan="5" class="px-5 py-10 text-center text-gray-500 text-sm">
          <div class="flex flex-col items-center"><div class="w-8 h-8 border-3 border-gray-200 border-t-primary rounded-full animate-spin mb-2" style="border-width:3px;border-top-color:var(--primary);"></div><p>Loading products...</p></div>
        </td>
      </tr>`;
    document.getElementById('admin-card-list').innerHTML = `
      <div class="text-center text-gray-500 text-sm py-10">
        <div class="w-8 h-8 border-3 border-gray-200 border-t-primary rounded-full animate-spin mb-2 mx-auto" style="border-width:3px;border-top-color:var(--primary);"></div><p>Loading products...</p>
      </div>`;
  },

  // ===================== STATS =====================
  updateStats() {
    document.getElementById('stat-total').textContent = this.products.length;
    document.getElementById('stat-equipment').textContent = this.products.filter(p => p.type === 'equipment').length;
    document.getElementById('stat-sportswear').textContent = this.products.filter(p => p.type === 'sportswear').length;
  },

  // ===================== FILTERS =====================
  setTypeFilter(type) {
    // Toggle off if already active (go back to 'all')
    if (this.typeFilter === type && type !== 'all') {
      this.typeFilter = 'all';
    } else {
      this.typeFilter = type;
    }
    document.querySelectorAll('[data-filter]').forEach(el => {
      el.classList.toggle('active', el.dataset.filter === this.typeFilter);
    });
    this.applyFilters();
  },

  setStockFilter(filter) {
    // Toggle off if already active (go back to 'all')
    if (this.stockFilter === filter && filter !== 'all') {
      this.stockFilter = 'all';
    } else {
      this.stockFilter = filter;
    }
    document.querySelectorAll('[data-stock-filter]').forEach(el => {
      el.classList.toggle('active', el.dataset.stockFilter === this.stockFilter);
    });
    this.applyFilters();
  },

  applyFilters() {
    const query = (document.getElementById('admin-search')?.value || '').toLowerCase();
    let results = [...this.products];

    // Text search
    if (query) {
      results = results.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        (p.category || '').toLowerCase().includes(query)
      );
    }

    // Type filter
    if (this.typeFilter !== 'all') {
      results = results.filter(p => p.type === this.typeFilter);
    }

    // Stock filter
    if (this.stockFilter === 'in-stock') {
      results = results.filter(p => p.stock !== 0);
    } else if (this.stockFilter === 'out-of-stock') {
      results = results.filter(p => p.stock === 0);
    }

    this.filteredProducts = results;
    this.displayedCount = 0;
    this.loadMore();
  },

  // ===================== LOAD MORE =====================
  loadMore() {
    const start = this.displayedCount;
    const end = Math.min(start + this.PAGE_SIZE, this.filteredProducts.length);
    const batch = this.filteredProducts.slice(start, end);

    if (start === 0) {
      // First batch: clear and render
      this.renderDesktopTable(batch, true);
      this.renderMobileCards(batch, true);
    } else {
      // Subsequent batches: append
      this.renderDesktopTable(batch, false);
      this.renderMobileCards(batch, false);
    }

    this.displayedCount = end;
    this.updateCounts();
    this.updateLoadMoreButton();
    if (window.lucide) lucide.createIcons();
  },

  updateCounts() {
    document.getElementById('shown-count').textContent = this.displayedCount;
    document.getElementById('total-filtered-count').textContent = this.filteredProducts.length;
  },

  updateLoadMoreButton() {
    const wrap = document.getElementById('load-more-wrap');
    if (this.displayedCount < this.filteredProducts.length) {
      wrap.classList.remove('hidden');
      const remaining = this.filteredProducts.length - this.displayedCount;
      document.getElementById('load-more-btn').textContent = `Load More (${remaining} remaining)`;
    } else {
      wrap.classList.add('hidden');
    }
  },

  // ===================== DESKTOP TABLE RENDER =====================
  renderDesktopTable(batch, clear) {
    const tbody = document.getElementById('admin-table-body');
    if (clear) tbody.innerHTML = '';

    if (this.filteredProducts.length === 0 && clear) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-5 py-8 text-center text-gray-500 text-sm">No products match your filters.</td></tr>`;
      return;
    }

    const rows = batch.map(p => {
      const isOutOfStock = p.stock === 0;
      const imgSrc = p.images && p.images.length ? p.images[0] : '';
      const discount = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
      return `
      <tr class="hover:bg-gray-50/80 transition-colors">
        <td class="px-5 py-3">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 bg-gray-100 rounded-lg overflow-hidden shrink-0">
              ${imgSrc ? `<img src="${this.getThumbUrl(imgSrc)}" alt="${p.name}" class="w-full h-full object-cover" loading="lazy" decoding="async">` : ''}
            </div>
            <div class="min-w-0">
              <p class="text-[11px] font-bold uppercase" style="color:var(--primary);">${p.brand}</p>
              <p class="font-medium text-dark text-sm truncate max-w-[220px]">${p.name}</p>
            </div>
          </div>
        </td>
        <td class="px-5 py-3">
          <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${p.type === 'equipment' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'} capitalize">${p.type}</span>
          <p class="text-xs text-gray-500 mt-0.5">${p.category || '-'}</p>
        </td>
        <td class="px-5 py-3">
          <span class="font-bold text-dark text-sm font-number">₹${(p.price || 0).toLocaleString()}</span>
          ${p.mrp > p.price ? `<span class="text-xs text-gray-400 line-through ml-1 font-number">₹${(p.mrp || 0).toLocaleString()}</span>` : ''}
          ${discount > 0 ? `<span class="text-[10px] font-bold ml-1" style="color:var(--success);">-${discount}%</span>` : ''}
        </td>
        <td class="px-5 py-3 text-center">
          <span class="status-badge ${isOutOfStock ? 'out-of-stock' : 'in-stock'}">${isOutOfStock ? 'Out of Stock' : 'In Stock'}</span>
        </td>
        <td class="px-5 py-3">
          <div class="flex items-center justify-center gap-1">
            <button onclick="Admin.toggleStock('${p.id}')" class="w-8 h-8 flex items-center justify-center rounded-lg ${isOutOfStock ? 'text-green-600 hover:bg-green-50' : 'text-amber-600 hover:bg-amber-50'} transition-colors" title="${isOutOfStock ? 'Mark In Stock' : 'Mark Out of Stock'}">
              <i data-lucide="${isOutOfStock ? 'package-check' : 'package-x'}" class="w-4 h-4"></i>
            </button>
            <button onclick="Admin.openEditModal('${p.id}')" class="w-8 h-8 flex items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50 transition-colors" title="Edit">
              <i data-lucide="edit-2" class="w-4 h-4"></i>
            </button>
            <button onclick="Admin.deleteProduct('${p.id}')" class="w-8 h-8 flex items-center justify-center rounded-lg text-red-600 hover:bg-red-50 transition-colors" title="Delete">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>`;
    }).join('');

    tbody.insertAdjacentHTML('beforeend', rows);
  },

  // ===================== MOBILE CARD RENDER =====================
  renderMobileCards(batch, clear) {
    const container = document.getElementById('admin-card-list');
    if (clear) container.innerHTML = '';

    if (this.filteredProducts.length === 0 && clear) {
      container.innerHTML = `<p class="text-center text-gray-500 text-sm py-8">No products match your filters.</p>`;
      return;
    }

    const cards = batch.map(p => {
      const isOutOfStock = p.stock === 0;
      const imgSrc = p.images && p.images.length ? p.images[0] : '';
      const discount = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
      return `
      <div class="admin-product-card">
        <div class="flex gap-3 mb-3">
          <div class="w-14 h-14 bg-gray-100 rounded-lg overflow-hidden shrink-0">
            ${imgSrc ? `<img src="${this.getThumbUrl(imgSrc)}" alt="${p.name}" class="w-full h-full object-cover" loading="lazy" decoding="async">` : ''}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-[11px] font-bold uppercase" style="color:var(--primary);">${p.brand}</p>
            <p class="font-medium text-dark text-sm leading-tight line-clamp-2">${p.name}</p>
            <div class="flex items-center gap-2 mt-1">
              <span class="font-bold text-dark text-sm font-number">₹${(p.price || 0).toLocaleString()}</span>
              ${p.mrp > p.price ? `<span class="text-xs text-gray-400 line-through font-number">₹${(p.mrp || 0).toLocaleString()}</span>` : ''}
              ${discount > 0 ? `<span class="text-[10px] font-bold" style="color:var(--success);">-${discount}%</span>` : ''}
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${p.type === 'equipment' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'} capitalize">${p.type}</span>
            <span class="status-badge ${isOutOfStock ? 'out-of-stock' : 'in-stock'}">${isOutOfStock ? 'Out of Stock' : 'In Stock'}</span>
          </div>
          <div class="flex items-center gap-0.5">
            <button onclick="Admin.toggleStock('${p.id}')" class="w-9 h-9 flex items-center justify-center rounded-lg ${isOutOfStock ? 'text-green-600 hover:bg-green-50' : 'text-amber-600 hover:bg-amber-50'} transition-colors" title="${isOutOfStock ? 'Mark In Stock' : 'Mark Out of Stock'}">
              <i data-lucide="${isOutOfStock ? 'package-check' : 'package-x'}" class="w-4 h-4"></i>
            </button>
            <button onclick="Admin.openEditModal('${p.id}')" class="w-9 h-9 flex items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50 transition-colors" title="Edit">
              <i data-lucide="edit-2" class="w-4 h-4"></i>
            </button>
            <button onclick="Admin.deleteProduct('${p.id}')" class="w-9 h-9 flex items-center justify-center rounded-lg text-red-600 hover:bg-red-50 transition-colors" title="Delete">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      </div>`;
    }).join('');

    container.insertAdjacentHTML('beforeend', cards);
  },

  // ===================== TOGGLE STOCK =====================
  async toggleStock(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) return;

    const newStock = product.stock === 0 ? 10 : 0;
    const action = newStock === 0 ? 'mark as Out of Stock' : 'mark as In Stock';
    
    this.showConfirmModal(
      'Update Stock Status',
      `Are you sure you want to ${action} "${product.name}"?`,
      newStock === 0 ? 'alert-triangle' : 'package-check',
      newStock === 0 ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600',
      newStock === 0 ? '#d97706' : '#16a34a',
      'Update Stock',
      async () => {
        try {
          const { error } = await supabaseClient
            .from('products')
            .update({ stock: newStock })
            .eq('id', id);

          if (error) throw error;

          product.stock = newStock;
          this.applyFilters();
          this.showToast(newStock === 0 ? 'Marked as Out of Stock' : 'Marked as In Stock', 'success');
        } catch (err) {
          console.error('Stock toggle error:', err);
          if (err.message && err.message.includes('stock')) {
            this.showToast('Stock column not found. Please add it in Supabase SQL Editor.', 'error');
          } else {
            this.showToast('Failed to update stock: ' + err.message, 'error');
          }
        }
      }
    );
  },

  // ===================== DELETE =====================
  async deleteProduct(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) return;
    
    this.showConfirmModal(
      'Delete Product',
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
      'trash-2',
      'bg-red-100 text-red-600',
      '#dc2626',
      'Delete Product',
      async () => {
        try {
          const { error } = await supabaseClient
            .from('products')
            .delete()
            .eq('id', id);

          if (error) throw error;

          this.products = this.products.filter(p => p.id !== id);
          this.updateStats();
          this.applyFilters();
          this.showToast('Product deleted successfully', 'success');
        } catch (err) {
          console.error('Delete error:', err);
          this.showToast('Failed to delete product: ' + err.message, 'error');
        }
      }
    );
  },



  // ===================== EDIT =====================
  openEditModal(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('edit-id').value = product.id;
    document.getElementById('edit-name').value = product.name || '';
    document.getElementById('edit-brand').value = product.brand || '';
    document.getElementById('edit-type').value = product.type || 'equipment';

    this.updateEditCategories();
    // Set category after populating dropdown
    setTimeout(() => {
      document.getElementById('edit-category').value = product.category || '';
    }, 0);

    document.getElementById('edit-mrp').value = product.mrp || 0;
    document.getElementById('edit-price').value = product.price || 0;
    document.getElementById('edit-description').value = product.description || '';

    // Stock toggle
    const toggle = document.getElementById('edit-stock-toggle');
    if (product.stock === 0) {
      toggle.classList.remove('active');
    } else {
      toggle.classList.add('active');
    }

    document.getElementById('edit-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
  },

  closeEditModal() {
    document.getElementById('edit-modal').classList.remove('active');
  },

  updateEditCategories() {
    const type = document.getElementById('edit-type').value;
    const categorySelect = document.getElementById('edit-category');
    const categories = type === 'sportswear' ? this.sportswearCategories : this.equipmentCategories;
    categorySelect.innerHTML = categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
  },

  async saveEdit(e) {
    e.preventDefault();
    const btn = document.getElementById('edit-save-btn');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `<span class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span> Saving...`;
    btn.disabled = true;

    const id = document.getElementById('edit-id').value;
    const isInStock = document.getElementById('edit-stock-toggle').classList.contains('active');

    const baseData = {
      name: document.getElementById('edit-name').value.trim(),
      brand: document.getElementById('edit-brand').value.trim(),
      type: document.getElementById('edit-type').value,
      category: document.getElementById('edit-category').value,
      mrp: parseInt(document.getElementById('edit-mrp').value) || 0,
      price: parseInt(document.getElementById('edit-price').value) || 0,
      description: document.getElementById('edit-description').value.trim()
    };

    try {
      // Try saving with stock column first
      const { error } = await supabaseClient
        .from('products')
        .update({ ...baseData, stock: isInStock ? 10 : 0 })
        .eq('id', id);

      if (error) {
        if (error.message && error.message.includes('stock')) {
          // Stock column doesn't exist yet — retry without it
          const { error: retryError } = await supabaseClient
            .from('products')
            .update(baseData)
            .eq('id', id);
          if (retryError) throw retryError;
        } else {
          throw error;
        }
      } else {
        // Stock update succeeded — update local state with stock value
        const index = this.products.findIndex(p => p.id === id);
        if (index > -1) {
          this.products[index].stock = isInStock ? 10 : 0;
        }
      }

      // Update local state with base data
      const index = this.products.findIndex(p => p.id === id);
      if (index > -1) {
        this.products[index] = { ...this.products[index], ...baseData };
      }

      this.updateStats();
      this.applyFilters();
      this.closeEditModal();
      this.showToast('Product updated successfully', 'success');
    } catch (err) {
      console.error('Update error:', err);
      this.showToast('Failed to update product: ' + err.message, 'error');
    } finally {
      btn.innerHTML = originalHTML;
      btn.disabled = false;
      if (window.lucide) lucide.createIcons();
    }
  }
};

// Toast notification system
Admin.showToast = function(message, type = 'success') {
  // Remove any existing toast
  const existing = document.getElementById('admin-toast');
  if (existing) existing.remove();

  const bgColor = type === 'success' ? '#22C55E' : type === 'error' ? '#EF4444' : '#3B82F6';
  const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info';

  const toast = document.createElement('div');
  toast.id = 'admin-toast';
  toast.style.cssText = `
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(20px);
    background: ${bgColor}; color: white; padding: 12px 24px; border-radius: 12px;
    font-size: 14px; font-weight: 600; z-index: 9999; display: flex; align-items: center; gap: 8px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.2); opacity: 0;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    font-family: 'Inter', sans-serif; max-width: 90vw;
  `;
  toast.innerHTML = `<i data-lucide="${icon}" style="width:18px;height:18px;"></i> ${message}`;
  document.body.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  // Auto remove after 3s
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

// Helper: generate small thumbnail URL for faster loading
Admin.getThumbUrl = function(url) {
  if (!url) return '';
  // Shopify CDN: append width parameter
  if (url.includes('shopify.com') || url.includes('cdn.shopify')) {
    return url.includes('?') ? url + '&width=80' : url + '?width=80';
  }
  // Cloudinary: add resize transform
  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', '/upload/w_80,h_80,c_fill/');
  }
  return url;
};

// ===================== CUSTOM CONFIRM MODAL =====================
Admin.showConfirmModal = function(title, message, iconName, iconClass, btnColor, btnText, onConfirm) {
  const modal = document.getElementById('confirm-modal');
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  
  const iconWrapper = document.getElementById('confirm-icon-wrapper');
  iconWrapper.className = `w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${iconClass}`;
  
  const iconEl = document.getElementById('confirm-icon');
  iconEl.setAttribute('data-lucide', iconName);
  
  const actionBtn = document.getElementById('confirm-action-btn');
  actionBtn.style.backgroundColor = btnColor;
  actionBtn.textContent = btnText;
  
  // Remove old event listeners
  const newBtn = actionBtn.cloneNode(true);
  newBtn.disabled = false; // Reset disabled state from previous uses
  actionBtn.parentNode.replaceChild(newBtn, actionBtn);
  
  newBtn.addEventListener('click', async () => {
    newBtn.innerHTML = `<span class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span> Processing...`;
    newBtn.disabled = true;
    await onConfirm();
    Admin.closeConfirmModal();
  });
  
  modal.classList.add('active');
  if (window.lucide) lucide.createIcons();
};

Admin.closeConfirmModal = function() {
  document.getElementById('confirm-modal').classList.remove('active');
};

// Initialize icons on page load
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
});
