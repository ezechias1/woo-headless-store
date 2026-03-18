# WooCommerce Headless Storefront

A modern headless e-commerce storefront powered by WooCommerce REST API. Built with Next.js, TypeScript, and Tailwind CSS.

**[Live Demo](https://woo-headless-store.vercel.app)**

![WooStore](screenshot.png)

Currently runs with mock data — swap in your WooCommerce credentials to connect to a live store.

## Features

- Product catalog with 16 products across 4 categories
- Category filtering and sorting (price, name, rating)
- Product detail pages with ratings and related products
- Shopping cart with slide-out drawer
- Responsive mobile-first design
- Smooth animations with Framer Motion

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **API:** WooCommerce REST API

## Getting Started

```bash
npm install
npm run dev
```

## Connecting to WooCommerce

1. Enable the REST API in your WooCommerce store (Settings > Advanced > REST API)
2. Create API keys with Read access
3. Add credentials to `.env.local`:

```
NEXT_PUBLIC_WOO_URL=https://your-store.com
WOO_CONSUMER_KEY=ck_xxx
WOO_CONSUMER_SECRET=cs_xxx
```
