import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'

// Serves uploaded product photos. Pages show them through the Image CDN via img().
export const Route = createFileRoute('/api/images/$key')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        if (!/^[a-f0-9-]{36}\.(jpg|png|webp|avif)$/.test(params.key)) return new Response('Not found', { status: 404 })
        const result = await getStore('product-images').getWithMetadata(params.key, { type: 'arrayBuffer' })
        if (!result) return new Response('Not found', { status: 404 })
        return new Response(result.data, {
          headers: {
            'Content-Type': String(result.metadata.contentType ?? 'application/octet-stream'),
            // Keys are random and never reused, so the file never changes.
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        })
      },
    },
  },
})
