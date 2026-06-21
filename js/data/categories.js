/* ============================================
   SREE SATYA SPORTS — Categories Data
   ============================================ */

const EQUIPMENT_CATEGORIES = [
  { id: "cricket", name: "Cricket", icon: "trophy", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011945/hipr5uh1rsgj5wzs9biq.jpg", description: "Bats, Balls, Gloves, Pads & More" },
  { id: "football", name: "Football", icon: "circle", image: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=800&h=600&fit=crop", description: "Footballs, Boots, Shin Guards" },
  { id: "basketball", name: "Basketball", icon: "target", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop", description: "Balls, Shoes & Accessories" },
  { id: "badminton", name: "Badminton", icon: "feather", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011971/kbzf7vif3awacqqwur4v.jpg", description: "Rackets, Shuttlecocks & Shoes" },
  { id: "volleyball", name: "Volleyball", icon: "activity", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011959/bnzuwac8hnhdqgoouqbn.jpg", description: "Balls, Nets & Knee Pads" },
  { id: "tennis", name: "Tennis", icon: "zap", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&h=600&fit=crop", description: "Rackets, Balls & Grips" },
  { id: "gym", name: "Gym & Fitness", icon: "dumbbell", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011978/sq518uryfqbnlgcmlson.jpg", description: "Weights, Mats & Bands" },
  { id: "accessories", name: "Accessories", icon: "shopping-bag", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop", description: "Bottles, Bags & Wristbands" },
  { id: "indoor sports", name: "Indoor Sports", icon: "home", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011983/bq0z8shss4xmjs7ahvuc.jpg", description: "Table Tennis, Carrom & Chess" },
];

const SPORTSWEAR_CATEGORIES = [
  { id: "t-shirt", name: "T-Shirt", icon: "shirt", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop", description: "Dri-Fit & Performance Tees" },
  { id: "trackpants", name: "Trackpants", icon: "move", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop", description: "Joggers & Training Pants" },
  { id: "shorts", name: "Shorts", icon: "sun", image: "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=800&h=600&fit=crop", description: "Running & Gym Shorts" },
  { id: "jacket", name: "Jacket", icon: "layers", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=600&fit=crop", description: "Performance Jackets" },
  { id: "sweatshirt", name: "Sweatshirt", icon: "package", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=600&fit=crop", description: "Pullovers & Hoodies" },
  { id: "tights", name: "Tights", icon: "activity", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop", description: "Compression & Activewear Tights" }
];

// Home page categories (featured)
const HOME_CATEGORIES = [
  { id: "cricket", name: "Cricket", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011945/hipr5uh1rsgj5wzs9biq.jpg", count: "Shop Now", linkType: "equipment" },
  { id: "volleyball", name: "Volleyball", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011959/bnzuwac8hnhdqgoouqbn.jpg", count: "Shop Now", linkType: "equipment" },
  { id: "badminton", name: "Badminton", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011971/kbzf7vif3awacqqwur4v.jpg", count: "Shop Now", linkType: "equipment" },
  { id: "gym", name: "Gym & Fitness", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011978/sq518uryfqbnlgcmlson.jpg", count: "Shop Now", linkType: "equipment" },
  { id: "indoor sports", name: "Indoor Sports", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011983/bq0z8shss4xmjs7ahvuc.jpg", count: "Shop Now", linkType: "equipment" },
  { id: "t-shirt", name: "T-Shirts", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011989/caqu0snkdrgfurtuz8y6.jpg", count: "Shop Now", linkType: "sportswear" },
  { id: "trackpants", name: "Trackpants", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011992/uduinoioapgwozpjemwa.png", count: "Shop Now", linkType: "sportswear" },
  { id: "shorts", name: "Shorts", image: "https://res.cloudinary.com/dplgrdf2f/image/upload/f_auto,q_auto,w_800/v1782011995/gxp0cj0iszys96j6hgp9.png", count: "Shop Now", linkType: "sportswear" }
];

function getCategoryCount(categoryName, type) {
  return PRODUCTS.filter(p => 
    p.category.toLowerCase() === categoryName.toLowerCase() && 
    (type ? p.type === type : true)
  ).length;
}
