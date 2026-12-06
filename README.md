# Zynoxis Online Shop

**Category:** Frontend Development  
**Project Type:** Frontend Only  
**Backend:** None  
**Database:** None (`LocalStorage`)  
**GitHub Repository:** `https://github.com/your-username/online-shopping-website` *(Replace with your GitHub repository URL)*

---

## Short Description
A modern and responsive e-commerce website built using **HTML5**, **CSS3**, and **Vanilla JavaScript**. It allows users to browse products, search, filter, view product details, manage their shopping cart, save wishlist items, and complete a simulated checkout experience.

## Technologies Used
- **HTML5** (Semantic multi-page architecture)
- **CSS3** (Custom properties, CSS Grid, Flexbox, keyframe animations, responsive media queries)
- **JavaScript (Vanilla ES6+)** (DOM rendering, real-time filtering, sorting, cart/wishlist calculations)
- **LocalStorage API** (Persistent shopping cart, wishlist, and order history across page reloads)
- **Font Awesome 6** & **Google Fonts (`Plus Jakarta Sans`)**

## Project Structure
```text
online-shopping-website/
├── index.html          # Homepage (Hero, Categories, Trending Products, Promo Banner)
├── shop.html           # Product Catalog with Search, Category/Price Filters & Sorting
├── product.html        # Dynamic Product Details & Related Items
├── categories.html     # Dedicated Categories Overview
├── wishlist.html       # Saved Favorite Products (LocalStorage)
├── cart.html           # Interactive Shopping Cart with Quantity Controls & Promo Codes
├── checkout.html       # Customer Shipping Form, Order Summary & Confirmation
├── about.html          # Brand Story & Core Values
├── contact.html        # Interactive Contact & Support Form
├── css/
│   └── style.css       # Complete Responsive Stylesheet
├── js/
│   ├── products.js     # Product Catalog Dataset
│   └── app.js          # Shared State, Cart/Wishlist Logic, Quick View Modal & Layout
├── assets/
│   └── screenshots/    # Place your project screenshots here
└── README.md
```

## Screenshots
- **Main Screenshot:** `assets/screenshots/homepage.png` *(Upload homepage screenshot)*
- **Additional Screenshots:**
  - `assets/screenshots/product-listing.png` *(Product listing & filters)*
  - `assets/screenshots/product-details.png` *(Product details view)*
  - `assets/screenshots/shopping-cart.png` *(Shopping cart & promo code)*
  - `assets/screenshots/checkout.png` *(Checkout & confirmation)*
  - `assets/screenshots/mobile-responsive.png` *(Mobile responsive layout)*

## How to Run Locally
1. Extract the `.zip` archive.
2. Open `index.html` directly in any modern web browser (or run via VS Code Live Server).
3. Test adding products to the cart/wishlist, applying promo code `SAVE15` in `cart.html`, and completing an order in `checkout.html`.
