/* ============================================
   SREE SATYA SPORTS — Product Data
   Now fetching entirely from Supabase!
   ============================================ */

let PRODUCTS = [];

// Fetch products from Supabase
async function fetchProducts() {
  try {
    if (!supabaseClient) {
      console.error("Supabase client not initialized!");
      return [];
    }

    const { data, error } = await supabaseClient
      .from('products')
      .select('*');

    if (error) {
      console.error("Error fetching products:", error);
      return [];
    }

    // Assign to global variable for backward compatibility with filters.js
    PRODUCTS = data;
    return data;
  } catch (err) {
    console.error("Unexpected error fetching products:", err);
    return [];
  }
}

// Helper function to get discounted price
function getDiscountedPrice(product) {
  // Our new Supabase schema directly stores 'price' as the final discounted price
  // and 'mrp' as the original price.
  return product.price || 0;
}

// Helper function to get stock status
function getStockStatus(product) {
  // Stock is removed from our schema temporarily, default to in-stock
  return 'in-stock';
}

// Helper function to get stock label
function getStockLabel(product) {
  return 'In Stock';
}

// Format price in Indian Rupees
function formatPrice(price) {
  return '₹' + Math.round(price).toLocaleString('en-IN');
}
