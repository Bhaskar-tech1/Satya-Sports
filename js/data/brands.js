/* ============================================
   SREE SATYA SPORTS — Brands Data
   ============================================ */

const BRANDS = [
  { id: "technosport", name: "Technosport", logo: "https://upload.wikimedia.org/wikipedia/commons/4/41/Technosport_Logo.jpg", category: "Sportswear" },
  { id: "sg", name: "SG", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/66/SG_Cricket_logo.svg/200px-SG_Cricket_logo.svg.png", category: "Cricket" },
  { id: "ss", name: "SS", logo: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=120&h=60&fit=crop", category: "Cricket" },
  { id: "mrf", name: "MRF", logo: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=120&h=60&fit=crop", category: "Cricket" },
  { id: "cosco", name: "Cosco", logo: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=120&h=60&fit=crop", category: "Multi-Sport" },
  { id: "nivia", name: "Nivia", logo: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=120&h=60&fit=crop", category: "Multi-Sport" },
  { id: "yonex", name: "Yonex", logo: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=120&h=60&fit=crop", category: "Badminton" },
  { id: "li-ning", name: "Li-Ning", logo: "https://images.unsplash.com/photo-1613918431703-aa50889e3be2?w=120&h=60&fit=crop", category: "Badminton" },
  { id: "puma", name: "Puma", logo: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=120&h=60&fit=crop", category: "Multi-Sport" },
  { id: "adidas", name: "Adidas", logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&h=60&fit=crop", category: "Multi-Sport" },
  { id: "nike", name: "Nike", logo: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=120&h=60&fit=crop", category: "Multi-Sport" },
  { id: "reebok", name: "Reebok", logo: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=120&h=60&fit=crop", category: "Fitness" }
];

function getUniqueBrands(type) {
  const filtered = type ? PRODUCTS.filter(p => p.type === type) : PRODUCTS;
  return [...new Set(filtered.map(p => p.brand))].sort();
}
