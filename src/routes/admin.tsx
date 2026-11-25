import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { LogOut, Package, ReceiptText, Tags, TicketPercent } from 'lucide-react'
import { adminListOrders } from '@/lib/orders.functions'
import { OrdersPanel } from '@/components/admin/OrdersPanel'
import { ProductsPanel } from '@/components/admin/ProductsPanel'
import { CategoriesPanel } from '@/components/admin/CategoriesPanel'
import { CouponsPanel } from '@/components/admin/CouponsPanel'
import { errorMessage } from '@/components/admin/shared'

export const Route = createFileRoute('/admin')({
  head: () => ({ meta: [{ title: 'Admin Dashboard — One8 Legend' }, { name: 'robots', content: 'noindex' }] }),
  component: AdminPage,
})

const PW_KEY = 'one8-admin'
const TABS = [
  { id: 'orders', label: 'Orders', Icon: ReceiptText },
  { id: 'products', label: 'Products', Icon: Package },
  { id: 'categories', label: 'Categories', Icon: Tags },
  { id: 'coupons', label: 'Coupons', Icon: TicketPercent },
] as const
type Tab = (typeof TABS)[number]['id']

function AdminPage() {
  const [password, setPassword] = useState('')
  const [authed, setAuthed] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState<Tab>('orders')

  const signIn = async (pw: string) => {
    setLoading(true)
    setError('')
    try {
      // Any admin call verifies the password; listing orders is the cheapest useful one.
      await adminListOrders({ data: { password: pw } })
      sessionStorage.setItem(PW_KEY, pw)
      setAuthed(true)
    } catch (e) {
      setError(errorMessage(e, 'Could not sign in'))
      setAuthed(false)
      sessionStorage.removeItem(PW_KEY)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const saved = sessionStorage.getItem(PW_KEY)
    if (saved) {
      setPassword(saved)
      signIn(saved)
    }
  }, [])

  if (!authed) {
    return (
      <div className="mx-auto max-w-sm px-5 py-24">
        <h1 className="text-center font-display text-4xl">Admin Login</h1>
        <p className="mt-2 text-center text-sm text-mute">One8 Legend store dashboard</p>
        <form onSubmit={(e) => { e.preventDefault(); signIn(password) }} className="mt-8 space-y-4">
          <input type="password" className="field" placeholder="Admin password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button disabled={loading} className="btn-gold w-full rounded-full py-3.5 font-semibold disabled:opacity-60">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl">Store Dashboard</h1>
          <p className="text-sm text-mute">Manage orders, products, categories and coupon codes.</p>
        </div>
        <button
          onClick={() => { sessionStorage.removeItem(PW_KEY); setAuthed(false); setPassword('') }}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-gold"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>

      <div className="mt-8 flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition ${
              tab === id ? 'border-gold text-gold' : 'border-transparent text-mute hover:text-ivory'
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'orders' && <OrdersPanel password={password} />}
        {tab === 'products' && <ProductsPanel password={password} onManageCategories={() => setTab('categories')} />}
        {tab === 'categories' && <CategoriesPanel password={password} />}
        {tab === 'coupons' && <CouponsPanel password={password} />}
      </div>
    </div>
  )
}
