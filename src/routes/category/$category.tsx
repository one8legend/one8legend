import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { getCategoryPage } from '@/lib/catalog.functions'
import { useCatalog } from '@/lib/catalog'
import { ProductCard } from '@/components/ProductCard'

export const Route = createFileRoute('/category/$category')({
  loader: async ({ params }) => {
    const page = await getCategoryPage({ data: { id: params.category } })
    if (!page) throw notFound()
    return page
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.category.label ?? 'Shop'} — One8 Legend` }],
  }),
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl">Category not found</h1>
      <Link to="/" className="mt-6 inline-block text-gold">Back to home</Link>
    </div>
  ),
})

function CategoryPage() {
  const { category, products } = Route.useLoaderData()
  const { categories } = useCatalog()
  return (
    <div className="mx-auto max-w-7xl px-5 py-14">
      <nav className="mb-6 text-sm text-mute">
        <Link to="/" className="hover:text-gold">Home</Link> <span className="mx-2">/</span>
        <span className="text-ivory">{category.label}</span>
      </nav>
      <h1 className="font-display text-5xl md:text-6xl">All {category.label}</h1>
      <p className="mt-3 max-w-xl text-mute">{category.blurb}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.id}
            to="/category/$category"
            params={{ category: c.id }}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              c.id === category.id ? 'border-gold bg-gold text-ink' : 'border-line text-mute hover:border-gold hover:text-gold'
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      <p className="mt-10 text-sm text-mute">{products.length} {products.length === 1 ? 'product' : 'products'}</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
