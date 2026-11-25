import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'
import { randomUUID } from 'node:crypto'
import { checkAdmin } from '@/lib/admin-auth'

const MAX_BYTES = 6 * 1024 * 1024
const TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

// Admin-only: stores a product photo in Netlify Blobs and returns its public path.
export const Route = createFileRoute('/api/admin-upload')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          checkAdmin(request.headers.get('x-admin-password') ?? '')
        } catch (e) {
          return Response.json({ error: e instanceof Error ? e.message : 'Unauthorized' }, { status: 401 })
        }
        let form: FormData
        try {
          form = await request.formData()
        } catch {
          return Response.json({ error: 'Invalid upload' }, { status: 400 })
        }
        const file = form.get('file')
        if (!(file instanceof File)) return Response.json({ error: 'No file received' }, { status: 400 })
        const ext = TYPES[file.type]
        if (!ext) return Response.json({ error: 'Use a JPG, PNG, WebP or AVIF image' }, { status: 400 })
        if (file.size > MAX_BYTES) return Response.json({ error: 'Images must be under 6 MB' }, { status: 400 })

        const key = `${randomUUID()}.${ext}`
        await getStore('product-images').set(key, await file.arrayBuffer(), {
          metadata: { contentType: file.type, name: file.name.slice(0, 200) },
        })
        return Response.json({ path: `/api/images/${key}` })
      },
    },
  },
})
