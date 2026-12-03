# Isoko — Rwandan Online Grocery Marketplace

**Discover. Shop. Enjoy.**

Isoko is a modern, responsive online grocery marketplace designed to provide a smooth and convenient shopping experience. It allows customers to explore grocery products, add items to their shopping cart, manage quantities, apply discount coupons, and view their order totals in Rwandan Francs (RWF).

The application combines a polished user interface with modern React state-management and data-fetching technologies.

---

## Project Overview

Isoko (meaning *market* in Kinyarwanda) brings a modern digital shopping experience to a familiar marketplace concept.

The project focuses on:
- A clean and attractive shopping interface.
- Dynamic product fetching from an external API.
- Reliable shopping cart management using Redux Toolkit.
- Efficient server-state management using TanStack Query.
- Automatic cart persistence using browser local storage.
- Responsive layouts and accessible interactions.

## Features

### 1. Product Discovery
- Fetches grocery products dynamically from the DummyJSON API.
- Displays product images, names, prices, categories, and available stock.
- Responsive product grid.
- Loading skeletons while products are being fetched.
- Error handling with a retry option.

### 2. Shopping Cart
- Add products to the shopping cart.
- Automatically increase quantity when adding an existing product.
- Increase and decrease product quantities.
- Prevent quantities from exceeding available stock.
- Automatically remove products when their quantity reaches zero.
- Remove individual products.
- Clear the entire cart.
- Live shopping cart badge showing the total item count.

### 3. Order Summary
- Automatically calculates the subtotal.
- Calculates discounts from applied coupons.
- Includes a delivery fee of 2,000 RWF when the cart is not empty.
- Calculates the final order total.
- Displays all amounts in Rwandan Francs.

### 4. Discount Coupons

Two coupon codes are available:

| Coupon Code | Discount |
|---|---:|
| `MURAKOZE10` | 10% |
| `ISOKO20` | 20% |

Customers can apply or remove coupons and see the discount reflected in their order summary.

### 5. Cart Persistence
- Shopping cart information is saved in browser local storage.
- Cart contents remain available after refreshing the page.
- Only cart data is persisted.
- The cart drawer starts closed when the application loads.

### 6. Shopping Cart Drawer
- Opens automatically when a product is added.
- Displays selected products and their quantities.
- Includes order summary and coupon functionality.
- Supports closing with the Escape key.
- Includes keyboard focus management.
- Responsive layout for smaller screens.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tooling |
| Tailwind CSS v4 | Styling and responsive layouts |
| Redux Toolkit | Shopping cart and UI state management |
| React Redux | Connecting React components to Redux |
| TanStack Query | Fetching and caching product data |
| Axios | Making HTTP requests |
| Framer Motion | Animations and transitions |
| Lucide React | Interface icons |
| DummyJSON API | Grocery product data |

---

## Project Architecture

The project follows a feature-based folder structure to keep related functionality organized and maintainable.

```text
isoko-redux-cart/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── products.js
│   │
│   ├── app/
│   │   └── store.js
│   │
│   ├── components/
│   │   ├── landing/
│   │   │   ├── LandingNavbar.jsx
│   │   │   ├── LandingHero.jsx
│   │   │   ├── LandingCategories.jsx
│   │   │   └── LandingFooter.jsx
│   │   │
│   │   └── layout/
│   │
│   ├── features/
│   │   ├── cart/
│   │   │   ├── cartSlice.js
│   │   │   ├── cartSelectors.js
│   │   │   ├── CartBadge.jsx
│   │   │   ├── CartItem.jsx
│   │   │   ├── CartSummary.jsx
│   │   │   └── CartDrawer.jsx
│   │   │
│   │   ├── products/
│   │   │   ├── useProducts.js
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductGrid.jsx
│   │   │
│   │   └── ui/
│   │       └── uiSlice.js
│   │
│   ├── pages/
│   │   └── LandingPage.jsx
│   │
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rithairagena13-spec/isoko-redux-cart.git
```

### 2. Navigate into the project

```bash
cd isoko-redux-cart
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

---

## API Integration

Isoko uses the DummyJSON grocery products endpoint:

**API Endpoint:**

https://dummyjson.com/products/category/groceries

Axios handles HTTP requests, while TanStack Query manages the server state.

The product query uses:

```js
queryKey: ["products", "groceries"]
```

A five-minute stale time helps reduce unnecessary refetching.

---

## State Management

The application separates server state from client-side application state.

### TanStack Query — Product Data

TanStack Query manages:
- Fetching grocery products.
- Loading and error states.
- Caching product responses.
- Refetching product data when needed.

### Redux Toolkit — Shopping Cart

Redux Toolkit manages:
- Cart items.
- Product quantities.
- Coupon information.
- Cart actions.
- Shopping cart calculations.

The UI slice separately manages the shopping cart drawer's visibility.

This separation makes the application easier to maintain and keeps product fetching independent of cart interactions.

### Memoized Selectors

Redux selectors calculate:

- Cart item count.
- Cart subtotal.
- Coupon discount.
- Delivery fee.
- Final cart total.

Memoization helps avoid unnecessary recalculations when the relevant state has not changed.

---

## Currency Conversion

Product prices are obtained from the API in USD and displayed in Rwandan Francs.

The application currently uses a fixed conversion rate:

```js
const RWF_RATE = 1300;
```

**Note:** This is a project conversion rate, not a live exchange rate.

---

## Design and User Experience

Isoko uses a warm, elegant visual identity inspired by a modern marketplace.

| Color | Hex Code | Usage |
|---|---|---|
| Forest Green | `#173F35` | Primary branding and buttons |
| Warm Ivory | `#F5F1E8` | Backgrounds |
| Golden Ochre | `#C58B45` | Accents and highlights |
| Charcoal | `#252820` | Main text |

The interface also includes:
- Responsive layouts.
- Smooth hover effects and animations.
- Clear visual feedback.
- Keyboard-accessible interactions.
- Consistent typography and spacing.

---

## Testing Checklist

The following functionality should be verified during testing:

- [x] Products load from the DummyJSON API.
- [x] Products can be added to the cart.
- [x] Adding the same product increases its quantity.
- [x] Product quantity cannot exceed available stock.
- [x] Decreasing quantity to zero removes the product.
- [x] Cart drawer opens when adding a product.
- [x] Cart drawer supports Escape-key closing.
- [x] Keyboard focus management is implemented.
- [ ] `MURAKOZE10` applies a 10% discount.
- [ ] `ISOKO20` applies a 20% discount.
- [ ] Invalid coupon codes are rejected.
- [ ] Coupons can be removed.
- [ ] Cart persists after refreshing the page.
- [ ] Mobile responsiveness is verified.
- [ ] Production build completes successfully.

---

## Future Improvements

Potential improvements include:

- User authentication and customer accounts.
- Product search and category filtering.
- Product detail pages.
- A checkout and payment experience.
- Order history and tracking.
- Live currency conversion.
- Backend integration and persistent customer orders.

---

## Project Information

**Project:** Isoko Redux Shopping Cart  
**Category:** Advanced Frontend Development  
**Repository:** [GitHub — Isoko Redux Cart](https://github.com/rithairagena13-spec/isoko-redux-cart)

---

## Acknowledgements

- [DummyJSON](https://dummyjson.com/) for sample grocery product data.
- [React](https://react.dev/) for the frontend library.
- [Redux Toolkit](https://redux-toolkit.js.org/) for state management.
- [TanStack Query](https://tanstack.com/query/latest) for server-state management.
- [Tailwind CSS](https://tailwindcss.com/) for styling.

---

**Isoko — Bringing the marketplace experience closer to you.**