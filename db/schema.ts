import { boolean, integer, jsonb, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export type OrderItem = {
  productId: string
  name: string
  size: string | null
  quantity: number
  price: number
}

export const orders = pgTable('orders', {
  id: serial().primaryKey(),
  orderCode: text('order_code').notNull().unique(),
  name: text().notNull(),
  email: text().notNull(),
  mobile: text().notNull(),
  address: text().notNull(),
  city: text().notNull(),
  pinCode: text('pin_code').notNull(),
  state: text().notNull(),
  country: text().notNull().default('India'),
  items: jsonb().$type<Array<OrderItem>>().notNull(),
  // Amount to pay, after any coupon discount.
  total: integer().notNull(),
  couponCode: text('coupon_code'),
  discount: integer().notNull().default(0),
  status: text().$type<'pending' | 'paid'>().notNull().default('pending'),
  // When the admin last opened the WhatsApp "payment pending" message for this order.
  whatsappSentAt: timestamp('whatsapp_sent_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export type Order = typeof orders.$inferSelect

export const categories = pgTable('categories', {
  // URL slug, e.g. "shoes" -> /category/shoes
  id: text().primaryKey(),
  label: text().notNull(),
  singular: text().notNull(),
  blurb: text().notNull().default(''),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const products = pgTable('products', {
  // URL slug, e.g. "one8-velocity-court-sneaker" -> /products/one8-velocity-court-sneaker
  id: text().primaryKey(),
  categoryId: text('category_id')
    .notNull()
    .references(() => categories.id, { onUpdate: 'cascade', onDelete: 'restrict' }),
  name: text().notNull(),
  tagline: text().notNull().default(''),
  description: text().notNull().default(''),
  price: integer().notNull(),
  mrp: integer(),
  sizes: jsonb().$type<Array<string>>(),
  images: jsonb().$type<Array<string>>().notNull(),
  active: boolean().notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const coupons = pgTable('coupons', {
  id: serial().primaryKey(),
  code: text().notNull().unique(),
  // Flat discount in rupees.
  discount: integer().notNull(),
  minOrder: integer('min_order').notNull().default(0),
  active: boolean().notNull().default(true),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
