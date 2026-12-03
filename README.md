# Isoko — Rwandan Online Marketplace

**Discover. Shop. Enjoy.**

Isoko is a modern, responsive online marketplace inspired by the traditional Rwandan marketplace. It provides a convenient digital shopping experience where customers can explore products across different categories, add items to their shopping cart, manage quantities, apply discount coupons, and view their order totals in Rwandan Francs (RWF).

The application combines a polished user interface with modern React data-fetching and state-management technologies.

---

## Project Overview

Isoko (meaning *market* in Kinyarwanda) brings the marketplace experience into a modern digital environment.

The project focuses on:

- A clean, attractive, and responsive shopping interface.
- Dynamic product fetching from an external API.
- Shopping cart management using Redux Toolkit.
- Server-state management using TanStack Query.
- Automatic cart persistence using browser local storage.
- Coupon validation and discount calculations.
- Accessible interactions and smooth animations.

## Features

### 1. Product Discovery

- Fetches products dynamically from the DummyJSON API.
- Supports products across multiple marketplace categories.
- Displays product images, names, prices, categories, and available stock.
- Responsive product grid.
- Loading skeletons while products are being fetched.
- Error handling with a retry option.
- Featured product ordering to showcase different categories.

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
- Calculates delivery fees according to the workshop pricing rules.
- Calculates the final order total.
- Displays all amounts in Rwandan Francs.

**Delivery rules:**

| Order subtotal | Delivery fee |
|---|---:|
| Empty cart | Free |
| Below 65,000 RWF | 3,900 RWF |
| 65,000 RWF or above | Free |

The delivery threshold is calculated using the subtotal before coupon discounts.

### 4. Discount Coupons

Two coupon codes are supported:

| Coupon Code | Discount |
|---|---:|
| `MURAKOZE10` | 10% |
| `ISOKO20` | 20% |

Customers can apply or remove coupons and see the discount reflected in their order summary.

Invalid coupon codes are handled through Redux state and displayed to the customer.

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
| DummyJSON API | Sample marketplace product data |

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

Isoko uses the DummyJSON API to retrieve sample marketplace products.

**API endpoint:**

https://dummyjson.com/products?limit=0

Axios handles HTTP requests, while TanStack Query manages the server state.

The product query uses:

```js
queryKey: ["products", "all"]
```

A five-minute stale time helps reduce unnecessary refetching.

---

## State Management

The application separates server state from client-side application state.

### TanStack Query — Product Data

TanStack Query manages:

- Fetching marketplace products.
- Loading and error states.
- Caching product responses.
- Refetching product data when needed.

### Redux Toolkit — Shopping Cart

Redux Toolkit manages:

- Cart items and quantities.
- Coupon information and validation errors.
- Cart actions.
- Shopping cart calculations.

The UI slice separately manages the shopping cart drawer's visibility.

**Why separate them?**

Product information comes from an external API, so TanStack Query is responsible for fetching and caching it.

The shopping cart represents customer interactions and application state, so Redux Toolkit manages it.

This separation keeps product fetching independent of cart interactions and makes the application easier to maintain.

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

The application uses a fixed conversion rate:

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


## Future Improvements

Potential improvements include:

- User authentication and customer accounts.
- Product search and category filtering.
- Product detail pages.
- A complete checkout and payment experience.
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

- [DummyJSON](https://dummyjson.com/) for sample marketplace product data.
- [React](https://react.dev/) for the frontend library.
- [Redux Toolkit](https://redux-toolkit.js.org/) for state management.
- [TanStack Query](https://tanstack.com/query/latest) for server-state management.
- [Tailwind CSS](https://tailwindcss.com/) for styling.
- [Lucide](https://lucide.dev/) for interface icons.

---

**Isoko — Bringing the marketplace experience closer to you.**

**Discover. Shop. Enjoy.**


## Project Information

**Project:** Isoko — Rwandan Online Marketplace

**Developer:** Ritha IRAGENA

**Category:** Advanced Frontend Development

**Repository:** [GitHub — Isoko Redux Cart](https://github.com/rithairagena13-spec/isoko-redux-cart)