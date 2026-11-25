import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { site } from '@/lib/site'
import { ReturnPolicy } from '@/components/ReturnPolicy'
import { TermsConditions } from '@/components/TermsConditions'

export const Route = createFileRoute('/policies')({
  head: () => {
    const title = 'Terms & Conditions, Return, Shipping & Privacy Policy | One8 Legend'
    const description =
      'Read One8 Legend (one8shoes.shop) terms and conditions, return & refund, exchange, shipping and privacy policies for buying original shoes, bags, wallets and belts online in India.'
    const url = 'https://one8shoes.shop/policies'
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        {
          name: 'keywords',
          content:
            'One8 Legend terms and conditions, one8shoes.shop policies, One8 Legend return policy, refund policy, exchange policy, shipping policy India, privacy policy, buy original shoes online India, online shoe store terms',
        },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:site_name', content: 'One8 Legend' },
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
            isPartOf: { '@type': 'WebSite', name: 'One8 Legend', url: 'https://one8shoes.shop' },
            publisher: { '@type': 'Organization', name: 'One8 Legend', url: 'https://one8shoes.shop', logo: 'https://one8shoes.shop/brand/icon-512.png' },
          }),
        },
      ],
    }
  },
  component: Policies,
})

const sections: { id: string; title: string; body?: string[]; content?: ReactNode }[] = [
  {
    id: 'shipping',
    title: 'Shipping Policy',
    body: [
      'We ship to all serviceable PIN codes across India. Orders are dispatched once your UPI payment has been verified by our team.',
      'Delivery usually takes 5–10 business days after dispatch depending on your location. Shipping is free on all orders.',
    ],
  },
  {
    id: 'returns',
    title: 'Return & Refund Policy',
    content: <ReturnPolicy />,
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    body: [
      'We collect your name, email, mobile number and shipping address only to process and deliver your order and to contact you about it.',
      `Your information is never sold. It is shared only with delivery partners as needed to ship your order by ${site.company}.`,
    ],
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    content: <TermsConditions />,
  },
]

function Policies() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">Our Policies</p>
      <h1 className="mt-3 font-display text-5xl">Shopping with confidence</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border border-line px-4 py-1.5 text-sm text-mute hover:border-gold hover:text-gold">{s.title}</a>
        ))}
      </div>
      <div className="mt-12 space-y-12">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-line pt-8">
            <h2 className="font-display text-3xl text-ivory">{s.title}</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-mute">
              {s.body?.map((p) => <p key={p}>{p}</p>)}
            </div>
            {s.content && <div className="mt-6">{s.content}</div>}
          </section>
        ))}
      </div>
    </div>
  )
}
