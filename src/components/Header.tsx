import { Link } from '@tanstack/react-router'
import { ShoppingBag } from 'lucide-react'
import { Logo } from './Logo'
import { useCart } from '@/lib/cart'
import { useCatalog } from '@/lib/catalog'

export function Header() {
  const { count } = useCart()
  const { categories } = useCatalog()
  return (
    <header className="theme-dark sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.2em] text-mute md:flex">
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/category/$category"
              params={{ category: c.id }}
              className="transition hover:text-gold"
              activeProps={{ className: 'text-gold' }}
            >
              {c.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/cart"
          className="relative grid h-11 w-11 place-items-center rounded-full border border-line transition hover:border-gold hover:text-gold"
          aria-label={`Cart, ${count} items`}
        >
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-ink">
              {count}
            </span>
          )}
        </Link>
      </div>
      <nav className="flex justify-center gap-6 overflow-x-auto border-t border-line py-2 text-xs uppercase tracking-[0.2em] text-mute md:hidden">
        {categories.map((c) => (
          <Link key={c.id} to="/category/$category" params={{ category: c.id }} activeProps={{ className: 'text-gold' }}>
            {c.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
