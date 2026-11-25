import { createFileRoute, useNavigate, useRouter } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { CheckCircle2, Clock, Search } from 'lucide-react'
import { z } from 'zod'
import { getOrderForPayment } from '@/lib/orders.functions'
import { recentOrders } from '@/lib/recent-orders'
import { formatINR } from '@/lib/site'

export const Route = createFileRoute('/status')({
  validateSearch: z.object({ order: z.string().optional() }),
  loaderDeps: ({ search }) => ({ order: search.order }),
  loader: async ({ deps }) => {
    if (!deps.order) return { order: null, searched: false }
    const order = await getOrderForPayment({ data: { orderCode: deps.order } }).catch(() => null)
    return { order, searched: true }
  },
  head: () => ({ meta: [{ title: 'Check Payment Status — One8 Legend' }] }),
  component: StatusPage,
})

function StatusPage() {
  const { order, searched } = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = useNavigate({ from: '/status' })
  const router = useRouter()
  const [code, setCode] = useState(search.order ?? '')
  const [recent, setRecent] = useState<Array<string>>([])

  useEffect(() => setRecent(recentOrders()), [])
  useEffect(() => setCode(search.order ?? ''), [search.order])

  const lookup = (c: string) => navigate({ search: { order: c.trim().toUpperCase() } })

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-center font-display text-5xl">Payment Status</h1>
      <p className="mt-3 text-center text-mute">Enter your Order ID to check whether your payment has been confirmed.</p>

      <form onSubmit={(e) => { e.preventDefault(); lookup(code) }} className="mt-8 flex gap-3">
        <input className="field font-mono uppercase" placeholder="O8-XXXXXXXX" value={code} onChange={(e) => setCode(e.target.value)} required />
        <button className="btn-gold inline-flex items-center gap-2 rounded-lg px-6 font-semibold"><Search className="h-4 w-4" /> Check</button>
      </form>

      {recent.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-mute">
          Your recent orders:
          {recent.map((c) => (
            <button key={c} onClick={() => lookup(c)} className="rounded-full border border-line px-3 py-1 font-mono hover:border-gold hover:text-gold">{c}</button>
          ))}
        </div>
      )}

      {searched && !order && (
        <p className="mt-10 rounded-2xl border border-line p-6 text-center text-mute">No order found with that ID. Please check and try again.</p>
      )}

      {order && order.status === 'paid' && (
        <div className="rise mt-10 rounded-3xl border border-gold bg-gold/10 p-8 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-gold" />
          <p className="mt-5 font-display text-3xl leading-snug">
            Your Payment Has Been Done- Your Product will be dispatched soon- You will notify
          </p>
          <p className="mt-4 font-mono text-sm text-mute">{order.orderCode} · {formatINR(order.total)}</p>
        </div>
      )}

      {order && order.status === 'pending' && (
        <div className="rise mt-10 rounded-3xl border border-line bg-coal p-8 text-center">
          <Clock className="mx-auto h-14 w-14 text-mute" />
          <p className="mt-5 font-display text-3xl">Payment Pending</p>
          <p className="mt-3 text-mute">
            We haven't confirmed your payment of {formatINR(order.total)} yet. If you've already paid, our team will verify it shortly — please check back soon.
          </p>
          <p className="mt-4 font-mono text-sm text-mute">{order.orderCode}</p>
          <button onClick={() => router.invalidate()} className="mt-6 rounded-full border border-gold px-6 py-2.5 text-sm text-gold hover:bg-gold/10">Refresh status</button>
        </div>
      )}
    </div>
  )
}
