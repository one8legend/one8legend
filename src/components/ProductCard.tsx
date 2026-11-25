import { Link } from '@tanstack/react-router'
import type { Product } from '@/data/products'
import { formatINR, img } from '@/lib/site'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id }}
      className="group block overflow-hidden rounded-2xl border border-line bg-coal transition hover:border-gold/60"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        <img
          src={img(product.images[0], 700)}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-contain p-6 transition duration-500 group-hover:scale-105 ${product.images[1] ? 'group-hover:opacity-0' : ''}`}
        />
        {product.images[1] && <img
          src={img(product.images[1], 700)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-6 opacity-0 transition duration-500 group-hover:opacity-100"
        />}
        {product.mrp && (
          <span className="absolute left-4 top-4 theme-dark rounded-full bg-ink px-3 py-1 text-xs font-semibold text-gold">
            {Math.round((1 - product.price / product.mrp) * 100)}% OFF
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-2xl leading-tight">{product.name}</h3>
        <p className="mt-1 text-sm text-mute">{product.tagline}</p>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-xl font-semibold text-gold">{formatINR(product.price)}</span>
          {product.mrp && <span className="text-sm text-mute line-through">{formatINR(product.mrp)}</span>}
        </div>
      </div>
    </Link>
  )
}
