import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, BadgeCheck, ShieldCheck, Truck } from 'lucide-react'
import { useCatalog } from '@/lib/catalog'
import { ProductCard } from '@/components/ProductCard'
import { img } from '@/lib/site'

export const Route = createFileRoute('/')({ component: Home })

const heroImages = ['/img/shoe-5.jpg', '/img/bag-5.jpg', '/img/wallet-5.jpg', '/img/belt-5.jpg']

function Home() {
  const { categories, productsIn } = useCatalog()
  const sections = categories
    .map((c) => ({ ...c, items: productsIn(c.id) }))
    .filter((c) => c.items.length > 0)
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="rise">
            <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gold">Original · Imported · Delivered across India</p>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] md:text-7xl">
              Carry the <span className="gold-text italic">Legend.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-mute">
              Shoes, bags, wallets and belts crafted for people who move with purpose. Pay securely with any UPI app.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={`#${sections[0]?.id ?? ''}`} className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold">
                Shop Now <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/status" className="rounded-full border border-line px-7 py-3.5 font-semibold transition hover:border-gold hover:text-gold">
                Check Payment Status
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {heroImages.map((src, i) => (
              <div
                key={src}
                className={`rise overflow-hidden rounded-2xl border border-line ${i % 2 ? 'translate-y-8' : ''}`}
                style={{ animationDelay: `${150 + i * 120}ms` }}
              >
                <img src={img(src, 600)} alt="" className="aspect-[4/5] h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-line bg-coal">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 text-sm text-mute sm:grid-cols-3">
          <div className="flex items-center gap-3"><BadgeCheck className="h-5 w-5 text-gold" /> 100% original products</div>
          <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-gold" /> Secure UPI payments</div>
          <div className="flex items-center gap-3"><Truck className="h-5 w-5 text-gold" /> Shipping across India</div>
        </div>
      </section>

      {/* Category sections: Shoes, Bags, Wallets, Belts */}
      {sections.map((c, i) => (
        <section key={c.id} id={c.id} className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-gold">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl">{c.label}</h2>
              <p className="mt-2 max-w-lg text-mute">{c.blurb}</p>
            </div>
            <Link
              to="/category/$category"
              params={{ category: c.id }}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-gold hover:text-gold-soft"
            >
              View all {c.label} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            <Link
              to="/category/$category"
              params={{ category: c.id }}
              className="group relative hidden overflow-hidden rounded-2xl border border-line lg:col-span-2 lg:block"
            >
              <img
                src={img(heroImages[i] ?? c.items[0].images[c.items[0].images.length - 1], 1000)}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <p className="font-display text-4xl">The {c.singular} Collection</p>
                <p className="mt-2 inline-flex items-center gap-2 text-gold">
                  Explore <ArrowRight className="h-4 w-4" />
                </p>
              </div>
            </Link>
          </div>
        </section>
      ))}
    </div>
  )
}
