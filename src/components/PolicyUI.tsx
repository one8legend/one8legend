import type { ReactNode } from 'react'

// Shared building blocks for the long-form policy sections on /policies.

export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
    >
      {children}
    </a>
  )
}

export function Card({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-28 rounded-2xl border border-line bg-coal p-6 sm:p-8">
      <p className="text-[11px] uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
      <h3 className="mt-2 font-display text-2xl text-ivory sm:text-3xl">{title}</h3>
      <div className="mt-4 space-y-4 leading-relaxed text-mute">{children}</div>
    </div>
  )
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function SubHead({ children }: { children: ReactNode }) {
  return <h4 className="pt-2 text-sm font-semibold uppercase tracking-[0.2em] text-ivory">{children}</h4>
}
