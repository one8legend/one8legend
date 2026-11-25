# One8 Legend: agent notes

This is an ecommerce store built with TanStack Start, React 19 and Tailwind v4, deployed on Netlify. Customers pay by UPI QR code, and an admin confirms each payment by hand.

## Layout

- `src/data/products.ts`: the product catalog and categories. Each product has exactly 5 images (`[main, ...4]`) and an optional `sizes` list (shoes only). Prices are in INR. **The server reads prices from this file when it creates an order**, so it is the source of truth for prices.
- `src/lib/site.ts`: store settings (UPI ID, payee name, footer intro, social URLs), `formatINR`, and `img()`, which builds Netlify Image CDN URLs. Always show product images through `img()`.
- `src/lib/cart.tsx`: the cart context, saved in localStorage under `one8-cart`. The limit is 5 per line.
- `src/lib/recent-orders.ts`: order IDs this device has placed, used by the status page.
- `src/lib/orders.functions.ts`: all server functions. They are `createOrder`, `getOrderForPayment` (public, looks an order up by its ID), and `adminListOrders`/`adminSetStatus`, which check `process.env.ADMIN_PASSWORD` with a timing-safe compare.
- `db/schema.ts` and `db/index.ts`: the Drizzle schema (a single `orders` table) and the client (`drizzle-orm/netlify-db`).
- `netlify/database/migrations/`: generated migrations. After any schema change, run `npx drizzle-kit generate --name <name>`. Never edit migrations that have already been applied.
- `src/routes/`: `/`, `/category/$category`, `/products/$productId`, `/cart`, `/checkout` (search: `product`, `qty`, `size` for Buy Now, or `source=cart`), `/pay/$orderCode`, `/status?order=`, `/admin`, `/about`, `/policies`.
- `src/components/`: Header (logo on the left, cart on the right), Footer (4 columns), Logo, ProductCard.

## Conventions and decisions

- Order IDs look like `O8-XXXXXXXX`: 8 random characters from an alphabet that leaves out look-alike characters. Anyone with the ID can see the order's status, total and items. Only the admin sees contact and address details.
- The UPI QR encodes `upi://pay?pa=…&am=<total>&cu=INR&tn=Order <id>`.
- Payments are confirmed by hand: the admin switches an order from `pending` to `paid`, and `/status` then shows the required confirmation message word for word.
- Admin sign-in is a single shared password. The browser keeps it in sessionStorage and sends it with every admin server function call.
- Theme: dark background (`ink`/`coal`) with gold accents. The tokens are in `src/styles.css` `@theme`. Fonts are Cormorant Garamond for display text and Manrope for body text.
- Product photos sit on white tiles (`bg-white`) because the source images have white backgrounds.
