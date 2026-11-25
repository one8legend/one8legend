import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { randomBytes } from 'node:crypto'
import { desc, eq, inArray } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { coupons, orders, products } from '../../db/schema.js'
import type { OrderItem } from '../../db/schema.js'
import { adminInput, checkAdmin } from '@/lib/admin-auth'

const orderCodeSchema = z.string().trim().toUpperCase().regex(/^O8-[A-Z0-9]{8}$/)

const itemsSchema = z
  .array(
    z.object({
      productId: z.string().max(200),
      size: z.string().max(20).nullable(),
      quantity: z.number().int().min(1).max(5),
    }),
  )
  .min(1)
  .max(20)

const couponCodeSchema = z.string().trim().toUpperCase().max(30)

// Prices always come from the database, never from the browser.
async function priceItems(lines: z.infer<typeof itemsSchema>) {
  const ids = [...new Set(lines.map((l) => l.productId))]
  const rows = await db.select().from(products).where(inArray(products.id, ids))
  const byId = new Map(rows.filter((r) => r.active).map((r) => [r.id, r]))
  const items: Array<OrderItem> = lines.map((line) => {
    const product = byId.get(line.productId)
    if (!product) throw new Error('One of the products is no longer available')
    const sizes = product.sizes && product.sizes.length ? product.sizes : null
    const size = sizes ? line.size : null
    if (sizes && (!size || !sizes.includes(size))) {
      throw new Error(`Please choose a size for ${product.name}`)
    }
    return { productId: product.id, name: product.name, size, quantity: line.quantity, price: product.price }
  })
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0)
  return { items, subtotal }
}

// Returns the flat discount for a coupon, or throws a customer-friendly error.
async function resolveCoupon(code: string, subtotal: number) {
  const [coupon] = await db.select().from(coupons).where(eq(coupons.code, code))
  if (!coupon || !coupon.active) throw new Error('This coupon code is not valid')
  if (coupon.expiresAt && coupon.expiresAt.getTime() < Date.now()) throw new Error('This coupon code has expired')
  // The amount to pay must stay above zero for UPI.
  const needed = Math.max(coupon.minOrder, coupon.discount + 1)
  if (subtotal < needed) throw new Error(`This coupon needs an order of at least ₹${needed.toLocaleString('en-IN')}`)
  return { code: coupon.code, discount: coupon.discount }
}

export const checkCoupon = createServerFn({ method: 'POST' })
  .validator(z.object({ code: couponCodeSchema.min(1), items: itemsSchema }))
  .handler(async ({ data }) => {
    const { subtotal } = await priceItems(data.items)
    return resolveCoupon(data.code, subtotal)
  })

const createOrderInput = z.object({
  customer: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(200),
    mobile: z.string().trim().regex(/^(\+91[-\s]?)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
    address: z.string().trim().min(5).max(500),
    city: z.string().trim().min(2).max(100),
    pinCode: z.string().trim().regex(/^\d{6}$/, 'PIN code must be 6 digits'),
    state: z.string().trim().min(2).max(100),
  }),
  items: itemsSchema,
  couponCode: couponCodeSchema.optional(),
})

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function newOrderCode() {
  const bytes = randomBytes(8)
  return 'O8-' + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('')
}

export const createOrder = createServerFn({ method: 'POST' })
  .validator(createOrderInput)
  .handler(async ({ data }) => {
    const { items, subtotal } = await priceItems(data.items)
    const coupon = data.couponCode ? await resolveCoupon(data.couponCode, subtotal) : null
    const discount = coupon?.discount ?? 0

    const [order] = await db
      .insert(orders)
      .values({
        ...data.customer,
        country: 'India',
        items,
        total: subtotal - discount,
        couponCode: coupon?.code ?? null,
        discount,
        orderCode: newOrderCode(),
      })
      .returning({ orderCode: orders.orderCode })
    return order
  })

export const getOrderForPayment = createServerFn({ method: 'GET' })
  .validator(z.object({ orderCode: orderCodeSchema }))
  .handler(async ({ data }) => {
    const [order] = await db
      .select({
        orderCode: orders.orderCode,
        name: orders.name,
        items: orders.items,
        total: orders.total,
        discount: orders.discount,
        couponCode: orders.couponCode,
        status: orders.status,
      })
      .from(orders)
      .where(eq(orders.orderCode, data.orderCode))
    return order ?? null
  })

// ---------- Admin ----------

export const adminListOrders = createServerFn({ method: 'POST' })
  .validator(adminInput)
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const rows = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(500)
    return rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      whatsappSentAt: r.whatsappSentAt ? r.whatsappSentAt.toISOString() : null,
    }))
  })

export const adminSetStatus = createServerFn({ method: 'POST' })
  .validator(adminInput.extend({ id: z.number().int().positive(), status: z.enum(['pending', 'paid']) }))
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    await db.update(orders).set({ status: data.status }).where(eq(orders.id, data.id))
    return { ok: true }
  })

// Records that the admin opened the WhatsApp "order booked, payment pending" message.
export const adminMarkWhatsappSent = createServerFn({ method: 'POST' })
  .validator(adminInput.extend({ id: z.number().int().positive() }))
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const now = new Date()
    await db.update(orders).set({ whatsappSentAt: now }).where(eq(orders.id, data.id))
    return { whatsappSentAt: now.toISOString() }
  })
