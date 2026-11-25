import { useEffect, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { adminDeleteCoupon, adminListCoupons, adminSaveCoupon } from '@/lib/catalog.functions'
import { formatINR } from '@/lib/site'
import { Field, btnDanger, btnGhost, errorMessage } from './shared'

type Coupon = Awaited<ReturnType<typeof adminListCoupons>>[number]
type Draft = { code: string; discount: string; minOrder: string; expiresAt: string; active: boolean }

const DEFAULT_DISCOUNT = '250'
const blank: Draft = { code: '', discount: DEFAULT_DISCOUNT, minOrder: '', expiresAt: '', active: true }

// Expiry is stored as the end of the chosen day in India; show that date back in IST.
const istDate = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

function couponState(c: Coupon) {
  if (!c.active) return { label: 'Off', cls: 'border-line text-mute' }
  if (c.expiresAt && new Date(c.expiresAt).getTime() < Date.now()) return { label: 'Expired', cls: 'border-red-400/60 text-red-300' }
  return { label: 'Active', cls: 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300' }
}

export function CouponsPanel({ password }: { password: string }) {
  const [coupons, setCoupons] = useState<Array<Coupon> | null>(null)
  const [editing, setEditing] = useState<{ id: number | null; draft: Draft } | null>(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = async () => {
    try {
      setCoupons(await adminListCoupons({ data: { password } }))
    } catch (e) {
      setError(errorMessage(e, 'Could not load coupons'))
    }
  }
  useEffect(() => { load() }, [])

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing) return
    const d = editing.draft
    setSaving(true)
    setError('')
    try {
      await adminSaveCoupon({
        data: {
          password,
          id: editing.id,
          coupon: {
            code: d.code,
            discount: Math.round(Number(d.discount)),
            minOrder: d.minOrder.trim() ? Math.round(Number(d.minOrder)) : 0,
            active: d.active,
            expiresAt: d.expiresAt || null,
          },
        },
      })
      setEditing(null)
      await load()
    } catch (err) {
      setError(errorMessage(err, 'Could not save coupon'))
    } finally {
      setSaving(false)
    }
  }

  const toggle = async (c: Coupon) => {
    setError('')
    try {
      await adminSaveCoupon({
        data: {
          password,
          id: c.id,
          coupon: { code: c.code, discount: c.discount, minOrder: c.minOrder, active: !c.active, expiresAt: c.expiresAt ? istDate(c.expiresAt) : null },
        },
      })
      await load()
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  const remove = async (c: Coupon) => {
    if (!confirm(`Delete coupon ${c.code}? Orders that used it keep their discount.`)) return
    try {
      await adminDeleteCoupon({ data: { password, id: c.id } })
      await load()
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setEditing((s) => (s ? { ...s, draft: { ...s.draft, [k]: v } } : s))

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-mute">Flat ₹ discounts customers can enter at checkout.</p>
          <button onClick={() => setEditing({ id: null, draft: blank })} className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
            <Plus className="h-4 w-4" /> Add coupon
          </button>
        </div>
        {error && !editing && <p className="mt-4 text-sm text-red-400">{error}</p>}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-coal text-xs uppercase tracking-[0.15em] text-mute">
              <tr>
                <th className="p-4">Code</th>
                <th className="p-4">Discount</th>
                <th className="p-4">Min. order</th>
                <th className="p-4">Valid until</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {!coupons && <tr><td colSpan={6} className="p-8 text-center text-mute">Loading…</td></tr>}
              {coupons?.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-mute">No coupons yet.</td></tr>}
              {coupons?.map((c) => {
                const st = couponState(c)
                return (
                  <tr key={c.id}>
                    <td className="p-4 font-mono font-semibold text-gold">{c.code}</td>
                    <td className="p-4 font-semibold">{formatINR(c.discount)} off</td>
                    <td className="p-4 text-mute">{c.minOrder > 0 ? formatINR(c.minOrder) : '—'}</td>
                    <td className="p-4 text-mute">
                      {c.expiresAt ? new Date(c.expiresAt).toLocaleDateString('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }) : 'No expiry'}
                    </td>
                    <td className="p-4">
                      <button onClick={() => toggle(c)} title="Click to switch on/off" className={`rounded-full border px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</button>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditing({
                            id: c.id,
                            draft: { code: c.code, discount: String(c.discount), minOrder: c.minOrder ? String(c.minOrder) : '', expiresAt: c.expiresAt ? istDate(c.expiresAt) : '', active: c.active },
                          })}
                          className={btnGhost + ' !px-3 !py-1.5 text-xs'}
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button onClick={() => remove(c)} className={btnDanger}><Trash2 className="h-3.5 w-3.5" /> Delete</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <form onSubmit={save} className="h-fit space-y-4 rounded-2xl border border-gold/40 bg-coal p-6">
          <h2 className="font-display text-2xl">{editing.id ? 'Edit coupon' : 'New coupon'}</h2>
          <Field label="Coupon code" hint="Letters, numbers, - or _. Customers type this at checkout.">
            <input className="field font-mono uppercase" value={editing.draft.code} onChange={(e) => set('code', e.target.value.toUpperCase().replace(/\s/g, ''))} required minLength={3} maxLength={30} autoFocus placeholder="LEGEND250" />
          </Field>
          <Field label="Flat discount (₹)">
            <input className="field" type="number" min={1} step={1} inputMode="numeric" value={editing.draft.discount} onChange={(e) => set('discount', e.target.value)} required />
          </Field>
          <Field label="Minimum order value (₹, optional)" hint="The order total must also be more than the discount.">
            <input className="field" type="number" min={0} step={1} inputMode="numeric" value={editing.draft.minOrder} onChange={(e) => set('minOrder', e.target.value)} />
          </Field>
          <Field label="Valid until (optional)" hint="Works through the end of this day (India time).">
            <input className="field" type="date" value={editing.draft.expiresAt} onChange={(e) => set('expiresAt', e.target.value)} />
          </Field>
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" checked={editing.draft.active} onChange={(e) => set('active', e.target.checked)} className="h-4 w-4 accent-[var(--color-gold)]" />
            Active
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex gap-3">
            <button disabled={saving} className="btn-gold rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-60">{saving ? 'Saving…' : 'Save coupon'}</button>
            <button type="button" onClick={() => { setEditing(null); setError('') }} className={btnGhost}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  )
}
