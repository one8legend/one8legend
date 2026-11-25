import { createFileRoute, Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { site } from '@/lib/site'
import { A, Bullets, Card, SubHead } from '@/components/PolicyUI'

const BRAND = 'One8 Legend'
const DOMAIN = 'one8shoes.shop'
const wa = site.contact.customerCareWhatsapp
const waNumber = site.contact.customerCare
const mail = site.contact.customerCareEmail

const WaLink = ({ children = `+91 ${waNumber}` }: { children?: ReactNode }) => <A href={wa}>{children}</A>
const MailLink = () => <A href={`mailto:${mail}`}>{mail}</A>

export const Route = createFileRoute('/warranty-claims')({
  head: () => {
    const title = 'Warranty & Claims Policy | One8 Legend (one8shoes.shop)'
    const description =
      'One8 Legend offers a 90-day warranty against manufacturing defects on original shoes, bags, wallets and belts bought on one8shoes.shop. Learn what is covered and how to raise a warranty claim on WhatsApp or email.'
    const url = 'https://one8shoes.shop/warranty-claims'
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        {
          name: 'keywords',
          content:
            'One8 Legend warranty, one8shoes.shop warranty claim, shoe warranty India, 90 day warranty shoes, manufacturing defect claim, bag wallet belt warranty, warranty claim process, One8 Legend customer care',
        },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:site_name', content: BRAND },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            description,
            url,
            inLanguage: 'en-IN',
            isPartOf: { '@type': 'WebSite', name: BRAND, url: 'https://one8shoes.shop' },
            publisher: {
              '@type': 'Organization',
              name: BRAND,
              url: 'https://one8shoes.shop',
              logo: 'https://one8shoes.shop/brand/icon-512.png',
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'customer support',
                email: mail,
                telephone: `+91-${waNumber}`,
                areaServed: 'IN',
                availableLanguage: ['en', 'hi'],
              },
            },
          }),
        },
      ],
    }
  },
  component: WarrantyClaims,
})

const sectionsNav = [
  ['#coverage', 'Coverage'],
  ['#eligible', 'Eligible purchases'],
  ['#requirements', 'Claim requirements'],
  ['#exclusions', 'Exclusions'],
  ['#how-to-claim', 'How to claim'],
  ['#resolution', 'Resolution'],
  ['#customized', 'Customized orders'],
  ['#notes', 'Additional notes'],
]

function WarrantyClaims() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">Customer Care</p>
      <h1 className="mt-3 font-display text-5xl">Warranty &amp; Claims</h1>

      <div className="mt-10 space-y-6">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/15 via-coal to-coal p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-2xl" aria-hidden />
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold">
            {BRAND} · {DOMAIN}
          </p>
          <p className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl">Quality you can count on.</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-mute">
            Every {BRAND} product is checked before it leaves our warehouse. If something goes wrong because of how it
            was made, we will put it right. This policy explains what our warranty covers and how to raise a claim for
            products bought on <span className="text-ivory">{DOMAIN}</span>.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              ['90 days', 'Warranty period'],
              ['1', 'Claim per product'],
              ['48 hrs', 'Customized order issues'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl border border-line bg-ink/60 px-2 py-4">
                <dt className="font-display text-2xl text-gold sm:text-3xl">{v}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.15em] text-mute">{l}</dd>
              </div>
            ))}
          </dl>
          <nav className="mt-6 flex flex-wrap gap-2 text-sm">
            {sectionsNav.map(([href, label]) => (
              <a key={href} href={href} className="rounded-full border border-line px-3 py-1 text-mute hover:border-gold hover:text-gold">
                {label}
              </a>
            ))}
          </nav>
        </div>

        <Card id="coverage" eyebrow="01 · Coverage" title="Warranty coverage">
          <p>
            {BRAND} products carry a <strong className="text-ivory">90-day warranty from the date of delivery</strong>.
            The warranty covers:
          </p>
          <Bullets
            items={[
              'Manufacturing defects in material or workmanship.',
              'Products supplied without adequate instructions for use or necessary warnings.',
            ]}
          />
          <p>The warranty does not cover:</p>
          <Bullets
            items={[
              'Normal wear and tear from regular use, including wear of the outsole.',
              'Damage caused by misuse, accidents or improper care.',
              'Natural ageing of materials or colour fading over time.',
              'Size or fit issues (please use our exchange policy for these).',
              'Damage from improper washing or exposure to harsh conditions such as heat, chemicals or prolonged water contact.',
            ]}
          />
          <p>Claims raised after the 90-day warranty period are not eligible.</p>
        </Card>

        <Card id="eligible" eyebrow="02 · Eligibility" title="Eligible purchases">
          <p>
            The warranty applies only to genuine {BRAND} products purchased directly from our official online store,{' '}
            <span className="text-ivory">{DOMAIN}</span>, and paid for in full.
          </p>
          <p>
            {BRAND} products bought from unauthorized sellers, resellers or second-hand sources are not covered, as we
            cannot verify their authenticity or condition.
          </p>
        </Card>

        <Card id="requirements" eyebrow="03 · Requirements" title="What we need for a claim">
          <Bullets
            items={[
              'Clear photos of the full product along with a close-up of the defect.',
              'A short description of the issue and when you first noticed it.',
              <>
                Your Order ID (for example <span className="font-mono text-ivory">O8-XXXXXXXX</span>) and the mobile
                number used when placing the order. This serves as your proof of purchase.
              </>,
              'For gifted products, the Order ID from the original purchaser is required.',
            ]}
          />
          <p>
            All claims go through an internal quality check by our team. For size or fit issues, please follow the{' '}
            <Link to="/policies" hash="returns" className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
              Return &amp; Refund Policy
            </Link>{' '}
            instead.
          </p>
        </Card>

        <Card id="exclusions" eyebrow="04 · Exclusions" title="General warranty exclusions">
          <p>A warranty claim will not be accepted for:</p>
          <Bullets
            items={[
              `Counterfeit products or products not purchased from ${DOMAIN}.`,
              'Normal wear and tear, or products that have been altered or repaired by a third party.',
              'Products used for a purpose they were not designed for, or bought in the wrong size or model.',
              'Damage from accidents, negligence or improper storage.',
              'Natural degradation of materials, or damage from exposure to extreme heat, sunlight, moisture or chemicals.',
              'Claims raised after the 90-day warranty period.',
              'Accessory parts such as laces, eyelets, insoles, buckles, zip pullers and dust bags, unless defective on arrival.',
            ]}
          />
          <SubHead>What is a manufacturing defect?</SubHead>
          <p>
            A manufacturing defect is a flaw in material or workmanship present at the time of production that affects
            the core function of the product, for example sole separation, broken stitching, a faulty zip or a broken
            buckle under normal use. Our quality team makes the final assessment of every claim.
          </p>
          <p>
            Only <strong className="text-ivory">one (1) warranty claim</strong> can be raised per product during the
            warranty period.
          </p>
        </Card>

        <Card id="how-to-claim" eyebrow="05 · Process" title="How to raise a warranty claim">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-gold/50 bg-gold/10 p-5 transition hover:bg-gold/20"
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Option 1 · Fastest</p>
              <p className="mt-2 font-display text-2xl text-ivory">WhatsApp us</p>
              <p className="mt-1 text-sm text-mute">
                Say “Hi” on <span className="text-ivory">+91 {waNumber}</span> and share your Order ID, photos and a
                short description of the issue.
              </p>
            </a>
            <a href={`mailto:${mail}?subject=Warranty%20claim`} className="rounded-xl border border-line p-5 transition hover:border-gold">
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Option 2</p>
              <p className="mt-2 font-display text-2xl text-ivory">Email us</p>
              <p className="mt-1 break-all text-sm text-mute">
                Write to <span className="text-ivory">{mail}</span> with the subject “Warranty claim”.
              </p>
            </a>
          </div>
          <ol className="space-y-2.5">
            {[
              'Contact us on WhatsApp or email with your Order ID, registered mobile number, photos and issue description.',
              'Our team reviews your claim and may ask for more photos or details.',
              'If the claim is accepted for inspection, we arrange a pick-up of the product from your address.',
              'The product is inspected at our warehouse and we share the outcome with you.',
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold text-xs text-gold">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Card>

        <Card id="resolution" eyebrow="06 · Resolution" title="Warranty resolution">
          <p>If your claim is approved after inspection:</p>
          <Bullets
            items={[
              'We replace the product with the same item in the same size, subject to availability.',
              'If the same item is not available, we offer an equivalent product of the same value or a refund of the amount paid for that product to your original payment method (UPI account).',
              'Refunds are initiated within 48 hours of approval and may take 5–15 working days to reflect, depending on your bank.',
            ]}
          />
          <p>If a claim is rejected, we share the reason and return the product to you.</p>
        </Card>

        <Card id="customized" eyebrow="07 · Customized orders" title="Customized orders">
          <p>
            Customized products cannot be returned or exchanged, except for defects verified at the time of delivery,
            such as incorrect customization, print defects or damage in transit.
          </p>
          <Bullets
            items={[
              'Fading or peeling of customization after use or washing is not covered.',
              'Errors in the details you chose while placing the order are not covered.',
              <>
                Report any issue within <strong className="text-ivory">48 hours of delivery</strong> on WhatsApp{' '}
                <WaLink /> or by email at <MailLink />.
              </>,
            ]}
          />
        </Card>

        <Card id="notes" eyebrow="08 · Notes" title="Additional notes">
          <Bullets
            items={[
              'This warranty covers genuine manufacturing defects only and is in addition to your rights under applicable Indian consumer protection law.',
              `${BRAND} may update this policy from time to time. The version published on ${DOMAIN} at the time of your claim applies.`,
              `${BRAND}'s quality assessment of a claim is final, to the extent permitted by law.`,
              'Any disputes are subject to the exclusive jurisdiction of the courts at Gautam Buddh Nagar, Uttar Pradesh.',
            ]}
          />
          <p className="text-sm">
            {BRAND} products are imported and sold in India by {site.company}.
          </p>
        </Card>

        {/* Help strip */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-ash p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl text-ivory">Need help with a claim?</p>
            <p className="mt-1 text-sm text-mute">
              WhatsApp +91 {waNumber} · {mail}
            </p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink hover:bg-gold-soft"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
