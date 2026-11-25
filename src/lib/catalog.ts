import { useMemo } from 'react'
import { useMatch } from '@tanstack/react-router'
import type { Category, Product } from '@/data/products'

type Catalog = { categories: Array<Category>; products: Array<Product> }
const EMPTY: Catalog = { categories: [], products: [] }

// The live catalog, loaded once by the root route (see __root.tsx) and shared by every page.
export function useCatalog() {
  const data = useMatch({ from: '__root__', shouldThrow: false, select: (m) => m.loaderData as Catalog | undefined })
  const catalog = data ?? EMPTY
  return useMemo(() => {
    const byId = new Map(catalog.products.map((p) => [p.id, p]))
    return {
      ...catalog,
      getProduct: (id: string) => byId.get(id),
      productsIn: (category: string) => catalog.products.filter((p) => p.category === category),
    }
  }, [catalog])
}
