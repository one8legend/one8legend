import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { asc, eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { categories, coupons, products } from '../../db/schema.js'
import type { Category, Product } from '@/data/products'
import { adminInput, checkAdmin } from '@/lib/admin-auth'

type ProductRow = typeof products.$inferSelect
type CategoryRow = typeof categories.$inferSelect

const toProduct = (r: ProductRow): Product => ({
  id: r.id,
  category: r.categoryId,
  name: r.name,
  tagline: r.tagline,
  description: r.description,
  price: r.price,
  mrp: r.mrp && r.mrp > r.price ? r.mrp : undefined,
  sizes: r.sizes && r.sizes.length > 0 ? r.sizes : undefined,
  images: r.images,
})
const toCategory = (r: CategoryRow): Category => ({ id: r.id, label: r.label, singular: r.singular, blurb: r.blurb })

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens only')

// ---------- Public ----------

export const getCatalog = createServerFn({ method: 'GET' }).handler(async () => {
  const [cats, prods] = await Promise.all([
    db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.createdAt)),
    db
      .select()
      .from(products)
      .where(eq(products.active, true))
      .orderBy(asc(products.sortOrder), asc(products.createdAt)),
  ])
  return { categories: cats.map(toCategory), products: prods.map(toProduct) }
})

export const getProductById = createServerFn({ method: 'GET' })
  .validator(z.object({ id: z.string().max(200) }))
  .handler(async ({ data }) => {
    const [row] = await db.select().from(products).where(eq(products.id, data.id))
    if (!row || !row.active) return null
    const [cat] = await db.select().from(categories).where(eq(categories.id, row.categoryId))
    return { product: toProduct(row), category: toCategory(cat) }
  })

export const getCategoryPage = createServerFn({ method: 'GET' })
  .validator(z.object({ id: z.string().max(200) }))
  .handler(async ({ data }) => {
    const [cat] = await db.select().from(categories).where(eq(categories.id, data.id))
    if (!cat) return null
    const rows = await db
      .select()
      .from(products)
      .where(eq(products.categoryId, cat.id))
      .orderBy(asc(products.sortOrder), asc(products.createdAt))
    return { category: toCategory(cat), products: rows.filter((r) => r.active).map(toProduct) }
  })

// ---------- Admin: products ----------

export const adminListCatalog = createServerFn({ method: 'POST' })
  .validator(adminInput)
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const [cats, prods] = await Promise.all([
      db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.createdAt)),
      db.select().from(products).orderBy(asc(products.sortOrder), asc(products.createdAt)),
    ])
    return {
      categories: cats.map(toCategory),
      products: prods.map((r) => ({ ...toProduct(r), mrp: r.mrp ?? undefined, active: r.active })),
    }
  })

const imagePath = z
  .string()
  .trim()
  .max(500)
  .regex(/^\/(img|api\/images)\/[A-Za-z0-9._\-/]+$/, 'Images must be uploaded from the dashboard')

const productInput = adminInput.extend({
  originalId: z.string().max(200).nullable(), // null when creating
  product: z.object({
    id: slugSchema,
    category: z.string().max(80),
    name: z.string().trim().min(2).max(150),
    tagline: z.string().trim().max(200),
    description: z.string().trim().max(5000),
    price: z.number().int().min(1).max(10_000_000),
    mrp: z.number().int().min(1).max(10_000_000).nullable(),
    sizes: z.array(z.string().trim().min(1).max(20)).max(30),
    images: z.array(imagePath).min(1, 'Add at least one image').max(5, 'Up to 5 images'),
    active: z.boolean(),
  }),
})

export const adminSaveProduct = createServerFn({ method: 'POST' })
  .validator(productInput)
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const p = data.product
    const [cat] = await db.select({ id: categories.id }).from(categories).where(eq(categories.id, p.category))
    if (!cat) throw new Error('Choose a valid category')
    if (p.mrp != null && p.mrp <= p.price) throw new Error('MRP must be higher than the selling price (or leave it empty)')
    const values = {
      id: p.id,
      categoryId: p.category,
      name: p.name,
      tagline: p.tagline,
      description: p.description,
      price: p.price,
      mrp: p.mrp,
      sizes: p.sizes.length ? p.sizes : null,
      images: p.images,
      active: p.active,
    }
    if (data.originalId == null || data.originalId !== p.id) {
      const [clash] = await db.select({ id: products.id }).from(products).where(eq(products.id, p.id))
      if (clash) throw new Error('Another product already uses this URL slug')
    }
    if (data.originalId == null) {
      await db.insert(products).values(values)
    } else {
      const updated = await db.update(products).set(values).where(eq(products.id, data.originalId)).returning({ id: products.id })
      if (!updated.length) throw new Error('Product not found')
    }
    return { ok: true }
  })

export const adminDeleteProduct = createServerFn({ method: 'POST' })
  .validator(adminInput.extend({ id: z.string().max(200) }))
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    await db.delete(products).where(eq(products.id, data.id))
    return { ok: true }
  })

// ---------- Admin: categories ----------

export const adminSaveCategory = createServerFn({ method: 'POST' })
  .validator(
    adminInput.extend({
      originalId: z.string().max(80).nullable(),
      category: z.object({
        id: slugSchema,
        label: z.string().trim().min(2).max(60),
        singular: z.string().trim().min(2).max(60),
        blurb: z.string().trim().max(300),
      }),
    }),
  )
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const c = data.category
    if (data.originalId == null || data.originalId !== c.id) {
      const [clash] = await db.select({ id: categories.id }).from(categories).where(eq(categories.id, c.id))
      if (clash) throw new Error('Another category already uses this URL slug')
    }
    if (data.originalId == null) {
      const existing = await db.select({ id: categories.id }).from(categories)
      await db.insert(categories).values({ ...c, sortOrder: existing.length })
    } else {
      // Product category references follow the rename (ON UPDATE CASCADE).
      await db.update(categories).set(c).where(eq(categories.id, data.originalId))
    }
    return { ok: true }
  })

export const adminDeleteCategory = createServerFn({ method: 'POST' })
  .validator(adminInput.extend({ id: z.string().max(80) }))
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const inUse = await db.select({ id: products.id }).from(products).where(eq(products.categoryId, data.id)).limit(1)
    if (inUse.length) throw new Error('Move or delete the products in this category first')
    await db.delete(categories).where(eq(categories.id, data.id))
    return { ok: true }
  })

// ---------- Admin: coupons ----------

export const adminListCoupons = createServerFn({ method: 'POST' })
  .validator(adminInput)
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const rows = await db.select().from(coupons).orderBy(asc(coupons.createdAt))
    return rows.map((r) => ({
      ...r,
      expiresAt: r.expiresAt ? r.expiresAt.toISOString() : null,
      createdAt: r.createdAt.toISOString(),
    }))
  })

export const adminSaveCoupon = createServerFn({ method: 'POST' })
  .validator(
    adminInput.extend({
      id: z.number().int().positive().nullable(),
      coupon: z.object({
        code: z
          .string()
          .trim()
          .toUpperCase()
          .regex(/^[A-Z0-9_-]{3,30}$/, 'Code must be 3–30 letters, numbers, - or _'),
        discount: z.number().int().min(1).max(1_000_000),
        minOrder: z.number().int().min(0).max(10_000_000),
        active: z.boolean(),
        expiresAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(), // last valid day, India time
      }),
    }),
  )
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    const c = data.coupon
    const values = {
      code: c.code,
      discount: c.discount,
      minOrder: c.minOrder,
      active: c.active,
      // Valid through the end of the chosen day in India (IST, UTC+5:30).
      expiresAt: c.expiresAt ? new Date(`${c.expiresAt}T23:59:59.999+05:30`) : null,
    }
    const [clash] = await db.select({ id: coupons.id }).from(coupons).where(eq(coupons.code, c.code))
    if (clash && clash.id !== data.id) throw new Error('A coupon with this code already exists')
    if (data.id == null) await db.insert(coupons).values(values)
    else await db.update(coupons).set(values).where(eq(coupons.id, data.id))
    return { ok: true }
  })

export const adminDeleteCoupon = createServerFn({ method: 'POST' })
  .validator(adminInput.extend({ id: z.number().int().positive() }))
  .handler(async ({ data }) => {
    checkAdmin(data.password)
    await db.delete(coupons).where(eq(coupons.id, data.id))
    return { ok: true }
  })
