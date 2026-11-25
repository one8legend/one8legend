import { createFileRoute } from '@tanstack/react-router'
import { img, site } from '@/lib/site'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: 'About Us — One8 Legend' }] }),
  component: About,
})

function About() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">About Us</p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">Built for the Legend in you.</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-5 leading-relaxed text-mute">
          <p>{site.intro}</p>
          <p>
            We bring a focused collection of performance sneakers, duffel bags, leather wallets and belts to customers across India —
            products that look sharp, feel premium and are made to be used every day.
          </p>
          <h2 id="authenticity" className="scroll-mt-28 pt-4 font-display text-3xl text-ivory">Authenticity Promise</h2>
          <p>
            Every One8 Legend product is original and imported directly through {site.company}. What you see in our photos is exactly
            what arrives at your door, packed with care.
          </p>
          <h2 id="contact" className="scroll-mt-28 pt-4 font-display text-3xl text-ivory">Contact Us</h2>
          <p>
            Questions about an order or a product? Message us on{' '}
            <a href={site.contact.customerCareWhatsapp} target="_blank" rel="noreferrer" className="text-gold underline">WhatsApp</a>{' '}
            or email us and our team will be happy to help.
          </p>
          <dl className="space-y-4 rounded-2xl border border-line bg-coal p-6 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-gold">Business Name</dt>
              <dd className="mt-1 text-ivory">{site.name}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-gold">MSME / UDYAM Registration No.</dt>
              <dd className="mt-1 text-ivory">{site.contact.udyam}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-gold">Registered Address</dt>
              <dd className="mt-1 text-ivory">{site.contact.address}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-gold">Warehouse Address</dt>
              <dd className="mt-1 text-ivory">{site.contact.warehouseAddress}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-gold">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.contact.email}`} className="text-ivory underline hover:text-gold">{site.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.25em] text-gold">Customer Care (WhatsApp)</dt>
              <dd className="mt-1">
                <a href={site.contact.customerCareWhatsapp} target="_blank" rel="noreferrer" className="text-ivory underline hover:text-gold">
                  +91 {site.contact.customerCare}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {['/img/bag-5.jpg', '/img/belt-5.jpg', '/img/wallet-5.jpg', '/img/shoe-5.jpg'].map((src) => (
            <img key={src} src={img(src, 500)} alt="" className="aspect-square rounded-2xl border border-line object-cover" />
          ))}
        </div>
      </div>
    </div>
  )
}
