/* ============================================
   SREE SATYA SPORTS — Cart System
   LocalStorage-based Cart with WhatsApp Integration
   ============================================ */

const Cart = {
  STORAGE_KEY: 'satya_sports_cart',

  // Get cart items from LocalStorage
  getItems() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading cart:', e);
      return [];
    }
  },

  // Save cart to LocalStorage
  save(items) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
      this.updateBadge();
      this.dispatchEvent();
    } catch (e) {
      console.error('Error saving cart:', e);
    }
  },

  // Add item to cart
  addItem(product, quantity = 1) {
    const items = this.getItems();
    const existingIndex = items.findIndex(item => item.id === product.id);

    const stockLimit = product.stock !== undefined ? product.stock : 99;

    if (existingIndex > -1) {
      const newQty = items[existingIndex].quantity + quantity;
      if (newQty <= stockLimit) {
        items[existingIndex].quantity = newQty;
      } else {
        showToast(`Only ${stockLimit} items available`, 'warning');
        return false;
      }
    } else {
      if (stockLimit === 0) {
        showToast('This product is out of stock', 'error');
        return false;
      }
      items.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        mrp: product.mrp || product.price,
        discount: product.discount || 0,
        image: product.images && product.images.length > 0 ? product.images[0] : null,
        quantity: Math.min(quantity, stockLimit),
        stock: stockLimit
      });
    }

    this.save(items);
    showToast(`${product.name} added to cart!`, 'success');
    return true;
  },

  // Remove item from cart
  removeItem(productId) {
    const items = this.getItems().filter(item => item.id !== productId);
    this.save(items);
    showToast('Item removed from cart', 'info');
  },

  // Update item quantity
  updateQuantity(productId, newQuantity) {
    const items = this.getItems();
    const item = items.find(i => i.id === productId);
    if (item) {
      const stockLimit = item.stock !== undefined ? item.stock : 99;
      if (newQuantity <= 0) {
        this.removeItem(productId);
        return;
      }
      if (newQuantity > stockLimit) {
        showToast(`Only ${stockLimit} items available`, 'warning');
        return;
      }
      item.quantity = newQuantity;
      this.save(items);
    }
  },

  // Get total item count
  getCount() {
    return this.getItems().reduce((total, item) => total + item.quantity, 0);
  },

  // Get subtotal
  getSubtotal() {
    return this.getItems().reduce((total, item) => {
      const price = getDiscountedPrice(item);
      return total + (price * item.quantity);
    }, 0);
  },

  // Get total savings
  getSavings() {
    return this.getItems().reduce((total, item) => {
      if (item.discount > 0) {
        const savings = (item.price * item.discount / 100) * item.quantity;
        return total + Math.round(savings);
      }
      return total;
    }, 0);
  },

  // Get total
  getTotal() {
    return this.getSubtotal();
  },

  // Clear entire cart
  clear() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.updateBadge();
    this.dispatchEvent();
  },

  // Update cart badge in navbar
  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(badge => {
      if (count > 0) {
        badge.textContent = count > 99 ? '99+' : count;
        badge.style.display = 'flex';
        badge.classList.add('cart-badge-pop');
        setTimeout(() => badge.classList.remove('cart-badge-pop'), 400);
      } else {
        badge.style.display = 'none';
      }
    });
  },

  // Dispatch custom event for reactive updates
  dispatchEvent() {
    window.dispatchEvent(new CustomEvent('cartUpdated', {
      detail: {
        items: this.getItems(),
        count: this.getCount(),
        total: this.getTotal()
      }
    }));
  },

  // Generate WhatsApp message
  generateWhatsAppMessage(customerName, customerPhone, customerAddress, customerPin) {
    const items = this.getItems();
    if (items.length === 0) return '';

    const baseUrl = window.location.origin;

    let message = `*New Order — ${STORE_SETTINGS.name}*\n\n`;
    message += `*Customer:* ${customerName}\n`;
    message += `*Phone:* ${customerPhone}\n`;
    message += `*Address:* ${customerAddress}\n`;
    message += `*PIN:* ${customerPin}\n\n`;
    message += `*Order Details:*\n`;
    message += `─────────────────\n`;

    items.forEach((item, index) => {
      const price = getDiscountedPrice(item);
      message += `${index + 1}. ${item.name}\n`;
      message += `   Brand: ${item.brand}\n`;
      message += `   Qty: ${item.quantity} × ${formatPrice(price)}\n`;
      message += `   Subtotal: ${formatPrice(price * item.quantity)}\n`;
      message += `   Link: ${baseUrl}/pages/product.html?id=${item.id}\n\n`;
    });

    message += `─────────────────\n`;
    const savings = this.getSavings();
    if (savings > 0) {
      message += `*Savings:* ${formatPrice(savings)}\n`;
    }
    message += `*Total:* ${formatPrice(this.getTotal())}\n\n`;
    message += `Thank you!`;

    return message;
  },

  // Open WhatsApp with pre-filled message
  openWhatsApp(customerName, customerPhone, customerAddress, customerPin) {
    const message = this.generateWhatsAppMessage(customerName, customerPhone, customerAddress, customerPin);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsapp}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }
};

// Initialize cart badge on load
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();
});
