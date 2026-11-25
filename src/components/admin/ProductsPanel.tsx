import { useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { ArrowLeft, Eye, EyeOff, ImagePlus, Pencil, Plus, Star, Trash2, X } from 'lucide-react'
import { adminDeleteProduct, adminListCatalog, adminSaveProduct } from '@/lib/catalog.functions'
import { formatINR, img } from '@/lib/site'
import { Field, btnDanger, btnGhost, errorMessage, slugify } from './shared'

type Catalog = Awaited<ReturnType<typeof adminListCatalog>>
type AdminProduct = Catalog['products'][number]

type Draft = {
  id: string
  category: string
  name: string
  tagline: string
  description: string
  price: string
  mrp: string
  sizes: string
  images: Array<string>
  active: boolean
}

const MAX_IMAGES = 5

const toDraft = (p: AdminProduct): Draft => ({
  id: p.id,
  category: p.category,
  name: p.name,
  tagline: p.tagline,
  description: p.description,
  price: String(p.price),
  mrp: p.mrp ? String(p.mrp) : '',
  sizes: (p.sizes ?? []).join(', '),
  images: p.images,
  active: p.active,
})

export function ProductsPanel({ password, onManageCategories }: { password: string; onManageCategories: () => void }) {
  const router = useRouter()
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<{ originalId: string | null; draft: Draft } | null>(null)
  const [filter, setFilter] = useState('all')
  const [busyId, setBusyId] = useState<string | null>(null)

  const load = async () => {
    try {
      setCatalog(await adminListCatalog({ data: { password } }))
    } catch (e) {
      setError(errorMessage(e, 'Could not load products'))
    }
  }
  useEffect(() => { load() }, [])

  const afterChange = async () => {
    await load()
    router.invalidate() // refresh the storefront catalog
  }

  const toggleVisible = async (p: AdminProduct) => {
    setBusyId(p.id)
    setError('')
    try {
      const d = toDraft(p)
      await adminSaveProduct({ data: { password, originalId: p.id, product: draftToInput({ ...d, active: !p.active }) } })
      await afterChange()
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setBusyId(null)
    }
  }

  const remove = async (p: AdminProduct) => {
    if (!confirm(`Delete "${p.name}"? Existing orders keep their details. This cannot be undone.`)) return
    setBusyId(p.id)
    setError('')
    try {
      await adminDeleteProduct({ data: { password, id: p.id } })
      await afterChange()
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setBusyId(null)
    }
  }

  if (!catalog) return <p className="text-mute">{error || 'Loading products…'}</p>

  if (editing) {
    return (
      <ProductForm
        password={password}
        categories={catalog.categories}
        initial={editing.draft}
        originalId={editing.originalId}
        onCancel={() => setEditing(null)}
        onSaved={async () => { setEditing(null); await afterChange() }}
      />
    )
  }

  const catLabel = (id: string) => catalog.categories.find((c) => c.id === id)?.label ?? id
  const list = catalog.products.filter((p) => filter === 'all' || p.category === filter)

  const startNew = () => {
    if (catalog.categories.length === 0) {
      setError('Create a category first.')
      return
    }
    setEditing({
      originalId: null,
      draft: {
        id: '', category: filter !== 'all' ? filter : catalog.categories[0].id, name: '', tagline: '', description: '',
        price: '', mrp: '', sizes: '', images: [], active: true,
      },
    })
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <select className="field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by category">
          <option value="all">All categories ({catalog.products.length})</option>
          {catalog.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label} ({catalog.products.filter((p) => p.category === c.id).length})
            </option>
          ))}
        </select>
        <button onClick={onManageCategories} className={btnGhost}>Manage categories</button>
        <button onClick={startNew} className="btn-gold ml-auto inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-coal text-xs uppercase tracking-[0.15em] text-mute">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Visibility</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.length === 0 && (
              <tr><td colSpan={5} className="p-10 text-center text-mute">No products yet. Click “Add product” to create one.</td></tr>
            )}
            {list.map((p) => (
              <tr key={p.id} className={p.active ? '' : 'opacity-60'}>
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                      <img src={img(p.images[0], 160)} alt="" className="h-full w-full object-contain p-1" />
                    </div>
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <p className="font-mono text-xs text-mute">/products/{p.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-mute">{catLabel(p.category)}</td>
                <td className="p-4">
                  <p className="font-semibold text-gold">{formatINR(p.price)}</p>
                  {p.mrp && <p className="text-xs text-mute line-through">{formatINR(p.mrp)}</p>}
                </td>
                <td className="p-4">
                  <button onClick={() => toggleVisible(p)} disabled={busyId === p.id} className={btnGhost + ' !px-3 !py-1.5 text-xs'}>
                    {p.active ? <><Eye className="h-3.5 w-3.5" /> Visible</> : <><EyeOff className="h-3.5 w-3.5" /> Hidden</>}
                  </button>
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditing({ originalId: p.id, draft: toDraft(p) })} className={btnGhost + ' !px-3 !py-1.5 text-xs'}>
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button onClick={() => remove(p)} disabled={busyId === p.id} className={btnDanger}>
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function draftToInput(d: Draft) {
  const num = (s: string) => (s.trim() === '' ? NaN : Math.round(Number(s)))
  const price = num(d.price)
  const mrp = num(d.mrp)
  if (!Number.isFinite(price) || price < 1) throw new Error('Enter a selling price')
  return {
    id: d.id,
    category: d.category,
    name: d.name,
    tagline: d.tagline,
    description: d.description,
    price,
    mrp: Number.isFinite(mrp) && mrp > 0 ? mrp : null,
    sizes: d.sizes.split(',').map((s) => s.trim()).filter(Boolean),
    images: d.images,
    active: d.active,
  }
}

function ProductForm({
  password, categories, initial, originalId, onCancel, onSaved,
}: {
  password: string
  categories: Catalog['categories']
  initial: Draft
  originalId: string | null
  onCancel: () => void
  onSaved: () => void
}) {
  const [d, setD] = useState<Draft>(initial)
  const [slugTouched, setSlugTouched] = useState(originalId != null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(0)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((prev) => ({ ...prev, [k]: v }))

  const upload = async (files: FileList | null) => {
    if (!files?.length) return
    setError('')
    const room = MAX_IMAGES - d.images.length
    const chosen = Array.from(files).slice(0, room)
    if (files.length > room) setError(`Only ${MAX_IMAGES} images are allowed per product.`)
    setUploading((n) => n + chosen.length)
    for (const file of chosen) {
      try {
        const fd = new FormData()
        fd.append('file', file)
        const res = await fetch('/api/admin-upload', { method: 'POST', headers: { 'x-admin-password': password }, body: fd })
        const body = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(body.error || 'Upload failed')
        setD((prev) => ({ ...prev, images: [...prev.images, body.path].slice(0, MAX_IMAGES) }))
      } catch (e) {
        setError(errorMessage(e, 'Upload failed'))
      } finally {
        setUploading((n) => n - 1)
      }
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  const makeMain = (i: number) => setD((prev) => ({ ...prev, images: [prev.images[i], ...prev.images.filter((_, j) => j !== i)] }))
  const removeImage = (i: number) => setD((prev) => ({ ...prev, images: prev.images.filter((_, j) => j !== i) }))

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (d.images.length === 0) return setError('Add at least one product image.')
    setSaving(true)
    try {
      await adminSaveProduct({ data: { password, originalId, product: draftToInput(d) } })
      onSaved()
    } catch (err) {
      setError(errorMessage(err, 'Could not save product'))
      setSaving(false)
    }
  }

  return (
    <form onSubmit={save} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="button" onClick={onCancel} className={btnGhost}><ArrowLeft className="h-4 w-4" /> Back to products</button>
        <h2 className="font-display text-3xl">{originalId ? 'Edit product' : 'Add product'}</h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product name" className="sm:col-span-2">
            <input
              className="field"
              value={d.name}
              onChange={(e) => setD((prev) => ({ ...prev, name: e.target.value, id: slugTouched ? prev.id : slugify(e.target.value) }))}
              required
              maxLength={150}
              autoFocus
            />
          </Field>
          <Field label="Category">
            <select className="field" value={d.category} onChange={(e) => set('category', e.target.value)} required>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </Field>
          <Field label="URL slug" hint={`Page address: /products/${d.id || '…'}`}>
            <input
              className="field font-mono"
              value={d.id}
              onChange={(e) => { setSlugTouched(true); set('id', slugify(e.target.value)) }}
              required
              maxLength={80}
            />
          </Field>
          <Field label="Selling price (₹)" hint="What the customer pays">
            <input className="field" type="number" min={1} step={1} inputMode="numeric" value={d.price} onChange={(e) => set('price', e.target.value)} required />
          </Field>
          <Field label="MRP (₹, optional)" hint="Shown crossed out, with a % OFF badge">
            <input className="field" type="number" min={1} step={1} inputMode="numeric" value={d.mrp} onChange={(e) => set('mrp', e.target.value)} />
          </Field>
          <Field label="Tagline" className="sm:col-span-2" hint="Short line under the name, e.g. “Black / Gold — gym & travel duffel”">
            <input className="field" value={d.tagline} onChange={(e) => set('tagline', e.target.value)} maxLength={200} />
          </Field>
          <Field label="Description" className="sm:col-span-2">
            <textarea className="field min-h-32" value={d.description} onChange={(e) => set('description', e.target.value)} maxLength={5000} />
          </Field>
          <Field label="Sizes (optional)" className="sm:col-span-2" hint="Comma separated, e.g. UK 6, UK 7, UK 8. Leave empty if the product has no sizes.">
            <input className="field" value={d.sizes} onChange={(e) => set('sizes', e.target.value)} />
          </Field>
          <label className="flex items-center gap-3 text-sm sm:col-span-2">
            <input type="checkbox" checked={d.active} onChange={(e) => set('active', e.target.checked)} className="h-4 w-4 accent-[var(--color-gold)]" />
            Visible in the store
          </label>
        </div>

        <div>
          <p className="mb-1.5 text-sm text-mute">Images ({d.images.length}/{MAX_IMAGES})</p>
          <p className="mb-3 text-xs text-mute/80">The first image is the main photo. Use photos with white backgrounds, ideally square.</p>
          <div className="grid grid-cols-3 gap-3">
            {d.images.map((src, i) => (
              <div key={src} className={`group relative aspect-square overflow-hidden rounded-xl border bg-white ${i === 0 ? 'border-gold ring-2 ring-gold/40' : 'border-line'}`}>
                <img src={img(src, 240)} alt="" className="h-full w-full object-contain p-1" />
                {i === 0 && <span className="absolute left-1 top-1 rounded bg-ink px-1.5 py-0.5 text-[10px] font-semibold text-gold">MAIN</span>}
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/80 p-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                  {i > 0 ? (
                    <button type="button" onClick={() => makeMain(i)} className="rounded p-1 text-gold hover:bg-white/10" title="Make main image" aria-label="Make main image">
                      <Star className="h-4 w-4" />
                    </button>
                  ) : <span />}
                  <button type="button" onClick={() => removeImage(i)} className="rounded p-1 text-red-300 hover:bg-white/10" title="Remove image" aria-label="Remove image">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            {Array.from({ length: uploading }, (_, i) => (
              <div key={`up-${i}`} className="aspect-square animate-pulse rounded-xl border border-line bg-coal" />
            ))}
            {d.images.length + uploading < MAX_IMAGES && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line text-xs text-mute hover:border-gold hover:text-gold"
              >
                <ImagePlus className="h-6 w-6" /> Upload
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple hidden onChange={(e) => upload(e.target.files)} />
        </div>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="flex gap-3">
        <button disabled={saving || uploading > 0} className="btn-gold rounded-full px-8 py-3 font-semibold disabled:opacity-60">
          {saving ? 'Saving…' : originalId ? 'Save changes' : 'Add product'}
        </button>
        <button type="button" onClick={onCancel} className={btnGhost}>Cancel</button>
      </div>
    </form>
  )
}
