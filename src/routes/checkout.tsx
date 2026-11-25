import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { Lock, Tag, X } from 'lucide-react'
import { z } from 'zod'
import { useCatalog } from '@/lib/catalog'
import { useCart } from '@/lib/cart'
import type { CartLine } from '@/lib/cart'
import { checkCoupon, createOrder } from '@/lib/orders.functions'
import { formatINR, img } from '@/lib/site'
import { rememberOrder } from '@/lib/recent-orders'

const searchSchema = z.object({
  product: z.string().optional(),
  qty: z.coerce.number().int().min(1).max(5).optional().catch(1),
  size: z.string().optional(),
  source: z.enum(['cart']).optional(),
})

export const Route = createFileRoute('/checkout')({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: 'Checkout — One8 Legend' }] }),
  component: CheckoutPage,
})

const STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]

const DETAILS_KEY = 'one8-customer'
const empty = { name: '', email: '', mobile: '', address: '', city: '', pinCode: '', state: '' }
type Details = typeof empty

function CheckoutPage() {
  const search = Route.useSearch()
  const cart = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState<Details>(empty)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const { getProduct } = useCatalog()
  const [couponInput, setCouponInput] = useState('')
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null)
  const [couponError, setCouponError] = useState('')
  const [checkingCoupon, setCheckingCoupon] = useState(false)

  const buyNow = !!search.product
  const lines: Array<CartLine> = useMemo(
    () =>
      buyNow
        ? [{ productId: search.product!, size: search.size ?? null, quantity: search.qty ?? 1 }]
        : cart.lines,
    [buyNow, search.product, search.size, search.qty, cart.lines],
  )
  const subtotal = lines.reduce((n, l) => n + (getProduct(l.productId)?.price ?? 0) * l.quantity, 0)
  const total = subtotal - (coupon?.discount ?? 0)

  // A coupon applies to the cart it was checked against; drop it if the items change.
  const linesKey = JSON.stringify(lines)
  useEffect(() => setCoupon(null), [linesKey])

  const applyCoupon = async () => {
    const code = couponInput.trim().toUpperCase()
    if (!code) return
    setCouponError('')
    setCheckingCoupon(true)
    try {
      setCoupon(await checkCoupon({ data: { code, items: lines } }))
    } catch (err) {
      setCoupon(null)
      setCouponError(err instanceof Error ? err.message : 'This coupon code is not valid')
    } finally {
      setCheckingCoupon(false)
    }
  }

  // Autosave customer details on this device
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DETAILS_KEY)
      if (saved) setForm({ ...empty, ...JSON.parse(saved) })
    } catch {}
  }, [])
  const update = (k: keyof Details, v: string) =>
    setForm((f) => {
      const next = { ...f, [k]: v }
      localStorage.setItem(DETAILS_KEY, JSON.stringify(next))
      return next
    })

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const order = await createOrder({ data: { customer: form, items: lines, couponCode: coupon?.code } })
      rememberOrder(order.orderCode)
      if (!buyNow) cart.clear()
      navigate({ to: '/pay/$orderCode', params: { orderCode: order.orderCode } })
    } catch (err) {
      let msg = err instanceof Error ? err.message : 'Something went wrong'
      try {
        const issues = JSON.parse(msg)
        if (Array.isArray(issues)) msg = issues.map((i: { message: string }) => i.message).join('. ')
      } catch {}
      setError(msg)
      setSubmitting(false)
    }
  }

  if (!buyNow && !cart.ready) return <div className="min-h-[50vh]" />

  if (submitting) return <div className="mx-auto max-w-xl px-5 py-24 text-center text-mute">Creating your order…</div>

  if (lines.length === 0 || lines.some((l) => !getProduct(l.productId))) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-4xl">Nothing to check out</h1>
        <Link to="/" className="btn-gold mt-8 inline-block rounded-full px-8 py-3.5 font-semibold">Browse products</Link>
      </div>
    )
  }

  const input = (k: keyof Details, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">
      <span className="mb-1.5 block text-sm text-mute">{label}</span>
      <input className="field" value={form[k]} onChange={(e) => update(k, e.target.value)} required {...props} />
    </label>
  )

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-display text-5xl">Shipping Details</h1>
      <p className="mt-2 text-mute">Your details are saved on this device for faster checkout next time.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">{input('name', 'Full Name', { autoComplete: 'name', maxLength: 100 })}</div>
          {input('email', 'Email ID', { type: 'email', autoComplete: 'email' })}
          {input('mobile', 'Mobile No.', { type: 'tel', autoComplete: 'tel', inputMode: 'numeric', pattern: '(\\+91[\\-\\s]?)?[6-9]\\d{9}', title: '10-digit Indian mobile number' })}
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-sm text-mute">Shipping Address</span>
            <textarea className="field min-h-24" value={form.address} onChange={(e) => update('address', e.target.value)} required autoComplete="street-address" maxLength={500} />
          </label>
          {input('city', 'City', { autoComplete: 'address-level2' })}
          {input('pinCode', 'Pin Code', { inputMode: 'numeric', pattern: '\\d{6}', title: '6-digit PIN code', autoComplete: 'postal-code' })}
          <label className="block">
            <span className="mb-1.5 block text-sm text-mute">State</span>
            <select className="field" value={form.state} onChange={(e) => update('state', e.target.value)} required>
              <option value="">Select state</option>
              {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm text-mute">Country</span>
            <input className="field cursor-not-allowed opacity-80" value="India" readOnly />
          </label>

          {error && <p className="text-sm text-red-400 sm:col-span-2">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-gold inline-flex items-center justify-center gap-2 rounded-full py-4 font-semibold disabled:opacity-60 sm:col-span-2">
            <Lock className="h-4 w-4" /> {submitting ? 'Creating your order…' : `Proceed to Pay ${formatINR(total)}`}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-line bg-coal p-6">
          <h2 className="font-display text-2xl">Your Order</h2>
          <ul className="mt-5 space-y-4">
            {lines.map((l) => {
              const p = getProduct(l.productId)!
              return (
                <li key={`${l.productId}-${l.size}`} className="flex gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white">
                    <img src={img(p.images[0], 160)} alt="" className="h-full w-full object-contain p-1" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-mute">Qty {l.quantity}{l.size ? ` · ${l.size}` : ''}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatINR(p.price * l.quantity)}</p>
                </li>
              )
            })}
          </ul>
          <div className="mt-5 border-t border-line pt-5">
            {coupon ? (
              <div className="flex items-center justify-between rounded-lg border border-gold/50 bg-gold/10 px-3 py-2 text-sm">
                <span className="inline-flex items-center gap-2 text-gold"><Tag className="h-4 w-4" /> {coupon.code} applied</span>
                <button type="button" onClick={() => { setCoupon(null); setCouponInput('') }} className="text-mute hover:text-ivory" aria-label="Remove coupon">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); applyCoupon() }} className="flex gap-2">
                <input
                  className="field font-mono uppercase"
                  placeholder="Coupon code"
                  value={couponInput}
                  onChange={(e) => { setCouponInput(e.target.value); setCouponError('') }}
                  maxLength={30}
                  aria-label="Coupon code"
                />
                <button disabled={checkingCoupon || !couponInput.trim()} className="rounded-lg border border-gold px-4 text-sm font-semibold text-gold hover:bg-gold/10 disabled:opacity-50">
                  {checkingCoupon ? '…' : 'Apply'}
                </button>
              </form>
            )}
            {couponError && <p className="mt-2 text-xs text-red-400">{couponError}</p>}
          </div>
          <div className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-mute">Subtotal</span><span>{formatINR(subtotal)}</span></div>
            {coupon && (
              <div className="flex justify-between text-gold"><span>Coupon discount</span><span>−{formatINR(coupon.discount)}</span></div>
            )}
            <div className="flex justify-between"><span className="text-mute">Shipping</span><span className="text-gold">Free</span></div>
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-5 text-lg font-semibold">
            <span>Total</span><span className="text-gold">{formatINR(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
