import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Check, Copy, Smartphone } from 'lucide-react'
import { getOrderForPayment } from '@/lib/orders.functions'
import { formatINR, site } from '@/lib/site'

export const Route = createFileRoute('/pay/$orderCode')({
  loader: async ({ params }) => {
    const order = await getOrderForPayment({ data: { orderCode: params.orderCode } }).catch(() => null)
    if (!order) throw notFound()
    return order
  },
  head: () => ({ meta: [{ title: 'Pay with UPI — One8 Legend' }] }),
  component: PayPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl">Order not found</h1>
      <Link to="/status" className="mt-6 inline-block text-gold">Check payment status</Link>
    </div>
  ),
})

function PayPage() {
  const order = Route.useLoaderData()
  const [qr, setQr] = useState('')
  const [copied, setCopied] = useState(false)

  const upiLink =
    `upi://pay?pa=${encodeURIComponent(site.upiId)}` +
    `&pn=${encodeURIComponent(site.upiPayeeName)}` +
    `&am=${order.total.toFixed(2)}&cu=INR` +
    `&tn=${encodeURIComponent(`Order ${order.orderCode}`)}`

  useEffect(() => {
    QRCode.toDataURL(upiLink, { width: 640, margin: 1, color: { dark: '#0a0a0a', light: '#ffffff' } }).then(setQr)
  }, [upiLink])

  const copy = () => {
    navigator.clipboard?.writeText(site.upiId)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-gold/40 bg-coal p-8 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Scan &amp; Pay</p>
          <p className="mt-3 font-display text-5xl text-gold">{formatINR(order.total)}</p>
          <div className="mx-auto mt-6 aspect-square w-full max-w-xs overflow-hidden rounded-2xl bg-white p-3">
            {qr ? <img src={qr} alt={`UPI QR code to pay ${formatINR(order.total)}`} className="h-full w-full" /> : <div className="h-full w-full animate-pulse bg-neutral-200" />}
          </div>
          <p className="mt-4 text-sm text-mute">Scan with GPay, PhonePe, Paytm or any UPI app</p>
          <button onClick={copy} className="mt-3 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-gold">
            UPI ID: <span className="font-semibold text-ivory">{site.upiId}</span>
            {copied ? <Check className="h-4 w-4 text-gold" /> : <Copy className="h-4 w-4" />}
          </button>
          <a href={upiLink} className="btn-gold mt-5 flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold md:hidden">
            <Smartphone className="h-4 w-4" /> Pay with UPI App
          </a>

          <Link
            to="/status"
            search={{ order: order.orderCode }}
            className="mt-8 block rounded-full border border-gold py-3.5 font-semibold text-gold transition hover:bg-gold/10"
          >
            Check your payment status
          </Link>
        </div>

        <div>
          <h1 className="font-display text-4xl">Thank you, {order.name.split(' ')[0]}!</h1>
          <p className="mt-3 text-mute">
            Your order has been placed. Complete the UPI payment of <span className="text-ivory">{formatINR(order.total)}</span> to confirm it.
          </p>
          <div className="mt-6 rounded-2xl border border-line p-5">
            <p className="text-sm text-mute">Order ID</p>
            <p className="font-mono text-2xl tracking-wider text-gold">{order.orderCode}</p>
            <p className="mt-1 text-xs text-mute">Save this ID to check your payment status anytime.</p>
          </div>
          <ul className="mt-6 divide-y divide-line border-y border-line text-sm">
            {order.items.map((i, idx) => (
              <li key={idx} className="flex justify-between py-3">
                <span>{i.name} × {i.quantity}{i.size ? ` (${i.size})` : ''}</span>
                <span>{formatINR(i.price * i.quantity)}</span>
              </li>
            ))}
            {order.discount > 0 && (
              <li className="flex justify-between py-3 text-gold">
                <span>Coupon {order.couponCode}</span>
                <span>−{formatINR(order.discount)}</span>
              </li>
            )}
            <li className="flex justify-between py-3 font-semibold">
              <span>Total to pay</span>
              <span className="text-gold">{formatINR(order.total)}</span>
            </li>
          </ul>
          <ol className="mt-6 space-y-2 text-sm text-mute">
            <li>1. Scan the QR code and pay the exact amount.</li>
            <li>2. Our team verifies your payment.</li>
            <li>3. Your order status changes to <span className="text-gold">Paid</span> and is dispatched.</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
