import { Link, createFileRoute } from '@tanstack/react-router'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCatalog } from '@/lib/catalog'
import { MAX_QTY, useCart } from '@/lib/cart'
import { formatINR, img } from '@/lib/site'

export const Route = createFileRoute('/cart')({
  head: () => ({ meta: [{ title: 'Your Cart — One8 Legend' }] }),
  component: CartPage,
})

function CartPage() {
  const { lines, ready, total, setQuantity, remove } = useCart()
  const { getProduct } = useCatalog()

  if (!ready) return <div className="min-h-[50vh]" />

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-gold" />
        <h1 className="mt-6 font-display text-4xl">Your cart is empty</h1>
        <p className="mt-3 text-mute">Discover shoes, bags, wallets and belts made to last.</p>
        <Link to="/" className="btn-gold mt-8 inline-block rounded-full px-8 py-3.5 font-semibold">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-display text-5xl">Your Cart</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((line, i) => {
            const p = getProduct(line.productId)
            if (!p) return null
            return (
              <li key={`${line.productId}-${line.size}`} className="flex gap-5 py-6">
                <Link to="/products/$productId" params={{ productId: p.id }} className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-white">
                  <img src={img(p.images[0], 240)} alt={p.name} className="h-full w-full object-contain p-2" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link to="/products/$productId" params={{ productId: p.id }} className="font-display text-2xl hover:text-gold">{p.name}</Link>
                      {line.size && <p className="text-sm text-mute">Size: {line.size}</p>}
                      <p className="text-sm text-mute">{formatINR(p.price)} each</p>
                    </div>
                    <p className="font-semibold text-gold">{formatINR(p.price * line.quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-full border border-line">
                      <button onClick={() => setQuantity(i, line.quantity - 1)} className="grid h-9 w-9 place-items-center hover:text-gold" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
                      <span className="w-6 text-center font-semibold">{line.quantity}</span>
                      <button onClick={() => setQuantity(i, line.quantity + 1)} disabled={line.quantity >= MAX_QTY} className="grid h-9 w-9 place-items-center hover:text-gold disabled:opacity-30" aria-label="Increase"><Plus className="h-4 w-4" /></button>
                    </div>
                    <button onClick={() => remove(i)} className="inline-flex items-center gap-1 text-sm text-mute hover:text-red-400">
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <aside className="h-fit rounded-2xl border border-line bg-coal p-6">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-mute">Subtotal</span><span>{formatINR(total)}</span></div>
            <div className="flex justify-between"><span className="text-mute">Shipping</span><span className="text-gold">Free</span></div>
          </div>
          <div className="mt-5 flex justify-between border-t border-line pt-5 text-lg font-semibold">
            <span>Total</span><span className="text-gold">{formatINR(total)}</span>
          </div>
          <Link to="/checkout" search={{ source: 'cart' }} className="btn-gold mt-6 block rounded-full py-4 text-center font-semibold">
            Buy Now
          </Link>
          <Link to="/" className="mt-3 block text-center text-sm text-mute hover:text-gold">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
