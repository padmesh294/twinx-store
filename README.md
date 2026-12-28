# TWINX — Two Styles. One Identity.

A luxury watches and fashion accessories e-commerce storefront crafted with **semantic HTML**, **modern CSS**, and **Vanilla JavaScript** (zero frameworks, zero build step).

## Brand & Design Direction

- **Brand:** **TWINX** — *Two Styles. One Identity.*
- **Theme:** Luxury horology paired with architectural eyewear and Italian full-grain leather accessories.
- **Water Blue Color Palette:**
  - **Water Blue Canvas** (`#EEF7FB` canvas, `#FAFDFF` elevated card & drawer surfaces)
  - **Clear Water Blue** (`#2B98BC` accent, `#135E7A` deep water-blue actions & headings, `#D5EEF7` soft water wash)
  - **Glacier Aqua** (`#DFEEF6` secondary surfaces, `#409CA4` seafoam-aqua accent, `#165E66` deep aqua text)
  - **Deep Marine** (`#0F2532` primary ink, `#0E3547` announcement strip & marine tags, `#355263` secondary copy)
- Editorial serif display headings (**Fraunces**) balanced with clean tabular sans-serif UI text (**Plus Jakarta Sans**).
- Responsive rounded cards, charcoal-tinted shadows, tactile micro-interactions, and `prefers-reduced-motion` support.

## Features

- **Editorial Homepage & Hero Diptych** showcasing TWINX duality (*Aurelia Ivory Automatic* paired with *Nocturne Charcoal Chronograph*), floating collection highlights, and smooth anchor navigation.
- **9 Signature Pieces** stored as a structured JavaScript array with numeric INR prices and unique `twx-*` product IDs across three curated collections:
  - **Timepieces** (*Aurelia Champagne Automatic*, *Nocturne Charcoal Chronograph*, *Meridian Dual-Tone GMT*)
  - **Accessories** (*Vesper Sculpted Acetate Sunglasses*, *Signet Gold & Charcoal Cufflinks*, *Duality Braided Clasp Bracelet*)
  - **Leather** (*Atelier Twin-Slot Watch Roll*, *Monolith Dual-Tone Cardholder*, *Saddle Leather Valet Tray*)
- **Dynamic Product Cards** featuring product imagery, collection tag, badge, rating, short description, INR price, and quick-view modal with detailed horological & material specifications.
- **Category Filtering** (*All*, *Timepieces*, *Accessories*, *Leather*) with dynamic counts and matching top/footer nav links.
- **Instant Product Search & Sorting** (Featured, Price: Low to High, Price: High to Low, Name: A to Z) with empty-result state and reset action.
- **Full Shopping Bag Drawer**:
  - `addToCart(id)`, `changeQuantity(id, delta)`, `removeItem(id)`, and `clearCart()`
  - Live inline steppers synced across product cards, quick-view modal, and shopping bag drawer
  - Live bag item count badge with pulse animation
  - Automatic subtotal, insured delivery fee (**₹249** under **₹9,999**, **Complimentary** at or above **₹9,999**), and grand total calculation with a visual progress meter
  - Refined empty-bag message with call to action
- **Persistent Shopping Bag (`localStorage`)** under key `twinx_cart_v1`, validated on restore and synced across open browser tabs.
- **Native HTML `<dialog>` Checkout Preview**:
  - Clearly labeled as a **Demonstration Preview**
  - **Does not collect payment details** (no card, UPI, bank, or billing inputs)
  - Optional non-sensitive recipient label & delivery note
  - Simulated confirmation screen with local demo reference code (`DEMO-TWX-XXXX`)
- **Responsive Layout** designed for desktop, tablet, and mobile viewports.

## JavaScript Architecture

- `map` — renders category pills, product cards, cart rows, checkout preview items, and detailed cart views.
- `filter` — handles category counts, combined category + keyword search filtering, and item removal.
- `find` — resolves products and cart entries strictly by product `id` rather than array index.
- `reduce` — computes live bag item count and subtotal inside `getCartSummary(cart)`.
- `Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })` — formats all currency values in Indian Rupees.
- All prices are stored as JavaScript numbers, and user-entered text is escaped prior to rendering.

## Project Structure

```text
twinx-store/
├── index.html      # Semantic markup, slide-over shopping bag drawer, native <dialog> modals
├── style.css       # Water blue, aqua & deep marine design tokens, layout & animations
├── script.js       # Catalog data, pure helpers, cart API, localStorage & DOM rendering
├── README.md       # Project overview and usage guide
└── images/         # Studio product photography & custom renders for all 9 TWINX pieces
```

## Running Locally

No build tools or package installation are required:

1. Open `index.html` directly in any modern browser, **or**
2. Serve the folder over HTTP (recommended for testing `localStorage` consistently across reloads), for example:
   ```bash
   npx serve .
   ```
   or with Python:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
