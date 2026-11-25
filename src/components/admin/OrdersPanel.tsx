import { useEffect, useMemo, useState } from 'react'
import { Check, MessageCircle, RefreshCw, Search } from 'lucide-react'
import { adminListOrders, adminMarkWhatsappSent, adminSetStatus } from '@/lib/orders.functions'
import { formatINR, site } from '@/lib/site'
import { errorMessage } from './shared'

type AdminOrder = Awaited<ReturnType<typeof adminListOrders>>[number]

// wa.me needs the number in international format without "+", e.g. 919876543210.
function whatsappNumber(mobile: string) {
  const digits = mobile.replace(/\D/g, '')
  return digits.length === 10 ? `91${digits}` : digits
}

function pendingMessage(o: AdminOrder) {
  const origin = window.location.origin
  const items = o.items.map((i) => `• ${i.name}${i.size ? ` (${i.size})` : ''} × ${i.quantity}`).join('\n')
  return [
    `Hi ${o.name.split(' ')[0]}, thank you for shopping with ${site.name}!`,
    '',
    `Your order *${o.orderCode}* has been booked.`,
    items,
    o.discount > 0 ? `Coupon ${o.couponCode}: −${formatINR(o.discount)}` : null,
    `Amount: *${formatINR(o.total)}*`,
    'Payment status: *PENDING*',
    '',
    `Please complete your UPI payment to ${site.upiId}, or scan the QR code here:`,
    `${origin}/pay/${o.orderCode}`,
    '',
    `Check your payment status: ${origin}/status?order=${o.orderCode}`,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

export function OrdersPanel({ password }: { password: string }) {
  const [orders, setOrders] = useState<Array<AdminOrder>>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState<'all' | 'pending' | 'paid'>('all')
  const [query, setQuery] = useState('')
  const [savingId, setSavingId] = useState<number | null>(null)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setOrders(await adminListOrders({ data: { password } }))
    } catch (e) {
      setError(errorMessage(e, 'Could not load orders'))
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { load() }, [])

  const setStatus = async (id: number, status: 'pending' | 'paid') => {
    setSavingId(id)
    try {
      await adminSetStatus({ data: { password, id, status } })
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
    } catch (e) {
      setError(errorMessage(e, 'Could not update status'))
    } finally {
      setSavingId(null)
    }
  }

  const sendWhatsapp = (o: AdminOrder) => {
    const url = `https://wa.me/${whatsappNumber(o.mobile)}?text=${encodeURIComponent(pendingMessage(o))}`
    window.open(url, '_blank', 'noopener')
    adminMarkWhatsappSent({ data: { password, id: o.id } })
      .then(({ whatsappSentAt }) => setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, whatsappSentAt } : x))))
      .catch(() => {})
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return orders.filter(
      (o) =>
        (filter === 'all' || o.status === filter) &&
        (!q || [o.orderCode, o.name, o.email, o.mobile, o.city].some((v) => v.toLowerCase().includes(q))),
    )
  }, [orders, filter, query])

  const stats = useMemo(() => {
    const paid = orders.filter((o) => o.status === 'paid')
    return {
      total: orders.length,
      pending: orders.length - paid.length,
      paid: paid.length,
      revenue: paid.reduce((n, o) => n + o.total, 0),
    }
  }, [orders])

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          ['Total Orders', stats.total],
          ['Pending', stats.pending],
          ['Paid', stats.paid],
          ['Paid Revenue', formatINR(stats.revenue)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-line bg-coal p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-mute">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-gold">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {(['all', 'pending', 'paid'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm capitalize ${filter === f ? 'border-gold bg-gold text-ink' : 'border-line text-mute hover:border-gold'}`}
          >
            {f}
          </button>
        ))}
        <button onClick={load} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm hover:border-gold">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </button>
        <div className="relative ml-auto w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
          <input className="field pl-9" placeholder="Search name, email, mobile, order ID" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[1080px] text-left text-sm">
          <thead className="bg-coal text-xs uppercase tracking-[0.15em] text-mute">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Shipping Address</th>
              <th className="p-4">Products</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment Status</th>
              <th className="p-4">WhatsApp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visible.length === 0 && (
              <tr><td colSpan={7} className="p-10 text-center text-mute">{loading ? 'Loading…' : 'No orders yet.'}</td></tr>
            )}
            {visible.map((o) => (
              <tr key={o.id} className="align-top">
                <td className="p-4">
                  <p className="font-mono text-gold">{o.orderCode}</p>
                  <p className="text-xs text-mute">{new Date(o.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</p>
                </td>
                <td className="p-4">
                  <p className="font-semibold">{o.name}</p>
                  <p className="text-mute">{o.email}</p>
                  <p className="text-mute">{o.mobile}</p>
                </td>
                <td className="max-w-56 p-4 text-mute">
                  {o.address}, {o.city}, {o.state} – {o.pinCode}, {o.country}
                </td>
                <td className="p-4">
                  {o.items.map((i, idx) => (
                    <p key={idx}>
                      {i.name} <span className="text-mute">× {i.quantity}{i.size ? ` · ${i.size}` : ''} · {formatINR(i.price)}</span>
                    </p>
                  ))}
                </td>
                <td className="p-4">
                  <p className="font-semibold">{formatINR(o.total)}</p>
                  {o.discount > 0 && (
                    <p className="text-xs text-gold">{o.couponCode} −{formatINR(o.discount)}</p>
                  )}
                </td>
                <td className="p-4">
                  <select
                    value={o.status}
                    disabled={savingId === o.id}
                    onChange={(e) => setStatus(o.id, e.target.value as 'pending' | 'paid')}
                    className={`rounded-full border px-3 py-1.5 text-sm font-semibold outline-none ${
                      o.status === 'paid' ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300' : 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    <option value="pending" className="bg-coal text-ivory">Pending</option>
                    <option value="paid" className="bg-coal text-ivory">Paid</option>
                  </select>
                </td>
                <td className="p-4">
                  {o.status === 'pending' ? (
                    <>
                      <button
                        onClick={() => sendWhatsapp(o)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-ink hover:brightness-110"
                        title="Send 'order booked, payment pending' on WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" /> {o.whatsappSentAt ? 'Send again' : 'Send message'}
                      </button>
                      {o.whatsappSentAt && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-mute">
                          <Check className="h-3 w-3" /> Sent {new Date(o.whatsappSentAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-xs text-mute">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
