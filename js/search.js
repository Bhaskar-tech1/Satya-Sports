/* ============================================
   SREE SATYA SPORTS — Search System
   Real-time Search with Debounce
   ============================================ */

const Search = {
  HISTORY_KEY: 'satya_search_history',
  MAX_HISTORY: 5,

  // Debounce utility
  debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  // Search products
  search(query, products) {
    if (!query || query.length < 2) return products;
    
    const q = query.toLowerCase().trim();
    const terms = q.split(/\s+/);

    return products.filter(product => {
      const searchText = `${product.name} ${product.brand} ${product.category} ${product.description} ${product.type}`.toLowerCase();
      return terms.every(term => searchText.includes(term));
    }).sort((a, b) => {
      // Prioritize exact name matches
      const aNameMatch = a.name.toLowerCase().includes(q) ? 1 : 0;
      const bNameMatch = b.name.toLowerCase().includes(q) ? 1 : 0;
      return bNameMatch - aNameMatch;
    });
  },

  // Highlight matching text
  highlight(text, query) {
    if (!query || query.length < 2) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark class="bg-yellow-100 text-dark px-0.5 rounded">$1</mark>');
  },

  // Save search to history
  saveToHistory(query) {
    if (!query || query.length < 2) return;
    try {
      let history = JSON.parse(localStorage.getItem(this.HISTORY_KEY) || '[]');
      history = history.filter(h => h !== query);
      history.unshift(query);
      history = history.slice(0, this.MAX_HISTORY);
      localStorage.setItem(this.HISTORY_KEY, JSON.stringify(history));
    } catch (e) { /* ignore */ }
  },

  // Get search history
  getHistory() {
    try {
      return JSON.parse(localStorage.getItem(this.HISTORY_KEY) || '[]');
    } catch (e) {
      return [];
    }
  },

  // Clear history
  clearHistory() {
    localStorage.removeItem(this.HISTORY_KEY);
  }
};
