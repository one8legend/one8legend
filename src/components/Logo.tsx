import { Link } from '@tanstack/react-router'

export const LOGO_SRC = '/brand/one8-legend-logo.png'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const big = size === 'lg'
  return (
    <Link to="/" className="inline-flex items-center" aria-label="One8 Legend home">
      <img
        src={LOGO_SRC}
        alt="One8 Legend"
        width={1200}
        height={244}
        decoding="async"
        className={big ? 'h-12 w-auto sm:h-14' : 'h-8 w-auto sm:h-10'}
      />
    </Link>
  )
}
