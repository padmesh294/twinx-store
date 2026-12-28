/* ==========================================================================
   TWINX — Two Styles. One Identity.
   Luxury Watches & Fashion Accessories Storefront
   Vanilla JavaScript: map, filter, find, reduce, INR formatting & localStorage
   ========================================================================== */

"use strict";

/* ---------- Constants ---------- */

const STORAGE_KEY = "twinx_cart_v1";
const FREE_DELIVERY_THRESHOLD = 9999;
const STANDARD_DELIVERY_FEE = 249;
const MAX_ITEM_QTY = 25;

const CATEGORIES = ["All", "Timepieces", "Accessories", "Leather"];

const CATEGORY_META = {
  Timepieces: {
    tagClass: "tag-timepieces",
    dotClass: "filter-dot-timepieces",
    tone: "water",
  },
  Accessories: {
    tagClass: "tag-accessories",
    dotClass: "filter-dot-accessories",
    tone: "marine",
  },
  Leather: {
    tagClass: "tag-leather",
    dotClass: "filter-dot-leather",
    tone: "aqua",
  },
};

/* ---------- Product Catalog (Prices stored as numbers in INR) ---------- */

const PRODUCTS = [
  {
    id: "twx-watch-aurelia",
    name: "Aurelia Champagne Automatic",
    category: "Timepieces",
    price: 18999,
    rating: 4.9,
    badge: "Bestseller",
    featuredOrder: 1,
    image: "images/watch-aurelia.jpg",
    shortDescription:
      "Brushed champagne gold 40mm case with warm ivory sunray dial and beige calfskin strap.",
    description:
      "Engineered for effortless day-to-evening transitions, the Aurelia Automatic pairs a satin-brushed champagne gold case with an ivory sunray dial and supple hand-stitched beige Italian calfskin.",
    tags: ["watch", "automatic", "gold", "champagne", "ivory", "beige", "timepiece", "dress"],
    specs: {
      Movement: "24-jewel automatic caliber",
      Case: "40 mm brushed champagne gold",
      Crystal: "Domed sapphire crystal",
      Strap: "20 mm beige calfskin",
    },
  },
  {
    id: "twx-watch-nocturne",
    name: "Nocturne Charcoal Chronograph",
    category: "Timepieces",
    price: 22499,
    rating: 5.0,
    badge: "Flagship",
    featuredOrder: 2,
    image: "images/watch-nocturne.jpg",
    shortDescription:
      "Matte charcoal brushed steel chronograph accented with champagne gold hands and subdials.",
    description:
      "Our architectural sport icon. Machined in bead-blasted charcoal 316L steel with triple chronograph registers, luminous champagne gold indices, and an integrated solid-link bracelet.",
    tags: ["watch", "chronograph", "charcoal", "steel", "gold", "sport", "timepiece", "bracelet"],
    specs: {
      Movement: "Precision meca-quartz chrono",
      Case: "41 mm charcoal 316L steel",
      "Water Resistance": "10 ATM (100 m)",
      Bracelet: "Solid brushed charcoal link",
    },
  },
  {
    id: "twx-watch-meridian",
    name: "Meridian Dual-Tone GMT",
    category: "Timepieces",
    price: 15999,
    rating: 4.8,
    badge: "Two Styles",
    featuredOrder: 3,
    image: "images/watch-meridian.svg",
    shortDescription:
      "Slim ivory sunray dual-time timepiece framed by a champagne gold bezel and charcoal strap.",
    description:
      "Built around TWINX duality, the Meridian tracks two time zones simultaneously—uniting a warm ivory dial and fluted champagne gold bezel with a deep charcoal grained leather strap.",
    tags: ["watch", "gmt", "dual", "ivory", "gold", "charcoal", "travel", "timepiece"],
    specs: {
      Complication: "Independent 24-hour GMT",
      Case: "38.5 mm champagne gold & steel",
      Thickness: "8.4 mm ultra-slim profile",
      Strap: "Quick-release charcoal leather",
    },
  },
  {
    id: "twx-acc-sunglasses",
    name: "Vesper Sculpted Acetate Sunglasses",
    category: "Accessories",
    price: 7499,
    rating: 4.9,
    badge: "Signature",
    featuredOrder: 4,
    image: "images/acc-sunglasses.jpg",
    shortDescription:
      "Hand-finished charcoal tortoise acetate frames with champagne gold temple hinges.",
    description:
      "Carved from aged plant-based cellulose acetate in smoked charcoal and warm beige marbling. Fitted with anti-reflective CR-39 polarized lenses and custom five-barrel champagne gold hinges.",
    tags: ["sunglasses", "eyewear", "acetate", "charcoal", "gold", "accessories", "polarized"],
    specs: {
      Frame: "8 mm cured charcoal tortoise acetate",
      Hardware: "Champagne gold 5-barrel hinge",
      Lenses: "UV400 polarized warm smoke",
      Fit: "Medium-wide sculpted bridge",
    },
  },
  {
    id: "twx-acc-cufflinks",
    name: "Signet Gold & Charcoal Cufflinks",
    category: "Accessories",
    price: 4499,
    rating: 4.8,
    badge: "Tailored",
    featuredOrder: 5,
    image: "images/acc-cufflinks.svg",
    shortDescription:
      "Beveled champagne gold square cufflinks inlaid with matte charcoal stone centers.",
    description:
      "Precision-milled dress cufflinks balancing brushed champagne gold bevels against velvet-matte charcoal onyx inlays. Designed to echo the lugs and indices of TWINX timepieces.",
    tags: ["cufflinks", "jewelry", "gold", "charcoal", "dress", "formal", "accessories"],
    specs: {
      Metal: "316L steel with champagne PVD",
      Inlay: "Honed matte charcoal onyx",
      Closure: "Swivel whale-back toggle",
      Presentation: "Ivory linen keepsake box",
    },
  },
  {
    id: "twx-acc-bracelet",
    name: "Duality Braided Clasp Bracelet",
    category: "Accessories",
    price: 3999,
    rating: 4.7,
    badge: "New",
    featuredOrder: 6,
    image: "images/acc-bracelet.svg",
    shortDescription:
      "Woven charcoal nappa leather cord finished with a twin-bar champagne gold clasp.",
    description:
      "Crafted to stack cleanly alongside a wristwatch or wear solo. Tightly braided matte charcoal calfskin locks securely via an architectural champagne gold twin-bar magnetic clasp.",
    tags: ["bracelet", "wristwear", "leather", "gold", "charcoal", "accessories", "clasp"],
    specs: {
      Cord: "6 mm braided charcoal nappa",
      Clasp: "Champagne gold stainless steel",
      Sizing: "17.5 cm / 19 cm / 20.5 cm",
      Weight: "24 g balanced feel",
    },
  },
  {
    id: "twx-lth-watchroll",
    name: "Atelier Twin-Slot Watch Roll",
    category: "Leather",
    price: 6999,
    rating: 4.9,
    badge: "Travel Edit",
    featuredOrder: 7,
    image: "images/leather-watchroll.svg",
    shortDescription:
      "Cylindrical beige calfskin watch roll with charcoal suede interior and gold snap closures.",
    description:
      "Protect two prized timepieces on the move. Cut from full-grain warm beige calfskin, lined in shock-absorbing charcoal Alcantara suede, and divided by compressible snap-in cushions.",
    tags: ["watch roll", "leather", "travel", "beige", "charcoal", "storage", "case"],
    specs: {
      Capacity: "2 watches up to 44 mm",
      Exterior: "Full-grain warm beige calfskin",
      Interior: "Charcoal suede + divider guard",
      Hardware: "Concealed champagne snaps",
    },
  },
  {
    id: "twx-lth-cardholder",
    name: "Monolith Dual-Tone Cardholder",
    category: "Leather",
    price: 3499,
    rating: 4.8,
    badge: "Everyday",
    featuredOrder: 8,
    image: "images/leather-cardholder.svg",
    shortDescription:
      "Slim charcoal pebbled calfskin wallet paired with a warm beige contrast card pocket.",
    description:
      "Two signature tones in one pocket silhouette. Saddle-stitched with waxed linen thread, featuring four quick-access card slots, a central folded-note sleeve, and RFID shielding.",
    tags: ["cardholder", "wallet", "leather", "charcoal", "beige", "everyday", "pocket"],
    specs: {
      Leather: "Italian pebbled & smooth calfskin",
      Capacity: "6 cards + folded notes",
      Dimensions: "10.2 × 7.4 cm ultra-slim",
      Stitching: "Hand-burnished waxed edge",
    },
  },
  {
    id: "twx-lth-valet",
    name: "Saddle Leather Valet Tray",
    category: "Leather",
    price: 4999,
    rating: 4.9,
    badge: "Atelier",
    featuredOrder: 9,
    image: "images/leather-valet.svg",
    shortDescription:
      "Structured beige and charcoal bedside catchall tray fastened with champagne gold snaps.",
    description:
      "A dedicated landing stage for your watch, eyewear, and keys each evening. Pairs firm vegetable-tanned beige saddle leather outside with soft charcoal suede inside to prevent fine scratches.",
    tags: ["valet", "tray", "catchall", "leather", "beige", "charcoal", "gold", "organizer"],
    specs: {
      Materials: "Saddle calfskin + charcoal suede",
      Dimensions: "21 × 17 × 3.8 cm",
      Hardware: "4 solid champagne gold snaps",
      "Travel Mode": "Unsnaps flat for luggage",
    },
  },
];

/* ---------- Currency Formatter (INR) ---------- */

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatINR(amount) {
  const safeNumber = Number.isFinite(amount) ? amount : 0;
  return inrFormatter.format(Math.round(safeNumber));
}

/* ---------- Reusable Utility Helpers ---------- */

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char];
  });
}

function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id) || null;
}

function getCartItemById(cart, id) {
  return cart.find((entry) => entry.id === id) || null;
}

function getCategoryMeta(category) {
  return (
    CATEGORY_META[category] || {
      tagClass: "tag-timepieces",
      dotClass: "filter-dot-all",
      tone: "water",
    }
  );
}

function getFilteredProducts(products, category, query, sortBy) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchableText = [
      product.name,
      product.category,
      product.shortDescription,
      product.description,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sortBy === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
  }

  return sorted;
}

function getDetailedCartItems(cart) {
  return cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return null;
      return {
        ...product,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity,
      };
    })
    .filter(Boolean);
}

function getCartSummary(cart) {
  const detailedItems = getDetailedCartItems(cart);

  const totalItems = detailedItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    subtotal === 0 ? 0 : isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  return {
    detailedItems,
    totalItems,
    subtotal,
    deliveryFee,
    grandTotal,
    isFreeDelivery,
    remainingForFreeDelivery,
    freeDeliveryProgress,
  };
}

function pluralize(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

/* ---------- localStorage Persistence ---------- */

function sanitizeCartEntries(raw) {
  if (!Array.isArray(raw)) return [];

  const merged = new Map();
  raw.forEach((entry) => {
    if (!entry || typeof entry.id !== "string") return;
    if (!getProductById(entry.id)) return;

    const qty = Number(entry.quantity);
    if (!Number.isInteger(qty) || qty <= 0) return;

    const prev = merged.get(entry.id) || 0;
    merged.set(entry.id, Math.min(MAX_ITEM_QTY, prev + qty));
  });

  return Array.from(merged.entries()).map(([id, quantity]) => ({ id, quantity }));
}

function loadCartFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return sanitizeCartEntries(parsed);
  } catch (error) {
    console.warn("Unable to restore saved cart from localStorage:", error);
    return [];
  }
}

function saveCartToStorage(cart) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Unable to save cart to localStorage:", error);
  }
}

/* ---------- Application State ---------- */

const state = {
  cart: loadCartFromStorage(),
  activeCategory: "All",
  searchQuery: "",
  sortBy: "featured",
  openProductId: null,
  lastFocusedElement: null,
};

/* ---------- DOM References ---------- */

const dom = {
  header: document.getElementById("site-header"),
  navLinks: Array.from(document.querySelectorAll("[data-nav-category]")),
  cartToggle: document.getElementById("cart-toggle"),
  heroBagBtn: document.getElementById("hero-bag-btn"),
  cartBadge: document.getElementById("cart-badge"),

  categoryFilters: document.getElementById("category-filters"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search"),
  sortSelect: document.getElementById("sort-select"),
  resultsSummary: document.getElementById("results-summary"),
  productGrid: document.getElementById("product-grid"),
  emptySearch: document.getElementById("empty-search"),
  emptySearchCopy: document.getElementById("empty-search-copy"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),

  cartBackdrop: document.getElementById("cart-backdrop"),
  cartDrawer: document.getElementById("cart-drawer"),
  cartClose: document.getElementById("cart-close"),
  cartDrawerCount: document.getElementById("cart-drawer-count"),
  shippingProgress: document.getElementById("shipping-progress"),
  shippingProgressText: document.getElementById("shipping-progress-text"),
  shippingProgressbar: document.getElementById("shipping-progressbar"),
  shippingProgressFill: document.getElementById("shipping-progress-fill"),
  cartItems: document.getElementById("cart-items"),
  cartEmpty: document.getElementById("cart-empty"),
  emptyCartCta: document.getElementById("empty-cart-cta"),
  cartFooter: document.getElementById("cart-footer"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartDelivery: document.getElementById("cart-delivery"),
  cartGrandTotal: document.getElementById("cart-grand-total"),
  checkoutBtn: document.getElementById("checkout-btn"),
  clearCartBtn: document.getElementById("clear-cart-btn"),

  checkoutDialog: document.getElementById("checkout-dialog"),
  checkoutClose: document.getElementById("checkout-close"),
  checkoutForm: document.getElementById("checkout-form"),
  checkoutItemCount: document.getElementById("checkout-item-count"),
  checkoutItems: document.getElementById("checkout-items"),
  demoRecipient: document.getElementById("demo-recipient"),
  demoNote: document.getElementById("demo-note"),
  checkoutSubtotal: document.getElementById("checkout-subtotal"),
  checkoutDelivery: document.getElementById("checkout-delivery"),
  checkoutGrandTotal: document.getElementById("checkout-grand-total"),
  checkoutBackBtn: document.getElementById("checkout-back-btn"),
  checkoutConfirmView: document.getElementById("checkout-confirm-view"),
  demoOrderRef: document.getElementById("demo-order-ref"),
  confirmDetails: document.getElementById("confirm-details"),
  confirmKeepBtn: document.getElementById("confirm-keep-btn"),
  confirmClearBtn: document.getElementById("confirm-clear-btn"),

  productDialog: document.getElementById("product-dialog"),
  productDialogClose: document.getElementById("product-dialog-close"),
  productDialogContent: document.getElementById("product-dialog-content"),

  toastContainer: document.getElementById("toast-container"),
};

/* ---------- Core Cart Operations (ID-based) ---------- */

function commitCartChange(nextCart, { animateBadge = false } = {}) {
  state.cart = nextCart;
  saveCartToStorage(state.cart);
  renderCart();
  renderProducts({ animate: false });
  if (state.openProductId && dom.productDialog.open) {
    renderProductDialog(state.openProductId);
  }
  if (animateBadge) {
    pulseCartBadge();
  }
}

function addToCart(id) {
  const product = getProductById(id);
  if (!product) return false;

  const existing = getCartItemById(state.cart, id);
  let nextCart;

  if (existing) {
    if (existing.quantity >= MAX_ITEM_QTY) {
      showToast(`Maximum ${MAX_ITEM_QTY} per item reached.`, "aqua");
      return false;
    }
    nextCart = state.cart.map((entry) =>
      entry.id === id ? { ...entry, quantity: entry.quantity + 1 } : entry
    );
  } else {
    nextCart = [...state.cart, { id, quantity: 1 }];
  }

  commitCartChange(nextCart, { animateBadge: true });
  showToast(`Added ${product.name} to bag`, getCategoryMeta(product.category).tone);
  return true;
}

function changeQuantity(id, delta) {
  const product = getProductById(id);
  const existing = getCartItemById(state.cart, id);
  if (!product || !existing || !Number.isFinite(delta) || delta === 0) return false;

  const nextQty = existing.quantity + delta;

  if (nextQty <= 0) {
    return removeItem(id);
  }

  if (nextQty > MAX_ITEM_QTY) {
    showToast(`Maximum ${MAX_ITEM_QTY} per item reached.`, "aqua");
    return false;
  }

  const nextCart = state.cart.map((entry) =>
    entry.id === id ? { ...entry, quantity: nextQty } : entry
  );

  commitCartChange(nextCart, { animateBadge: true });
  return true;
}

function removeItem(id) {
  const existing = getCartItemById(state.cart, id);
  if (!existing) return false;

  const product = getProductById(id);
  const nextCart = state.cart.filter((entry) => entry.id !== id);

  commitCartChange(nextCart, { animateBadge: true });
  if (product) {
    showToast(`Removed ${product.name}`, "marine");
  }
  return true;
}

function clearCart({ silent = false } = {}) {
  if (state.cart.length === 0) return;
  commitCartChange([], { animateBadge: true });
  if (!silent) {
    showToast("Your bag has been cleared", "aqua");
  }
}

/* ---------- UI Feedback (Badge Pulse & Toast) ---------- */

function pulseCartBadge() {
  dom.cartBadge.classList.remove("is-bumping");
  // Force reflow so rapid clicks replay the keyframe cleanly
  void dom.cartBadge.offsetWidth;
  dom.cartBadge.classList.add("is-bumping");
}

function showToast(message, tone = "water") {
  // Keep drawer UI clean and unobstructed when the cart drawer is open
  if (dom.cartDrawer.classList.contains("is-open")) {
    return;
  }

  // Keep at most 2 visible toasts for calm UI
  while (dom.toastContainer.children.length >= 2) {
    dom.toastContainer.firstElementChild.remove();
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.dataset.tone = tone;
  toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(
    message
  )}</span>`;
  dom.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  }, 2400);
}

/* ---------- Rendering Functions ---------- */

function renderCategoryFilters() {
  dom.categoryFilters.innerHTML = CATEGORIES.map((category) => {
    const count =
      category === "All"
        ? PRODUCTS.length
        : PRODUCTS.filter((product) => product.category === category).length;

    const isActive = state.activeCategory === category;
    const dotClass =
      category === "All" ? "filter-dot-all" : getCategoryMeta(category).dotClass;

    return `
      <button
        type="button"
        class="filter-pill ${isActive ? "is-active" : ""}"
        data-category="${escapeHtml(category)}"
        aria-pressed="${isActive}"
      >
        <span class="filter-dot ${dotClass}" aria-hidden="true"></span>
        <span>${escapeHtml(category)}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join("");

  dom.navLinks.forEach((link) => {
    const matches =
      link.dataset.navCategory === state.activeCategory &&
      state.activeCategory !== "All";
    link.classList.toggle("is-active", matches);
  });
}

function buildStepperMarkup(id, quantity, name, variant = "primary") {
  const lightClass = variant === "light" ? "qty-stepper-light" : "";
  const safeId = escapeHtml(id);
  const safeName = escapeHtml(name);

  return `
    <div class="qty-stepper ${lightClass}" role="group" aria-label="Quantity for ${safeName}">
      <button
        type="button"
        class="qty-btn"
        data-action="dec"
        data-id="${safeId}"
        aria-label="Decrease quantity of ${safeName}"
      >−</button>
      <span class="qty-value" aria-live="polite">${quantity}</span>
      <button
        type="button"
        class="qty-btn"
        data-action="inc"
        data-id="${safeId}"
        aria-label="Increase quantity of ${safeName}"
      >+</button>
    </div>
  `;
}

function renderProducts({ animate = true } = {}) {
  const visibleProducts = getFilteredProducts(
    PRODUCTS,
    state.activeCategory,
    state.searchQuery,
    state.sortBy
  );

  dom.productGrid.classList.toggle("no-anim", !animate);
  dom.resultsSummary.textContent = `Showing ${visibleProducts.length} of ${PRODUCTS.length} pieces`;

  if (visibleProducts.length === 0) {
    dom.productGrid.innerHTML = "";
    dom.productGrid.hidden = true;
    dom.emptySearch.hidden = false;

    const trimmedQuery = state.searchQuery.trim();
    if (trimmedQuery) {
      dom.emptySearchCopy.textContent = `We couldn't find anything matching "${trimmedQuery}"${
        state.activeCategory !== "All" ? ` in ${state.activeCategory}` : ""
      }. Try another keyword or reset your filters.`;
    } else {
      dom.emptySearchCopy.textContent =
        "No pieces match the selected filters right now. Reset filters to view the full TWINX collection.";
    }
    return;
  }

  dom.emptySearch.hidden = true;
  dom.productGrid.hidden = false;

  dom.productGrid.innerHTML = visibleProducts
    .map((product, index) => {
      const meta = getCategoryMeta(product.category);
      const cartEntry = getCartItemById(state.cart, product.id);
      const safeId = escapeHtml(product.id);
      const safeName = escapeHtml(product.name);

      const actionMarkup = cartEntry
        ? buildStepperMarkup(product.id, cartEntry.quantity, product.name, "primary")
        : `<button
            type="button"
            class="btn btn-add"
            data-action="add"
            data-id="${safeId}"
            aria-label="Add ${safeName} to bag"
          >Add to Bag</button>`;

      return `
        <article
          class="product-card"
          data-product-id="${safeId}"
          style="--card-index: ${Math.min(index, 4)}"
        >
          <div class="product-media">
            <button
              type="button"
              class="product-image-btn"
              data-action="quick-view"
              data-id="${safeId}"
              aria-label="View details for ${safeName}"
            >
              <img
                src="${escapeHtml(product.image)}"
                alt="${safeName}"
                class="product-image"
                loading="lazy"
                decoding="async"
              />
            </button>
            <span class="quick-view-pill" aria-hidden="true">Quick view</span>
            ${
              product.badge
                ? `<span class="product-badge">${escapeHtml(product.badge)}</span>`
                : ""
            }
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="category-tag ${meta.tagClass}">${escapeHtml(
                product.category
              )}</span>
              <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
                <span class="rating-star" aria-hidden="true">★</span>
                <span>${product.rating.toFixed(1)}</span>
              </span>
            </div>

            <h3 class="product-title">
              <button
                type="button"
                class="product-title-btn"
                data-action="quick-view"
                data-id="${safeId}"
              >${safeName}</button>
            </h3>

            <p class="product-desc">${escapeHtml(product.shortDescription)}</p>

            <div class="product-footer">
              <p class="product-price">${formatINR(product.price)}</p>
              ${actionMarkup}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const summary = getCartSummary(state.cart);
  const {
    detailedItems,
    totalItems,
    subtotal,
    deliveryFee,
    grandTotal,
    isFreeDelivery,
    remainingForFreeDelivery,
    freeDeliveryProgress,
  } = summary;

  // Header badge & accessible label
  dom.cartBadge.textContent = String(totalItems);
  dom.cartBadge.classList.toggle("is-empty", totalItems === 0);
  dom.cartToggle.setAttribute(
    "aria-label",
    totalItems === 0
      ? "Open shopping bag, currently empty"
      : `Open shopping bag, ${pluralize(totalItems, "item", "items")}, subtotal ${formatINR(
          subtotal
        )}`
  );

  // Drawer heading pill
  dom.cartDrawerCount.textContent = pluralize(totalItems, "item", "items");

  // Empty vs populated state
  const isEmpty = detailedItems.length === 0;
  dom.cartEmpty.hidden = !isEmpty;
  dom.cartItems.hidden = isEmpty;
  dom.cartFooter.hidden = isEmpty;
  dom.shippingProgress.hidden = isEmpty;

  if (isEmpty) {
    dom.cartItems.innerHTML = "";
    return;
  }

  // Free delivery progress bar
  dom.shippingProgress.classList.toggle("is-unlocked", isFreeDelivery);
  dom.shippingProgressText.innerHTML = isFreeDelivery
    ? `You unlocked <strong>complimentary insured delivery</strong> (saved ${formatINR(
        STANDARD_DELIVERY_FEE
      )}).`
    : `Add <strong>${formatINR(
        remainingForFreeDelivery
      )}</strong> more for complimentary insured delivery.`;
  dom.shippingProgressbar.setAttribute(
    "aria-valuenow",
    String(Math.min(FREE_DELIVERY_THRESHOLD, subtotal))
  );
  dom.shippingProgressFill.style.width = `${freeDeliveryProgress}%`;

  // Cart item rows
  dom.cartItems.innerHTML = detailedItems
    .map((item) => {
      const safeId = escapeHtml(item.id);
      const safeName = escapeHtml(item.name);

      return `
        <li class="cart-item" data-cart-id="${safeId}">
          <img
            src="${escapeHtml(item.image)}"
            alt="${safeName}"
            class="cart-item-img"
            loading="lazy"
          />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h3 class="cart-item-title">${safeName}</h3>
              <button
                type="button"
                class="remove-item-btn"
                data-action="remove"
                data-id="${safeId}"
                aria-label="Remove ${safeName} from bag"
                title="Remove item"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18" />
                  <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                </svg>
              </button>
            </div>
            <p class="cart-item-meta">${escapeHtml(item.category)} · ${formatINR(
              item.price
            )} each</p>
            <div class="cart-item-bottom">
              ${buildStepperMarkup(item.id, item.quantity, item.name, "light")}
              <p class="cart-item-total">${formatINR(item.lineTotal)}</p>
            </div>
          </div>
        </li>
      `;
    })
    .join("");

  // Order summary totals
  dom.cartSubtotal.textContent = formatINR(subtotal);
  dom.cartDelivery.textContent = isFreeDelivery ? "Free" : formatINR(deliveryFee);
  dom.cartDelivery.classList.toggle("is-free", isFreeDelivery);
  dom.cartGrandTotal.textContent = formatINR(grandTotal);
}

function renderCheckoutPreview() {
  const { detailedItems, totalItems, subtotal, deliveryFee, grandTotal, isFreeDelivery } =
    getCartSummary(state.cart);

  dom.checkoutItemCount.textContent = pluralize(totalItems, "item", "items");
  dom.checkoutItems.innerHTML = detailedItems
    .map(
      (item) => `
        <li class="checkout-item">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
          <div>
            <p class="checkout-item-name">${escapeHtml(item.name)}</p>
            <p class="checkout-item-sub">${item.quantity} × ${formatINR(item.price)}</p>
          </div>
          <p class="checkout-item-total">${formatINR(item.lineTotal)}</p>
        </li>
      `
    )
    .join("");

  dom.checkoutSubtotal.textContent = formatINR(subtotal);
  dom.checkoutDelivery.textContent = isFreeDelivery ? "Free" : formatINR(deliveryFee);
  dom.checkoutDelivery.classList.toggle("is-free", isFreeDelivery);
  dom.checkoutGrandTotal.textContent = formatINR(grandTotal);
}

function renderProductDialog(id) {
  const product = getProductById(id);
  if (!product) return;

  const meta = getCategoryMeta(product.category);
  const cartEntry = getCartItemById(state.cart, product.id);
  const safeId = escapeHtml(product.id);
  const safeName = escapeHtml(product.name);

  const specsMarkup = Object.entries(product.specs)
    .map(
      ([label, value]) => `
        <div class="spec-row">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>
      `
    )
    .join("");

  const actionMarkup = cartEntry
    ? `
      ${buildStepperMarkup(product.id, cartEntry.quantity, product.name, "primary")}
      <button type="button" class="btn btn-secondary" data-action="view-bag">
        Open Bag
      </button>
    `
    : `
      <button
        type="button"
        class="btn btn-primary btn-lg"
        data-action="add"
        data-id="${safeId}"
      >
        Add to Bag · ${formatINR(product.price)}
      </button>
    `;

  dom.productDialogContent.innerHTML = `
    <div class="quick-view-grid">
      <div class="quick-view-media">
        <img src="${escapeHtml(product.image)}" alt="${safeName}" />
        ${
          product.badge
            ? `<span class="product-badge">${escapeHtml(product.badge)}</span>`
            : ""
        }
      </div>
      <div class="quick-view-body">
        <div class="product-meta-row">
          <span class="category-tag ${meta.tagClass}">${escapeHtml(product.category)}</span>
          <span class="product-rating">
            <span class="rating-star" aria-hidden="true">★</span>
            <span>${product.rating.toFixed(1)}</span>
          </span>
        </div>
        <h2 id="product-dialog-title" class="quick-view-title">${safeName}</h2>
        <p class="quick-view-price">${formatINR(product.price)}</p>
        <p class="quick-view-desc">${escapeHtml(product.description)}</p>
        <dl class="spec-list">${specsMarkup}</dl>
        <div class="quick-view-actions">${actionMarkup}</div>
      </div>
    </div>
  `;
}

/* ---------- Drawer & Dialog Controllers ---------- */

function openCartDrawer() {
  state.lastFocusedElement = document.activeElement;
  dom.toastContainer.innerHTML = "";
  dom.cartBackdrop.hidden = false;
  dom.cartDrawer.setAttribute("aria-hidden", "false");
  dom.cartToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-open");

  // Trigger CSS transition on next frame
  window.requestAnimationFrame(() => {
    dom.cartBackdrop.classList.add("is-open");
    dom.cartDrawer.classList.add("is-open");
    dom.cartClose.focus({ preventScroll: true });
  });
}

function closeCartDrawer({ restoreFocus = true } = {}) {
  dom.cartBackdrop.classList.remove("is-open");
  dom.cartDrawer.classList.remove("is-open");
  dom.cartDrawer.setAttribute("aria-hidden", "true");
  dom.cartToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");

  window.setTimeout(() => {
    if (!dom.cartDrawer.classList.contains("is-open")) {
      dom.cartBackdrop.hidden = true;
    }
  }, 320);

  if (restoreFocus && state.lastFocusedElement instanceof HTMLElement) {
    state.lastFocusedElement.focus({ preventScroll: true });
  }
}

function openCheckoutDialog() {
  if (state.cart.length === 0) {
    showToast("Add a piece before previewing checkout.", "aqua");
    return;
  }

  closeCartDrawer({ restoreFocus: false });
  dom.checkoutForm.hidden = false;
  dom.checkoutConfirmView.hidden = true;
  renderCheckoutPreview();

  if (typeof dom.checkoutDialog.showModal === "function") {
    dom.checkoutDialog.showModal();
  } else {
    dom.checkoutDialog.setAttribute("open", "");
  }
}

function closeCheckoutDialog() {
  if (dom.checkoutDialog.open) {
    dom.checkoutDialog.close();
  }
}

function openProductDialog(id) {
  if (!getProductById(id)) return;
  state.openProductId = id;
  renderProductDialog(id);

  if (typeof dom.productDialog.showModal === "function") {
    dom.productDialog.showModal();
  } else {
    dom.productDialog.setAttribute("open", "");
  }
}

function closeProductDialog() {
  state.openProductId = null;
  if (dom.productDialog.open) {
    dom.productDialog.close();
  }
}

function handleDemoCheckoutSubmit(event) {
  event.preventDefault();
  const { totalItems, subtotal, deliveryFee, grandTotal, isFreeDelivery } =
    getCartSummary(state.cart);
  if (totalItems === 0) {
    closeCheckoutDialog();
    return;
  }

  const recipient = dom.demoRecipient.value.trim();
  const note = dom.demoNote.value.trim();
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  dom.demoOrderRef.textContent = `DEMO-TWX-${randomCode}`;

  const rows = [
    ["Items", pluralize(totalItems, "item", "items")],
    ["Subtotal", formatINR(subtotal)],
    ["Delivery", isFreeDelivery ? "Free" : formatINR(deliveryFee)],
    ["Demo Total", formatINR(grandTotal)],
    ["Payment", "Not collected (demo mode)"],
  ];
  if (recipient) rows.push(["Label", recipient]);
  if (note) rows.push(["Note", note]);

  dom.confirmDetails.innerHTML = rows
    .map(
      ([label, value]) => `
        <div class="confirm-detail-row">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(value)}</strong>
        </div>
      `
    )
    .join("");

  dom.checkoutForm.hidden = true;
  dom.checkoutConfirmView.hidden = false;
  dom.confirmClearBtn.focus({ preventScroll: true });
}

function setActiveCategory(category) {
  if (!CATEGORIES.includes(category)) return;
  state.activeCategory = category;
  renderCategoryFilters();
  renderProducts();
}

function resetAllFilters() {
  state.activeCategory = "All";
  state.searchQuery = "";
  state.sortBy = "featured";
  dom.searchInput.value = "";
  dom.clearSearchBtn.hidden = true;
  dom.sortSelect.value = "featured";
  renderCategoryFilters();
  renderProducts();
}

function closeDialogOnBackdropClick(dialog, event) {
  if (event.target === dialog) {
    dialog.close();
  }
}

/* ---------- Event Listeners ---------- */

function bindEvents() {
  // Subtle sticky header elevation on scroll
  window.addEventListener(
    "scroll",
    () => {
      dom.header.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Header & footer category navigation links
  dom.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const category = link.dataset.navCategory;
      if (category) {
        setActiveCategory(category);
      }
    });
  });

  // Cart drawer triggers
  dom.cartToggle.addEventListener("click", openCartDrawer);
  dom.heroBagBtn.addEventListener("click", openCartDrawer);
  dom.cartClose.addEventListener("click", () => closeCartDrawer());
  dom.cartBackdrop.addEventListener("click", () => closeCartDrawer());

  dom.emptyCartCta.addEventListener("click", () => {
    closeCartDrawer({ restoreFocus: false });
    document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
  });

  // Category filter pills (delegated)
  dom.categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    setActiveCategory(button.dataset.category);
  });

  // Search input & clear control
  dom.searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
    renderProducts();
  });

  dom.searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.searchQuery.length > 0) {
      event.stopPropagation();
      state.searchQuery = "";
      dom.searchInput.value = "";
      dom.clearSearchBtn.hidden = true;
      renderProducts();
    }
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    dom.searchInput.value = "";
    dom.clearSearchBtn.hidden = true;
    renderProducts();
    dom.searchInput.focus();
  });

  // Sort select
  dom.sortSelect.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderProducts();
  });

  // Reset filters button
  dom.resetFiltersBtn.addEventListener("click", () => {
    resetAllFilters();
    dom.searchInput.focus();
  });

  // Product grid delegated actions
  dom.productGrid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const { action, id } = target.dataset;
    if (action === "add") addToCart(id);
    else if (action === "inc") changeQuantity(id, 1);
    else if (action === "dec") changeQuantity(id, -1);
    else if (action === "quick-view") openProductDialog(id);
  });

  // Cart drawer item delegated actions
  dom.cartItems.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const { action, id } = target.dataset;
    if (action === "inc") changeQuantity(id, 1);
    else if (action === "dec") changeQuantity(id, -1);
    else if (action === "remove") removeItem(id);
  });

  // Clear cart button
  dom.clearCartBtn.addEventListener("click", () => clearCart());

  // Checkout dialog controls
  dom.checkoutBtn.addEventListener("click", openCheckoutDialog);
  dom.checkoutClose.addEventListener("click", closeCheckoutDialog);
  dom.checkoutBackBtn.addEventListener("click", () => {
    closeCheckoutDialog();
    openCartDrawer();
  });
  dom.checkoutForm.addEventListener("submit", handleDemoCheckoutSubmit);
  dom.checkoutDialog.addEventListener("click", (event) =>
    closeDialogOnBackdropClick(dom.checkoutDialog, event)
  );

  dom.confirmKeepBtn.addEventListener("click", () => {
    dom.demoRecipient.value = "";
    dom.demoNote.value = "";
    closeCheckoutDialog();
  });

  dom.confirmClearBtn.addEventListener("click", () => {
    dom.demoRecipient.value = "";
    dom.demoNote.value = "";
    clearCart({ silent: true });
    closeCheckoutDialog();
    showToast("Demo complete — your bag is ready for another selection.", "water");
  });

  // Product quick-view dialog controls
  dom.productDialogClose.addEventListener("click", closeProductDialog);
  dom.productDialog.addEventListener("click", (event) =>
    closeDialogOnBackdropClick(dom.productDialog, event)
  );
  dom.productDialog.addEventListener("close", () => {
    state.openProductId = null;
  });

  dom.productDialogContent.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const { action, id } = target.dataset;
    if (action === "add") addToCart(id);
    else if (action === "inc") changeQuantity(id, 1);
    else if (action === "dec") changeQuantity(id, -1);
    else if (action === "view-bag") {
      closeProductDialog();
      openCartDrawer();
    }
  });

  // Escape closes cart drawer when no native dialog is open
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      dom.cartDrawer.classList.contains("is-open") &&
      !dom.checkoutDialog.open &&
      !dom.productDialog.open
    ) {
      closeCartDrawer();
    }
  });

  // Sync cart across browser tabs
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    state.cart = loadCartFromStorage();
    renderCart();
    renderProducts({ animate: false });
    if (dom.checkoutDialog.open && !dom.checkoutForm.hidden) {
      renderCheckoutPreview();
    }
  });
}

/* ---------- Initialize ---------- */

function init() {
  renderCategoryFilters();
  renderProducts();
  renderCart();
  bindEvents();
}

init();
