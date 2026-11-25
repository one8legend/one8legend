import { Link, createFileRoute, notFound, useNavigate } from '@tanstack/react-router'
import { useState, type ReactNode } from 'react'
import { Check, Minus, Plus, ShoppingBag, Truck, Zap } from 'lucide-react'
import { getProductById } from '@/lib/catalog.functions'
import { MAX_QTY, useCart } from '@/lib/cart'
import { formatINR, img } from '@/lib/site'

export const Route = createFileRoute('/products/$productId')({
  loader: async ({ params }) => {
    const found = await getProductById({ data: { id: params.productId } })
    if (!found) throw notFound()
    return found
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? 'Product'} — One8 Legend` },
      { name: 'description', content: loaderData?.product.description ?? '' },
    ],
  }),
  // Keyed so size/quantity/gallery state resets when moving between products.
  component: () => <ProductPage key={Route.useLoaderData().product.id} />,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl">Product not found</h1>
      <Link to="/" className="mt-6 inline-block text-gold">Back to home</Link>
    </div>
  ),
})

function ProductPage() {
  const { product, category } = Route.useLoaderData()
  const { add } = useCart()
  const navigate = useNavigate()
  const [active, setActive] = useState(0)
  const [size, setSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  const needsSize = !!product.sizes
  const ensureSize = () => {
    if (needsSize && !size) {
      setError('Please select your size')
      return false
    }
    setError('')
    return true
  }

  const onAdd = () => {
    if (!ensureSize()) return
    add({ productId: product.id, size, quantity: qty })
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  const onBuy = () => {
    if (!ensureSize()) return
    navigate({ to: '/checkout', search: { product: product.id, qty, size: size ?? undefined } })
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="mb-8 text-sm text-mute">
        <Link to="/" className="hover:text-gold">Home</Link> <span className="mx-2">/</span>
        <Link to="/category/$category" params={{ category: category.id }} className="hover:text-gold">{category.label}</Link>
        <span className="mx-2">/</span>
        <span className="text-ivory">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Gallery: 1 main + 4 others */}
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          <div className="flex gap-3 md:flex-col">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                className={`aspect-square w-16 overflow-hidden rounded-xl border bg-white md:w-20 ${
                  i === active ? 'border-gold ring-2 ring-gold/40' : 'border-line opacity-70 hover:opacity-100'
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <img src={img(src, 200)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-hidden rounded-2xl border border-line bg-white">
            <img
              key={active}
              src={img(product.images[active] ?? product.images[0], 1200)}
              alt={product.name}
              className="rise aspect-square h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Details */}
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-gold">{category.singular}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{product.name}</h1>
          <p className="mt-2 text-mute">{product.tagline}</p>

          <div className="mt-6 flex items-baseline gap-4">
            <span className="text-3xl font-semibold text-gold">{formatINR(product.price)}</span>
            {product.mrp && (
              <>
                <span className="text-lg text-mute line-through">{formatINR(product.mrp)}</span>
                <span className="rounded-full border border-gold/50 px-3 py-0.5 text-xs text-gold">
                  Save {formatINR(product.mrp - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-mute">Inclusive of all taxes</p>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-ivory/80">Description</h2>
          <p className="mt-2 leading-relaxed text-mute">{product.description}</p>

          <ProductDetailsTable />

          {product.sizes && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ivory/80">Size</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSize(s); setError('') }}
                    className={`min-w-16 rounded-lg border px-4 py-2.5 text-sm transition ${
                      size === s ? 'border-gold bg-gold font-semibold text-ink' : 'border-line hover:border-gold'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ivory/80">Quantity</h2>
            <div className="mt-3 inline-flex items-center rounded-full border border-line">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center hover:text-gold" aria-label="Decrease quantity">
                <Minus className="h-4 w-4" />
              </button>
              <select
                value={qty}
                onChange={(e) => setQty(+e.target.value)}
                className="appearance-none bg-transparent px-2 text-center text-lg font-semibold outline-none"
                aria-label="Quantity"
              >
                {Array.from({ length: MAX_QTY }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n} className="bg-coal">{n}</option>
                ))}
              </select>
              <button onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} className="grid h-11 w-11 place-items-center hover:text-gold" aria-label="Increase quantity">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <span className="ml-3 text-xs text-mute">Max {MAX_QTY} per order</span>
          </div>

          {error && <p className="mt-5 text-sm text-red-400">{error}</p>}

          <DeliveryEstimate productId={product.id} />

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              onClick={onAdd}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold px-6 py-4 font-semibold text-gold transition hover:bg-gold/10"
            >
              {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
            <button onClick={onBuy} className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold">
              <Zap className="h-5 w-5" /> Buy Now
            </button>
          </div>
          {added && (
            <p className="mt-3 text-sm text-mute">
              Added {qty} × {product.name}.{' '}
              <Link to="/cart" className="text-gold underline">View cart</Link>
            </p>
          )}

          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-line pt-6 text-center text-xs text-mute">
            <div>100% Original</div>
            <div>UPI Secure Pay</div>
            <div>Pan-India Delivery</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const DETAILS: Array<{ label: string; value: ReactNode }> = [
  {
    label: 'Manufacturer',
    value: (
      <>
        <span className="font-semibold text-ivory">Putian Shenghui Sport Goods Co., Ltd.</span>
        <span className="mt-1 block">
          Address: 196 Zhenxia, Longshan Village, Xitianwei Town, Licheng District, Putian, Fujian, China
        </span>
        <span className="mt-1 block">
          Email:{' '}
          <a href="mailto:putianshenghuisports@netease.com" className="break-all text-gold hover:underline">
            putianshenghuisports@netease.com
          </a>
        </span>
      </>
    ),
  },
  {
    label: 'Importer',
    value: (
      <>
        <span className="font-semibold text-ivory">One8 Legend</span> (one8shoes.shop)
      </>
    ),
  },
  { label: 'Country of Origin', value: 'China' },
  { label: 'Warranty*', value: '6 Months' },
]

function ProductDetailsTable() {
  return (
    <div className="mt-8">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ivory/80">Product Details</h2>
      <div className="mt-3 overflow-hidden rounded-2xl border border-gold/30 bg-coal/60">
        <table className="w-full text-left text-sm">
          <tbody>
            {DETAILS.map((row, i) => (
              <tr key={row.label} className={i > 0 ? 'border-t border-line' : ''}>
                <th
                  scope="row"
                  className="w-[38%] whitespace-nowrap border-r border-line bg-gold/[0.07] px-4 py-3 align-top text-xs font-semibold uppercase tracking-[0.12em] text-gold"
                >
                  {row.label}
                </th>
                <td className="px-4 py-3 leading-relaxed text-mute">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-mute">
        *Warranty terms apply.{' '}
        <Link to="/warranty-claims" className="text-gold hover:underline">Warranty claims</Link>
      </p>
    </div>
  )
}

/** Stable pseudo-random 5–9 day delivery window per product (same on server and client). */
function deliveryDaysFor(id: string) {
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return 5 + (h % 5)
}

function DeliveryEstimate({ productId }: { productId: string }) {
  const days = deliveryDaysFor(productId)
  // Date formatting in IST so the server render and browser agree for Indian shoppers.
  const date = new Date(Date.now() + days * 86_400_000).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Kolkata',
  })
  return (
    <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold/30 bg-coal/60 p-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
        <Truck className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-[0.2em] text-mute">Expected Delivery</p>
        <p className="mt-0.5 text-ivory">
          <span className="font-semibold text-gold">{days} days</span>
          <span className="text-mute"> · by </span>
          <span suppressHydrationWarning className="font-semibold">{date}</span>
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-[10px] uppercase tracking-[0.2em] text-mute">Shipped by</p>
        <div className="mt-1 rounded-lg bg-white px-2.5 py-1.5">
          <img src="/brand/shiprocket-logo.svg" alt="Shiprocket" className="h-4 w-auto sm:h-5" width={104} height={23} />
        </div>
      </div>
    </div>
  )
}
