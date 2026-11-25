import type { ReactNode } from 'react'
import { site } from '@/lib/site'
import { A, Bullets, Card, SubHead } from '@/components/PolicyUI'

const BRAND = 'One8 Legend'
const DOMAIN = 'one8shoes.shop'
const wa = site.contact.customerCareWhatsapp
const waNumber = site.contact.customerCare
const mail = site.contact.customerCareEmail

const WaLink = ({ children = 'here' }: { children?: ReactNode }) => <A href={wa}>{children}</A>
const MailLink = () => <A href={`mailto:${mail}`}>{mail}</A>

const returnSteps = [
  <>Initiate a return with your Order ID (for example <span className="font-mono text-ivory">O8-XXXXXXXX</span>) by messaging us <WaLink />.</>,
  'Share the order number & mobile number associated with the order.',
  'Select the product & quantity you wish to return.',
  'Select the pick-up address.',
  'Select the pick-up date (3–5 days window).',
  'A confirmation SMS is sent to your registered mobile number.',
]

export function ReturnPolicy() {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/15 via-coal to-coal p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-2xl" aria-hidden />
        <p className="text-[11px] uppercase tracking-[0.35em] text-gold">
          {BRAND} · {DOMAIN}
        </p>
        <p className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl">
          Committed to your happiness.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-mute">
          Applies to products purchased from the {BRAND} store, <span className="text-ivory">{DOMAIN}</span>. We want you to
          be as pleased with your purchase as we are in serving you. If you're not happy for any reason, we will gladly
          accept your return within <span className="font-semibold text-ivory">10 days</span> of your order delivery date.
        </p>
        <p className="mt-3 text-sm text-mute">For orders made outside of this period, no return fee shall be applicable.</p>
        <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
          {[
            ['10 days', 'Return window'],
            ['48 hrs', 'Refund initiated'],
            ['1', 'Exchange per order'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl border border-line bg-ink/60 px-2 py-4">
              <dt className="font-display text-2xl text-gold sm:text-3xl">{v}</dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.15em] text-mute">{l}</dd>
            </div>
          ))}
        </dl>
        <nav className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            ['#how-to-return', 'How to return'],
            ['#customized-orders', 'Customized orders'],
            ['#exchange', 'Exchange'],
            ['#cancellation', 'Cancellation'],
            ['#refunds', 'Refunds'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-line px-3 py-1 text-mute hover:border-gold hover:text-gold">
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* How to return */}
      <Card id="how-to-return" eyebrow="Returns" title="How to return an item">
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-gold/50 bg-gold/10 p-5 transition hover:bg-gold/20"
          >
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Option 1 · Fastest</p>
            <p className="mt-2 font-display text-2xl text-ivory">Say “Hi” on WhatsApp</p>
            <p className="mt-1 text-sm text-mute">
              Message us at <span className="text-ivory">+91 {waNumber}</span>{' '}
              <span className="text-gold transition group-hover:translate-x-1 inline-block">→</span>
            </p>
          </a>
          <div className="rounded-xl border border-line p-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Option 2</p>
            <p className="mt-2 font-display text-2xl text-ivory">Follow the steps below</p>
            <p className="mt-1 text-sm text-mute">Free pick-up from your address.</p>
          </div>
        </div>
        <ol className="mt-2 space-y-3">
          {returnSteps.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/60 font-display text-lg text-gold">
                {i + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </Card>

      {/* Rights reserved */}
      <div className="rounded-2xl border-l-4 border-gold bg-ash p-6 text-sm leading-relaxed text-mute">
        <p className="font-semibold uppercase tracking-[0.2em] text-ivory">Important</p>
        <p className="mt-2">
          <strong className="text-ivory">{BRAND.toUpperCase()}</strong> reserves the right to reject a return or exchange
          request where it reasonably determines that the request is not genuine or involves misuse of the return policy,
          including instances of fraud, product substitution, return of counterfeit products, or return of products that
          are different from those originally purchased from {BRAND} ({DOMAIN}). All returns and exchanges shall be
          subject to verification of the returned product and compliance with {BRAND}'s applicable Return and Exchange
          Policy, to the extent permitted under applicable law.
        </p>
      </div>

      {/* Please note */}
      <Card eyebrow="Please note" title="Return conditions">
        <Bullets
          items={[
            'Any damage caused due to neglect or improper usage will not be covered under our Returns Policy.',
            'Products can only be returned if they are in an unused condition.',
            'All items to be returned must be unused and in their original condition with all original tags and packaging intact (for example, shoes must be packed in the original shoe box and returned), and should not be broken or tampered with.',
            <>
              <strong className="text-ivory">Footwear tag loop:</strong> please do not remove the tag loop attached to
              the product upon receipt. It is an essential part of our return and exchange process, and removing it may
              result in the inability to process returns or exchanges.
            </>,
            'In case of purchase of multiple quantities of the same SKU (size variant), all quantities need to be returned.',
            <>
              In case of concerns about the delivered product, please raise a request with us <WaLink /> or send a mail
              to <MailLink /> within <strong className="text-ivory">48 hours of delivery</strong>.
            </>,
            <>
              If you choose to self-ship your return instead of using {BRAND} return logistics, kindly raise a callback
              request or claim with us <WaLink />.
            </>,
          ]}
        />
        <p className="rounded-lg bg-ash px-4 py-3 text-sm">
          Please do expect a call or response from us at your registered contact number and mail ID.
        </p>
      </Card>

      {/* Customized */}
      <Card id="customized-orders" eyebrow="Customized orders" title="Cancellation & return policy">
        <Bullets
          items={[
            'Once a customized order is successful, products are non-cancellable and non-returnable.',
            'In case you notice a difference or misspelling in content from your original request, please report it to our customer support within 48 hours of delivery.',
            <>
              Kindly raise a callback request or claim with us <WaLink /> or send a mail to <MailLink />.
            </>,
          ]}
        />
      </Card>

      {/* Exchange */}
      <Card id="exchange" eyebrow="Exchange" title="The perfect fit, guaranteed">
        <p>
          We strive to ensure your complete satisfaction with our products. However, if you find the fit of your
          purchased item unsatisfactory, we offer an exchange option.
        </p>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-gold/15 px-3 py-1 text-gold">Applicable on footwear & apparel</span>
          <span className="rounded-full bg-gold/15 px-3 py-1 text-gold">Sizes subject to availability</span>
        </div>
        <div className="grid gap-6 pt-2 sm:grid-cols-2">
          <div className="space-y-3">
            <SubHead>Eligibility</SubHead>
            <Bullets
              items={[
                'Products must be in unused, unworn and resalable condition to be eligible for exchange.',
                'The product must be returned in its original packaging with all tags intact.',
                'Personalized products are not eligible for exchange.',
                'Due to changes in GST rates, exchanges are not allowed on orders placed before 22nd September 2025. Customers can still initiate returns for eligible products as per the applicable return window.',
              ]}
            />
          </div>
          <div className="space-y-3">
            <SubHead>Limitations</SubHead>
            <Bullets
              items={[
                'Each customer is entitled to one exchange per order.',
                'Once we receive the returned item and verify its condition, we will process the exchange order (our standard delivery timeline applies).',
                'The returned item is picked up from the order delivery address only.',
              ]}
            />
          </div>
        </div>
        <SubHead>Return option for exchanged orders</SubHead>
        <p>
          Following the exchange, customers still have the option to return the product if they are not satisfied. Our
          standard return policy applies to such returns. Refunds are processed back to the original payment method only.
        </p>
        <p className="text-sm italic">
          {BRAND} reserves the right to amend or modify this exchange policy at any time without prior notice.
        </p>
      </Card>

      {/* Cancellation */}
      <Card id="cancellation" eyebrow="Cancellation" title="Order cancellations">
        <SubHead>Cancellation by {BRAND}</SubHead>
        <p>
          Please note that there may be certain orders that we are unable to accept and must cancel. We reserve the right,
          at our sole discretion, to refuse or cancel any order for any reason. Some situations that may result in your
          order being cancelled include limitations of quantities available for purchase, inaccuracies or errors in
          product or pricing information, or problems identified by our fraud avoidance team. We may also require
          additional verification or information before accepting any order.
        </p>
        <p>
          We will contact you if all or any portion of your order is cancelled or if additional information is required
          to accept your order. If your order is cancelled after your payment has been charged, the amount will be
          reversed to your original payment method. The customer agrees not to dispute the decision made by {BRAND} and
          accepts {BRAND}'s decision regarding the cancellation.
        </p>
        <SubHead>Cancellations by the customer</SubHead>
        <p>
          In case of requests for order cancellations, {BRAND} reserves the right to accept or reject requests for order
          cancellations for any reason. As part of usual business practice, if we receive a cancellation notice and the
          order has not been invoiced, we shall cancel the order and refund the entire amount.
        </p>
        <div className="rounded-xl border border-gold/50 bg-gold/10 p-5">
          <p className="font-display text-2xl text-ivory">Need to cancel your order? Here’s how:</p>
          <div className="mt-3 space-y-3 text-sm">
            <p>
              <span className="mr-2 rounded bg-gold px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink">
                Recommended
              </span>
              <strong className="text-ivory">WhatsApp:</strong> send us a Hi on WhatsApp at{' '}
              <WaLink>+91 {waNumber}</WaLink> to start the chat, then follow the prompts to cancel your order quickly.
            </p>
            <p>
              <strong className="text-ivory">Support:</strong> raise a callback request with our support team by{' '}
              <WaLink>clicking here</WaLink>.
            </p>
          </div>
        </div>
      </Card>

      {/* Refunds */}
      <Card id="refunds" eyebrow="Refunds" title="Refund policy">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line p-5">
            <SubHead>Cancelled orders</SubHead>
            <p className="mt-3 text-sm">
              <strong className="text-ivory">Prepaid:</strong> the refund reflects in 5–15 working days depending upon
              your bank.
            </p>
          </div>
          <div className="rounded-xl border border-line p-5">
            <SubHead>Returned orders</SubHead>
            <p className="mt-3 text-sm">
              Once the product(s) reach our warehouse and complete the quality check, refunds are initiated as below.
            </p>
            <div className="mt-3 space-y-3 text-sm">
              <p>
                <strong className="text-ivory">Prepaid:</strong> refunds are initiated within 48 hours; the amount may
                take 5–15 working days to reflect in your account depending upon your bank.
              </p>
              <p>
                <strong className="text-ivory">Cash on delivery:</strong> we send a link to your registered number &
                email ID within 48 hours. Claim the amount by entering your UPI ID or bank account details (the link is
                valid for 7 days).
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Help strip */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-ash p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-2xl text-ivory">Questions? We're here to help.</p>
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
  )
}
