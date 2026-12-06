// ==========================================================================
// ZYNOXIS - Core E-Commerce State & UI Controller
// ==========================================================================

const STORAGE_KEYS = {
  CART: 'vv_cart_v1',
  WISHLIST: 'vv_wishlist_v1',
  ORDERS: 'vv_orders_v1'
};

// --- LocalStorage Helpers ---
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateBadges();
}

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(wishlist) {
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  updateBadges();
}

// --- Toast Notifications ---
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 250);
  }, 2600);
}

// --- Cart Operations ---
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === Number(productId));
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += Number(qty);
  } else {
    cart.push({ id: product.id, qty: Number(qty) });
  }
  saveCart(cart);
  showToast(`Added "${product.name}" to cart`);
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== Number(productId));
  saveCart(cart);
  showToast('Item removed from cart');
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === Number(productId));
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart(cart);
}

function getCartTotals(discountRate = 0) {
  const cart = getCart();
  let subtotal = 0;
  let itemCount = 0;

  cart.forEach(item => {
    const prod = PRODUCTS.find(p => p.id === item.id);
    if (prod) {
      subtotal += prod.price * item.qty;
      itemCount += item.qty;
    }
  });

  const discount = subtotal * discountRate;
  const taxable = Math.max(0, subtotal - discount);
  const shipping = taxable > 100 || taxable === 0 ? 0 : 9.99;
  const tax = taxable * 0.08;
  const total = taxable + shipping + tax;

  return { subtotal, discount, shipping, tax, total, itemCount };
}

// --- Wishlist Operations ---
function toggleWishlist(productId) {
  const id = Number(productId);
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  let wishlist = getWishlist();
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast(`Removed from wishlist`);
  } else {
    wishlist.push(id);
    showToast(`Saved "${product.name}" to wishlist`);
  }
  saveWishlist(wishlist);

  document.querySelectorAll(`.wishlist-toggle[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('active', wishlist.includes(id));
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = wishlist.includes(id) ? 'fas fa-heart' : 'far fa-heart';
    }
  });
}

// --- Header & Footer Injection ---
function renderLayout() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const topBanner = document.createElement('div');
  topBanner.className = 'top-banner';
  topBanner.innerHTML = `Free Express Shipping on orders over $100 • Use code <span>SAVE15</span> for 15% off`;

  const header = document.createElement('header');
  header.className = 'navbar';
  header.innerHTML = `
    <div class="container nav-container">
      <a href="index.html" class="logo">
        <i class="fas fa-bolt"></i> ZYNOXIS
      </a>

      <nav class="nav-links" id="nav-links">
        <a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a>
        <a href="shop.html" class="${currentPage === 'shop.html' ? 'active' : ''}">Shop</a>
        <a href="categories.html" class="${currentPage === 'categories.html' ? 'active' : ''}">Categories</a>
        <a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">About Us</a>
        <a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
      </nav>

      <div class="nav-actions">
        <form class="nav-search" id="global-search-form">
          <i class="fas fa-search"></i>
          <input type="text" id="global-search-input" placeholder="Search products..." aria-label="Search products">
        </form>

        <a href="wishlist.html" class="icon-btn" title="Wishlist" aria-label="Wishlist">
          <i class="far fa-heart"></i>
          <span class="badge" id="wishlist-badge">0</span>
        </a>

        <a href="cart.html" class="icon-btn" title="Shopping Cart" aria-label="Shopping Cart">
          <i class="fas fa-shopping-bag"></i>
          <span class="badge" id="cart-badge">0</span>
        </a>

        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">
          <i class="fas fa-bars"></i>
        </button>
      </div>
    </div>
  `;

  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3><i class="fas fa-bolt" style="color: var(--accent);"></i> ZYNOXIS</h3>
          <p style="font-size: 0.9rem; line-height: 1.7; margin-top: 0.75rem;">
            Curated everyday essentials across electronics, fashion, accessories, and modern living. Designed for performance, built to last.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="shop.html">Shop All Products</a></li>
            <li><a href="categories.html">Browse Categories</a></li>
            <li><a href="wishlist.html">My Wishlist</a></li>
          </ul>
        </div>
        <div>
          <h4>Customer Care</h4>
          <ul>
            <li><a href="cart.html">Shopping Cart</a></li>
            <li><a href="checkout.html">Checkout</a></li>
            <li><a href="about.html">About Our Brand</a></li>
            <li><a href="contact.html">Contact &amp; Support</a></li>
          </ul>
        </div>
        <div>
          <h4>Newsletter</h4>
          <p style="font-size: 0.88rem; margin-bottom: 0.85rem;">Subscribe for early access to drops and exclusive member discounts.</p>
          <form id="newsletter-form" style="display:flex; gap:0.5rem;">
            <input type="email" required placeholder="Enter your email" style="flex:1; padding:0.6rem 0.8rem; border-radius:6px; border:none;">
            <button type="submit" class="btn btn-primary btn-sm">Join</button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; ${new Date().getFullYear()} Zynoxis Online Shop.
      </div>
    </div>
  `;

  document.body.prepend(header);
  document.body.prepend(topBanner);
  document.body.appendChild(footer);

  // Quick View Modal container
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'quick-view-modal';
  modal.innerHTML = `
    <div class="modal-box">
      <button class="modal-close" id="modal-close-btn" aria-label="Close modal"><i class="fas fa-times"></i></button>
      <div id="quick-view-content"></div>
    </div>
  `;
  document.body.appendChild(modal);

  // Mobile Menu Event
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('open');
  });

  // Global Search Event
  document.getElementById('global-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('global-search-input').value.trim();
    if (query) {
      window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
    }
  });

  // Newsletter Event
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Subscribed! Check your inbox for 15% off.');
  });

  // Modal Close Events
  document.getElementById('modal-close-btn').addEventListener('click', closeQuickView);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeQuickView();
  });

  updateBadges();
}

function updateBadges() {
  const cartBadge = document.getElementById('cart-badge');
  const wishlistBadge = document.getElementById('wishlist-badge');

  if (cartBadge) {
    const totalItems = getCart().reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalItems;
  }
  if (wishlistBadge) {
    wishlistBadge.textContent = getWishlist().length;
  }
}

// --- Product Card Component ---
function createProductCardHTML(product) {
  const wishlist = getWishlist();
  const isWished = wishlist.includes(product.id);
  const badgeClass = product.badge === 'Sale' ? 'product-badge sale' : 'product-badge';

  return `
    <article class="product-card">
      ${product.badge ? `<span class="${badgeClass}">${product.badge}</span>` : ''}
      <button class="wishlist-toggle ${isWished ? 'active' : ''}" data-id="${product.id}" onclick="toggleWishlist(${product.id})" title="Toggle Wishlist">
        <i class="${isWished ? 'fas' : 'far'} fa-heart"></i>
      </button>

      <div class="product-img-wrap">
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        <button class="quick-view-btn" onclick="openQuickView(${product.id})">
          <i class="fas fa-eye"></i> Quick View
        </button>
      </div>

      <div class="product-body">
        <span class="product-cat">${product.category}</span>
        <h3 class="product-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <strong>${product.rating.toFixed(1)}</strong>
          <span>(${product.reviews} reviews)</span>
        </div>

        <div class="product-footer">
          <div class="price-box">
            <span class="price-current">$${product.price.toFixed(2)}</span>
            ${product.oldPrice ? `<span class="price-old">$${product.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="btn btn-dark btn-sm" onclick="addToCart(${product.id})">
            <i class="fas fa-cart-plus"></i> Add
          </button>
        </div>
      </div>
    </article>
  `;
}

// --- Quick View Modal ---
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === Number(productId));
  if (!product) return;

  const content = document.getElementById('quick-view-content');
  content.innerHTML = `
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1.75rem; align-items:center;">
      <img src="${product.image}" alt="${product.name}" style="border-radius:12px; width:100%; height:300px; object-fit:cover;">
      <div>
        <span class="product-cat">${product.category}</span>
        <h2 style="font-size:1.5rem; margin:0.35rem 0;">${product.name}</h2>
        <div class="product-rating">
          <i class="fas fa-star"></i> <strong>${product.rating}</strong> <span>(${product.reviews} reviews)</span>
        </div>
        <div style="font-size:1.5rem; font-weight:800; color:var(--accent); margin:0.75rem 0;">
          $${product.price.toFixed(2)}
          ${product.oldPrice ? `<span class="price-old" style="font-size:1rem; margin-left:0.5rem;">$${product.oldPrice.toFixed(2)}</span>` : ''}
        </div>
        <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:1.25rem;">${product.description}</p>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
            <i class="fas fa-shopping-bag"></i> Add to Cart
          </button>
          <a href="product.html?id=${product.id}" class="btn btn-outline">Full Details</a>
        </div>
      </div>
    </div>
  `;
  document.getElementById('quick-view-modal').classList.add('open');
}

function closeQuickView() {
  document.getElementById('quick-view-modal').classList.remove('open');
}

document.addEventListener('DOMContentLoaded', renderLayout);
