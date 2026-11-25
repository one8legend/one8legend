import { createContext, useContext, useEffect, useState } from 'react'
import { useCatalog } from '@/lib/catalog'

export type CartLine = { productId: string; size: string | null; quantity: number }

type CartCtx = {
  lines: Array<CartLine>
  ready: boolean
  count: number
  total: number
  add: (line: CartLine) => void
  setQuantity: (index: number, quantity: number) => void
  remove: (index: number) => void
  clear: () => void
}

const Ctx = createContext<CartCtx | null>(null)
const KEY = 'one8-cart'
export const MAX_QTY = 5

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Array<CartLine>>([])
  const [loaded, setLoaded] = useState(false)
  const { getProduct } = useCatalog()

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setLines(JSON.parse(raw))
    } catch {}
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(lines))
  }, [lines, loaded])

  const add = (line: CartLine) =>
    setLines((prev) => {
      const i = prev.findIndex((l) => l.productId === line.productId && l.size === line.size)
      if (i === -1) return [...prev, line]
      const next = [...prev]
      next[i] = { ...next[i], quantity: Math.min(MAX_QTY, next[i].quantity + line.quantity) }
      return next
    })

  const setQuantity = (index: number, quantity: number) =>
    setLines((prev) =>
      prev.map((l, i) => (i === index ? { ...l, quantity: Math.max(1, Math.min(MAX_QTY, quantity)) } : l)),
    )

  const remove = (index: number) => setLines((prev) => prev.filter((_, i) => i !== index))
  const clear = () => setLines([])

  const count = lines.reduce((n, l) => n + l.quantity, 0)
  const total = lines.reduce((n, l) => n + (getProduct(l.productId)?.price ?? 0) * l.quantity, 0)

  return (
    <Ctx.Provider value={{ lines, ready: loaded, count, total, add, setQuantity, remove, clear }}>
      {children}
    </Ctx.Provider>
  )
}

export function useCart() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
