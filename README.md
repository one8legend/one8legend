# One8 Legend

The online store for One8 Legend. It sells original shoes, bags, wallets and belts that are made in China, imported, and sold in India by Info Edge Tech Services.

## Features

- **Home page**: hero section, then Shoes, Bags, Wallets and Belts, in that order. Clicking a category opens all of its products.
- **Product pages**: 5 photos (1 main and 4 more), name, description, size picker for shoes, price, quantity from 1 to 5, **Add to Cart** and **Buy Now**.
- **Cart**: the cart icon in the header shows how many items are in it. The cart is saved in the browser.
- **Checkout**: name, email, mobile, shipping address, city, PIN code, state, and a country field fixed to India. The browser saves these details for next time. **Proceed to Pay** creates the order.
- **UPI payment**: a QR code for UPI ID `9205659804@ptyes` with the exact order amount filled in. Below it is a **Check your payment status** link.
- **Payment status page**: shows "Payment Pending", or the confirmation message once an admin marks the order as paid.
- **Admin dashboard** (`/admin`): every order with customer details, products and prices. It has filters and search, and a Pending/Paid switch for each order.
- About Us and Our Policies pages, and a footer with Instagram, Facebook and WhatsApp links.

## Tech

- TanStack Start (React 19) with Tailwind CSS v4
- Netlify Database (Postgres) through Drizzle ORM, which stores orders
- Netlify Image CDN, which serves resized WebP product images
- `qrcode`, which draws the UPI QR codes in the browser

## Setup

1. **Admin password**: in the Netlify dashboard, go to Project configuration → Environment variables and add `ADMIN_PASSWORD`. Use this password to sign in at `/admin`.
2. **Social links**: change the Instagram and Facebook URLs in `src/lib/site.ts`. WhatsApp already points to +91 9205659804.
3. **Products and prices**: edit `src/data/products.ts`. Put the images in `public/img/`.

## Run locally

```bash
pnpm install
netlify dev
```

The database is set up automatically, and migrations in `netlify/database/migrations/` run on each deploy.
