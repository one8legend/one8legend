import { useEffect, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { adminDeleteCategory, adminListCatalog, adminSaveCategory } from '@/lib/catalog.functions'
import type { Category } from '@/data/products'
import { Field, btnDanger, btnGhost, errorMessage, slugify } from './shared'

const blank: Category = { id: '', label: '', singular: '', blurb: '' }

export function CategoriesPanel({ password }: { password: string }) {
  const router = useRouter()
  const [cats, setCats] = useState<Array<Category & { count: number }> | null>(null)
  const [editing, setEditing] = useState<{ originalId: string | null; draft: Category } | null>(null)
  const [slugTouched, setSlugTouched] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = async () => {
    try {
      const data = await adminListCatalog({ data: { password } })
      setCats(data.categories.map((c) => ({ ...c, count: data.products.filter((p) => p.category === c.id).length })))
    } catch (e) {
      setError(errorMessage(e, 'Could not load categories'))
    }
  }
  useEffect(() => { load() }, [])

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing) return
    setSaving(true)
    setError('')
    try {
      await adminSaveCategory({ data: { password, originalId: editing.originalId, category: editing.draft } })
      setEditing(null)
      await load()
      router.invalidate()
    } catch (err) {
      setError(errorMessage(err, 'Could not save category'))
    } finally {
      setSaving(false)
    }
  }

  const remove = async (c: Category) => {
    if (!confirm(`Delete the "${c.label}" category?`)) return
    setError('')
    try {
      await adminDeleteCategory({ data: { password, id: c.id } })
      await load()
      router.invalidate()
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  const set = (k: keyof Category, v: string) => setEditing((s) => (s ? { ...s, draft: { ...s.draft, [k]: v } } : s))

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-mute">Categories appear in the header menu and as sections on the home page.</p>
          <button
            onClick={() => { setSlugTouched(false); setEditing({ originalId: null, draft: blank }) }}
            className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <Plus className="h-4 w-4" /> Add category
          </button>
        </div>
        {error && !editing && <p className="mt-4 text-sm text-red-400">{error}</p>}
        <ul className="mt-6 divide-y divide-line rounded-2xl border border-line">
          {!cats && <li className="p-6 text-mute">Loading…</li>}
          {cats?.length === 0 && <li className="p-6 text-mute">No categories yet.</li>}
          {cats?.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="flex-1">
                <p className="font-semibold">{c.label} <span className="font-normal text-mute">· {c.count} {c.count === 1 ? 'product' : 'products'}</span></p>
                <p className="font-mono text-xs text-mute">/category/{c.id}</p>
                {c.blurb && <p className="mt-1 text-sm text-mute">{c.blurb}</p>}
              </div>
              <button onClick={() => { setSlugTouched(true); setEditing({ originalId: c.id, draft: { id: c.id, label: c.label, singular: c.singular, blurb: c.blurb } }) }} className={btnGhost + ' !px-3 !py-1.5 text-xs'}>
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button onClick={() => remove(c)} disabled={c.count > 0} title={c.count > 0 ? 'Move or delete its products first' : undefined} className={btnDanger}>
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </li>
          ))}
        </ul>
      </div>

      {editing && (
        <form onSubmit={save} className="h-fit space-y-4 rounded-2xl border border-gold/40 bg-coal p-6">
          <h2 className="font-display text-2xl">{editing.originalId ? 'Edit category' : 'New category'}</h2>
          <Field label="Name (plural)" hint="e.g. Caps">
            <input
              className="field"
              value={editing.draft.label}
              onChange={(e) => {
                const label = e.target.value
                setEditing((s) => s && { ...s, draft: { ...s.draft, label, id: slugTouched ? s.draft.id : slugify(label) } })
              }}
              required
              maxLength={60}
              autoFocus
            />
          </Field>
          <Field label="Singular name" hint="e.g. Cap — used in “The Cap Collection”">
            <input className="field" value={editing.draft.singular} onChange={(e) => set('singular', e.target.value)} required maxLength={60} />
          </Field>
          <Field label="URL slug" hint={`Page address: /category/${editing.draft.id || '…'}`}>
            <input className="field font-mono" value={editing.draft.id} onChange={(e) => { setSlugTouched(true); set('id', slugify(e.target.value)) }} required maxLength={80} />
          </Field>
          <Field label="Short description">
            <textarea className="field min-h-20" value={editing.draft.blurb} onChange={(e) => set('blurb', e.target.value)} maxLength={300} />
          </Field>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex gap-3">
            <button disabled={saving} className="btn-gold rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-60">{saving ? 'Saving…' : 'Save'}</button>
            <button type="button" onClick={() => { setEditing(null); setError('') }} className={btnGhost}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  )
}
