# Northstar Market — US multi-brand ecommerce starter

A responsive React + TypeScript marketplace storefront designed for a US audience. It ships with a local JSON catalog, product discovery, brand pages, wishlist, cart, cash-on-delivery demo checkout, policy pages, and automatic light/dark theme selection.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Where to edit the store

- `src/data/products.json` — product catalog. Add, remove, or update products here. Each product has an `id`, `name`, `brand`, `category`, `price`, `rating`, `reviews`, `description`, `features`, `image`, and `inStock` fields. Optional fields include `compareAt`, `badge`, `gallery`, `colors`, `featured`, and `bestSeller`.
- `src/pages/Pages.tsx` — brand directory, category chips, FAQ, About, Contact, shipping, returns, privacy, and terms copy.
- `src/styles.css` — design tokens, colors, typography, spacing, and responsive layouts.
- `src/context/StoreContext.tsx` — cart, wishlist, theme, customer details, and demo order persistence.

Product images currently use Unsplash image URLs. Replace these with your own product photography or hosted image URLs before launch.

## Local browser storage

The demo stores the following in this browser's `localStorage`:

- `northstar_cart_v1` — cart product IDs and quantities.
- `northstar_wishlist_v1` — saved product IDs.
- `northstar_theme_v1` — user's explicit light/dark theme selection. On first visit, the device's preferred color scheme is used.
- `northstar_customer_v1` — checkout contact and delivery details to prefill the next checkout.
- `northstar_orders_v1` — demo orders placed in this browser.

This starter does not store card numbers or other payment credentials. Browser local storage is not a secure customer database; it is readable by scripts running on the same origin and can be cleared by the customer. For a production storefront, avoid storing sensitive personal/payment information in local storage and connect secure backend services.

## Cash on delivery and US launch notes

The checkout displays cash on delivery and creates a demo order locally. **It does not transmit an order, collect payment, create a shipping label, or contact a carrier.** Cash on delivery is not universally supported by US carriers and may require a specialist provider or a confirmed carrier service. Before launch, verify COD availability, serviceable ZIP codes, collection fees, failed-delivery handling, sales-tax rules, shipping prices, return operations, and customer support coverage.

The current checkout shipping threshold ($75), shipping estimate ($6.95), and tax preview (8%) are sample values only. They are not live tax calculations or a tax recommendation. Configure state/local tax and shipping using your actual business setup before taking real orders.

## Included routes

`/`, `/shop`, `/product/:id`, `/cart`, `/checkout`, `/order-confirmation/:orderId`, `/wishlist`, `/brands`, `/about`, `/contact`, `/faq`, `/shipping`, `/returns`, `/privacy`, `/terms`.

## Going live

This is a frontend-only starter. Connect a trusted backend for inventory, order management, authentication, tax, fulfillment, customer service, and payment/COD operations. Do not represent the local demo checkout as a real order system.
