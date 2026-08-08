# Satya Sports — Premium Sports Equipment & Sportswear

**Live Website:** [satyasports.in](https://www.satyasports.in)

Welcome to the **Satya Sports** repository! This is a modern, responsive, and high-performance e-commerce frontend built for a premium sports store located in Rajam, Andhra Pradesh.

## 🚀 Overview

Satya Sports is a trusted sports goods dealer established in 2017. This web application serves as their digital storefront, allowing customers to browse high-quality sports equipment and sportswear, add items to their cart, and seamlessly finalize their orders directly via WhatsApp. 

The website is designed with a premium, luxurious feel, leveraging modern web technologies and animations to provide a top-tier user experience similar to major global sports brands.

## ✨ Key Features

- **Dynamic Product Catalog**: Products are fetched in real-time from a **Supabase** backend.
- **Advanced Filtering & Search**: Users can instantly search and filter products by category, brand, and price without page reloads.
- **WhatsApp Checkout**: A seamless cart system (using `localStorage`) that generates a formatted WhatsApp message with the user's order details for easy checkout.
- **Premium UI/UX**: Built with Tailwind CSS, featuring glassmorphism elements, soft shadows, and clean typography (Poppins & Inter).
- **Rich Animations**: Smooth scrolling, page transitions, and hover effects powered by **GSAP** and **AOS (Animate On Scroll)**.
- **Fully Responsive**: Mobile-first design ensuring a perfect layout across all devices from mobile phones to large desktop screens.
- **Image Optimization**: Ready for Cloudinary integration for lightning-fast image delivery.
- **SEO Optimized**: Includes meta tags, Open Graph tags, canonical URLs, and structured data schemas.

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Animations**: GSAP, AOS
- **Carousels**: Swiper.js
- **Icons**: Lucide Icons
- **Backend / Database**: Supabase (PostgreSQL) for product management
- **Storage**: Cloudinary (for optimized image hosting)

## 📂 Project Structure

```text
├── assets/             # Static assets like images and fonts
├── css/                # Custom CSS files (animations, overrides, responsive styles)
├── js/                 # JavaScript logic
│   ├── data/           # Data fetching (products, categories, brands) connecting to Supabase
│   ├── app.js          # Core application initialization
│   ├── cart.js         # Shopping cart logic (localStorage)
│   ├── config.js       # Configuration & Supabase setup
│   ├── filters.js      # Search and filter logic
│   ├── search.js       # Search bar functionality
│   └── ui.js           # UI interactions (modals, toasts, mobile menu)
├── pages/              # Additional HTML pages (Products, Sportswear, Admin)
├── index.html          # Main landing page
└── read.md             # Original project specification / prompt
```

## 🔧 Setup & Installation

To run this project locally, simply use a local development server (like Live Server in VS Code):

1. Clone the repository:
   ```bash
   git clone https://github.com/Bhaskar-tech1/Satya-Sports.git
   ```
2. Open the project folder in your preferred code editor.
3. Serve the directory using a local web server (e.g., `npx serve` or VS Code Live Server).
4. For backend data to load properly, ensure your Supabase details in `js/config.js` are correctly configured.

## 📞 Contact

**Location**: Shop No. 7, 9 & 10, Opposite Sampath Bhavan, Tirumala Complex, Sai Krishna Nagar, Rajam - 532127, Andhra Pradesh  
**Phone**: 09440433330  
**Business Hours**: Monday - Sunday, 8:30 AM – 8:30 PM  
**Instagram**: [@satya_sports_18](https://instagram.com/satya_sports_18)

---
*Built with passion for sports and premium web experiences.*
