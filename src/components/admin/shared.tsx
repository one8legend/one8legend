// Turns server function errors (including zod validation issue lists) into readable text.
export function errorMessage(e: unknown, fallback = 'Something went wrong') {
  let msg = e instanceof Error ? e.message : fallback
  try {
    const issues = JSON.parse(msg)
    if (Array.isArray(issues)) msg = issues.map((i: { message: string }) => i.message).join('. ')
  } catch {}
  return msg || fallback
}

export function Field({ label, hint, children, className = '' }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm text-mute">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-mute/80">{hint}</span>}
    </label>
  )
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

export const btnGhost = 'inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-gold hover:text-gold disabled:opacity-50'
export const btnDanger = 'inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-mute hover:border-red-400 hover:text-red-400 disabled:opacity-50'
