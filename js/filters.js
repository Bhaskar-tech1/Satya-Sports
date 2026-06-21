/* ============================================
   SREE SATYA SPORTS — Filter System
   Multi-select Filters with URL Sync
   ============================================ */

const Filters = {
  state: {
    categories: [],
    brands: [],
    priceMin: 0,
    priceMax: 20000,
    inStockOnly: false,
    sortBy: 'default',
    search: '',
    type: '' // 'equipment' or 'sportswear'
  },

  // Initialize from URL params
  initFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('category')) this.state.categories = params.get('category').split(',');
    if (params.get('brand')) this.state.brands = params.get('brand').split(',');
    if (params.get('min')) this.state.priceMin = parseInt(params.get('min'));
    if (params.get('max')) this.state.priceMax = parseInt(params.get('max'));
    if (params.get('stock')) this.state.inStockOnly = params.get('stock') === 'true';
    if (params.get('sort')) this.state.sortBy = params.get('sort');
    if (params.get('search')) this.state.search = params.get('search');
    if (params.get('type')) this.state.type = params.get('type');
  },

  // Sync state to URL
  syncToURL() {
    const params = new URLSearchParams();
    if (this.state.categories.length) params.set('category', this.state.categories.join(','));
    if (this.state.brands.length) params.set('brand', this.state.brands.join(','));
    if (this.state.priceMin > 0) params.set('min', this.state.priceMin);
    if (this.state.priceMax < 20000) params.set('max', this.state.priceMax);
    if (this.state.inStockOnly) params.set('stock', 'true');
    if (this.state.sortBy !== 'default') params.set('sort', this.state.sortBy);
    if (this.state.search) params.set('search', this.state.search);
    if (this.state.type) params.set('type', this.state.type);

    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  },

  // Apply all filters to products
  apply(products) {
    let filtered = [...products];

    // Filter by type
    if (this.state.type) {
      filtered = filtered.filter(p => p.type === this.state.type);
    }

    // Filter by search
    if (this.state.search) {
      filtered = Search.search(this.state.search, filtered);
    }

    // Filter by categories
    if (this.state.categories.length > 0) {
      filtered = filtered.filter(p =>
        this.state.categories.some(cat => p.category.toLowerCase() === cat.toLowerCase())
      );
    }

    // Filter by brands
    if (this.state.brands.length > 0) {
      filtered = filtered.filter(p =>
        this.state.brands.some(brand => p.brand.toLowerCase() === brand.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(p => {
      const price = getDiscountedPrice(p);
      return price >= this.state.priceMin && price <= this.state.priceMax;
    });

    // Filter by stock
    if (this.state.inStockOnly) {
      filtered = filtered.filter(p => p.stock > 0);
    }

    // Sort
    filtered = this.sort(filtered);

    return filtered;
  },

  // Sort products
  sort(products) {
    switch (this.state.sortBy) {
      case 'price-low':
        return products.sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b));
      case 'price-high':
        return products.sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a));
      case 'newest':
        return products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'name-az':
        return products.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-za':
        return products.sort((a, b) => b.name.localeCompare(a.name));
      case 'discount':
        return products.sort((a, b) => b.discount - a.discount);
      default:
        // Randomize (shuffle) for a fresh look every time
        for (let i = products.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [products[i], products[j]] = [products[j], products[i]];
        }
        return products;
    }
  },

  // Toggle category filter
  toggleCategory(category) {
    const idx = this.state.categories.indexOf(category);
    if (idx > -1) {
      this.state.categories.splice(idx, 1);
    } else {
      this.state.categories.push(category);
    }
    this.syncToURL();
  },

  // Toggle brand filter
  toggleBrand(brand) {
    const idx = this.state.brands.indexOf(brand);
    if (idx > -1) {
      this.state.brands.splice(idx, 1);
    } else {
      this.state.brands.push(brand);
    }
    this.syncToURL();
  },

  // Set sort
  setSort(sortBy) {
    this.state.sortBy = sortBy;
    this.syncToURL();
  },

  // Set search
  setSearch(query) {
    this.state.search = query;
    this.syncToURL();
  },

  // Set price range
  setPriceRange(min, max) {
    this.state.priceMin = min;
    this.state.priceMax = max;
    this.syncToURL();
  },

  // Toggle stock filter
  toggleStockOnly() {
    this.state.inStockOnly = !this.state.inStockOnly;
    this.syncToURL();
  },

  // Clear all filters
  clearAll() {
    this.state.categories = [];
    this.state.brands = [];
    this.state.priceMin = 0;
    this.state.priceMax = 20000;
    this.state.inStockOnly = false;
    this.state.sortBy = 'default';
    this.state.search = '';
    this.syncToURL();
  },

  // Check if any filters are active
  hasActiveFilters() {
    return this.state.categories.length > 0 ||
           this.state.brands.length > 0 ||
           this.state.priceMin > 0 ||
           this.state.priceMax < 20000 ||
           this.state.inStockOnly ||
           this.state.sortBy !== 'default' ||
           this.state.search !== '';
  },

  // Get active filter count
  getActiveCount() {
    let count = 0;
    count += this.state.categories.length;
    count += this.state.brands.length;
    if (this.state.priceMin > 0 || this.state.priceMax < 20000) count++;
    if (this.state.inStockOnly) count++;
    if (this.state.search) count++;
    return count;
  },

  // Generate active filter chips HTML
  getFilterChipsHTML() {
    const chips = [];

    this.state.categories.forEach(cat => {
      chips.push(`<span class="filter-chip active" onclick="Filters.toggleCategory('${cat}'); renderProducts();">${cat} <i data-lucide="x" class="w-3 h-3"></i></span>`);
    });

    this.state.brands.forEach(brand => {
      chips.push(`<span class="filter-chip active" onclick="Filters.toggleBrand('${brand}'); renderProducts();">${brand} <i data-lucide="x" class="w-3 h-3"></i></span>`);
    });

    if (this.state.inStockOnly) {
      chips.push(`<span class="filter-chip active" onclick="Filters.toggleStockOnly(); renderProducts();">In Stock <i data-lucide="x" class="w-3 h-3"></i></span>`);
    }

    if (this.state.search) {
      chips.push(`<span class="filter-chip active" onclick="Filters.setSearch(''); document.getElementById('product-search')&&(document.getElementById('product-search').value=''); renderProducts();">"${this.state.search}" <i data-lucide="x" class="w-3 h-3"></i></span>`);
    }

    if (chips.length > 0) {
      chips.push(`<button class="text-sm text-primary font-medium hover:underline ml-2" onclick="Filters.clearAll(); renderProducts();">Clear All</button>`);
    }

    return chips.join('');
  }
};
