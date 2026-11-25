import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { site } from '@/lib/site'
import { A, Bullets, Card } from '@/components/PolicyUI'

const SHIPROCKET_URL = 'https://www.shiprocket.in/shipment-tracking/'
const wa = site.contact.customerCareWhatsapp
const waNumber = site.contact.customerCare
const mail = site.contact.customerCareEmail

export const Route = createFileRoute('/track-order')({
  head: () => {
    const title = 'Track Your Order | One8 Legend (one8shoes.shop)'
    const description =
      'Track your One8 Legend order. Enter the AWB tracking number we sent you and follow your shipment live on Shiprocket.'
    const url = 'https://one8shoes.shop/track-order'
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { name: 'twitter:card', content: 'summary' },
      ],
      links: [{ rel: 'canonical', href: url }],
    }
  },
  component: TrackOrder,
})

function TrackOrder() {
  const [awb, setAwb] = useState('')
  const [copied, setCopied] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const value = awb.trim()
    // Open first so the browser treats it as a user-initiated popup.
    window.open(SHIPROCKET_URL, '_blank', 'noopener,noreferrer')
    if (value) {
      try {
        await navigator.clipboard.writeText(value)
        setCopied(true)
      } catch {
        setCopied(false)
      }
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">Customer Care</p>
      <h1 className="mt-3 font-display text-5xl">Track Your Order</h1>

      <div className="mt-10 space-y-6">
        <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/15 via-coal to-coal p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-2xl" aria-hidden />
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">Shipped with Shiprocket</p>
          <p className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl">Where is my order?</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-mute">
            Once your order is dispatched, we send you an AWB (tracking) number by WhatsApp, SMS or email. Enter it
            below to follow your shipment live on Shiprocket.
          </p>

          <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="awb" className="sr-only">AWB tracking number</label>
            <input
              id="awb"
              value={awb}
              onChange={(e) => {
                setAwb(e.target.value)
                setCopied(false)
              }}
              placeholder="Enter AWB / tracking number"
              autoComplete="off"
              className="flex-1 rounded-full border border-line bg-ink/70 px-5 py-3 font-mono text-ivory placeholder:font-sans placeholder:text-mute focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:bg-gold-soft"
            >
              Track on Shiprocket ↗
            </button>
          </form>
          <p className="mt-3 text-sm text-mute" aria-live="polite">
            {copied ? (
              <>
                <span className="text-gold">Copied “{awb.trim()}”.</span> Paste it into the AWB box on the Shiprocket page
                that just opened.
              </>
            ) : (
              <>Shiprocket opens in a new tab. Choose the AWB tab, paste your number and press Track.</>
            )}
          </p>
        </div>

        <Card eyebrow="How it works" title="Tracking in three steps">
          <ol className="space-y-2.5">
            {[
              'Find the AWB number in the dispatch message we sent you on WhatsApp, SMS or email.',
              'Enter it above and press “Track on Shiprocket”. The number is copied for you.',
              'On the Shiprocket page, paste the number into the AWB field and press Track to see live updates.',
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold text-xs text-gold">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Card>

        <Card eyebrow="Before dispatch" title="Don't have an AWB number yet?">
          <Bullets
            items={[
              <>
                Your order may not have shipped yet. Check your payment and order status on the{' '}
                <Link to="/status" className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                  order status page
                </Link>{' '}
                using your Order ID (<span className="font-mono text-ivory">O8-XXXXXXXX</span>).
              </>,
              'The AWB number is shared after your payment is confirmed and the order is handed to the courier.',
              <>
                See our{' '}
                <Link to="/policies" hash="shipping" className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                  Shipping Policy
                </Link>{' '}
                for delivery timelines.
              </>,
              <>
                Still need help? WhatsApp <A href={wa}>+91 {waNumber}</A> or email <A href={`mailto:${mail}`}>{mail}</A> with
                your Order ID.
              </>,
            ]}
          />
        </Card>
      </div>
    </div>
  )
}
