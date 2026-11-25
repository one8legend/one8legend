import { createHash, timingSafeEqual } from 'node:crypto'
import { z } from 'zod'

// Server-only helper: only call this from server function handlers or server routes.
export function checkAdmin(password: string) {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) throw new Error('Admin access is not configured yet. Set ADMIN_PASSWORD in Netlify environment variables.')
  const a = createHash('sha256').update(password).digest()
  const b = createHash('sha256').update(expected).digest()
  if (!timingSafeEqual(a, b)) throw new Error('Incorrect admin password')
}

export const adminInput = z.object({ password: z.string().min(1).max(200) })
