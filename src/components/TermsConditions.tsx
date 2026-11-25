import { site } from '@/lib/site'
import { A, Bullets, Card, SubHead } from '@/components/PolicyUI'

const BRAND = 'One8 Legend'
const DOMAIN = 'one8shoes.shop'
const SITE_URL = 'https://one8shoes.shop'
const mail = site.contact.customerCareEmail

export const TERMS_LAST_UPDATED = '6 November 2026'

const toc = [
  ['terms-ownership', 'Ownership'],
  ['terms-acceptance', 'Acceptance'],
  ['terms-orders', 'Orders & delivery'],
  ['terms-trademarks', 'Trademarks'],
  ['terms-warranty', 'Warranty & disputes'],
  ['terms-prohibited', 'Prohibited use'],
  ['terms-liability', 'Liability'],
  ['terms-legal', 'Legal'],
] as const

export function TermsConditions() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/15 via-coal to-coal p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-2xl" aria-hidden />
        <p className="text-[11px] uppercase tracking-[0.35em] text-gold">
          {BRAND} · {DOMAIN}
        </p>
        <p className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl">
          Terms of use &amp; sale for shopping online in India.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-mute">
          These terms apply to every visit to, and every order placed on, <span className="text-ivory">{SITE_URL}</span>.
          Please read them carefully before you buy original shoes, bags, wallets or belts from {BRAND}.
        </p>
        <p className="mt-3 text-sm text-mute">Last updated: {TERMS_LAST_UPDATED}</p>
        <nav aria-label="Terms sections" className="mt-6 flex flex-wrap gap-2">
          {toc.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-gold/30 px-3 py-1 text-xs text-ivory hover:border-gold hover:text-gold">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <Card id="terms-ownership" eyebrow="About this website" title="Ownership of one8shoes.shop">
        <p>
          The website <A href={SITE_URL}>{SITE_URL}</A> is owned and operated by {BRAND} and its affiliates / group companies.
          The trade name, the word mark and all intellectual property rights associated with {BRAND} and {SITE_URL} are owned
          solely by {BRAND} and/or its group / affiliate companies (hereinafter collectively referred to as
          “{BRAND}”, “we” or “us”).
        </p>
        <p>
          Products on this website are imported and sold in India by {site.company}, {site.contact.address}.
        </p>
      </Card>

      <Card id="terms-acceptance" eyebrow="Agreement" title="Acceptance of terms & conditions">
        <p>
          All orders are subject to the terms and conditions below. Any person placing an order on the website (the
          “Customer”) must be legally capable of entering into a contract (a competent party), must give their consent
          freely (without any force or coercion), and the object and consideration of the order must be lawful.
        </p>
        <p>
          The display of a product on this website is an offer (proposal) by {BRAND}. When a Customer places an order for
          that product, it is a deemed acceptance of the contract by the Customer.
        </p>
        <p>
          By using this website and/or placing an order, every customer and user understands and agrees that they accept
          these terms and conditions in full. They also confirm that they are capable of entering into this agreement,
          that their consent is free, and that the product ordered and the payment made are for a lawful purpose. If these
          terms are not acceptable to you, please do not use this website or place an order.
        </p>
        <p>
          {BRAND} reserves the right to modify the contents of this website and these terms and conditions at any time
          without prior notice. The version published on this page at the time of your order applies to that order.
        </p>
      </Card>

      <Card id="terms-orders" eyebrow="Orders, pricing & delivery" title="Placing and receiving your order">
        <Bullets
          items={[
            <>
              <span className="text-ivory">Delivery in India only.</span> Products are delivered only within India and can
              be ordered only by persons residing in India with a valid, complete delivery address.
            </>,
            'Delivery is subject to the Customer complying with all applicable legal requirements, rules and regulations, and holding any required statutory documents (local or national). Neither One8 Legend nor any third-party courier agency is responsible for a failed delivery caused by missing statutory documents or an incomplete or incorrect address.',
            'All prices are in Indian Rupees (INR) and are inclusive of applicable GST. Any other taxes, duties or levies applicable to the product shall be borne by the Customer.',
            'An order is confirmed only after full payment has been received and verified by our team.',
            'A maximum of 5 units per product can be purchased in a single order. Product colours may vary slightly from screen to screen.',
            'Changes, amendments or additions to an order can be requested only before the order is dispatched, and no later than 5 days before the proposed delivery date. All such changes must be confirmed in writing (email or WhatsApp). A change requested by phone is valid only once it is followed by a written confirmation.',
            'Orders cannot be cancelled or modified once dispatched.',
            'Once an order is placed correctly, the product is delivered to the address provided by a third-party courier agency. The Customer gives full authorisation to that courier agency to deliver the product ordered. As delivery is handled by a third-party courier, One8 Legend is not responsible for late delivery or non-delivery caused by an incorrect address.',
            'Title (ownership) of the products passes to the Customer once the products have been dispatched.',
            'One8 Legend may share the Customer’s information with such third parties as needed to fulfil the order, and the Customer acknowledges this. The Customer also permits One8 Legend to use their information to share marketing communication and product updates; you may opt out of marketing messages at any time by contacting customer care.',
          ]}
        />
      </Card>

      <Card id="terms-trademarks" eyebrow="Intellectual property" title="Trademarks">
        <p>
          This website contains trademarks, trade names, service marks, copyrights and/or logos of {BRAND} and/or its
          group companies, and may also contain protected marks of its affiliates and of other brands. Such marks remain
          the property of their respective owners.
        </p>
        <p>
          The Customer recognises and acknowledges the ownership of these marks and understands that using this website
          does not give them any right, title or interest in the marks. The Customer agrees not to change, modify and/or
          exploit the marks, nor take part in any activity that does so. All rights to these marks are reserved, and any
          use of the marks without express written authorisation is strictly prohibited.
        </p>
      </Card>

      <Card id="terms-warranty" eyebrow="Warranty & disputes" title="No additional guarantee or warranty">
        <Bullets
          items={[
            `${BRAND} does not give any warranty or guarantee other than those expressly mentioned on this website.`,
            `The Customer agrees to indemnify ${BRAND} and its affiliate companies for any breach of, and/or misrepresentation made under, these terms.`,
            `Any complaint regarding the delivery of a product shall be between the Customer and the courier / legal entity that delivered the product, without any liability of any nature being passed on to ${BRAND} or its affiliate companies. However, ${BRAND} remains responsible for the quality of the products it sells, as required by applicable law.`,
          ]}
        />
        <p>
          For help with an order, write to us at <A href={`mailto:${mail}`}>{mail}</A> or{' '}
          <A href={site.contact.customerCareWhatsapp}>chat on WhatsApp</A>.
        </p>
      </Card>

      <Card id="terms-prohibited" eyebrow="Fair use" title="Prohibited use">
        <p>
          Any use of this website for an illegal or objectionable purpose is strictly prohibited. The Customer agrees not
          to use this website for any activity that could be deemed illegal, harmful to others or give rise to civil
          liability, including but not limited to activities that:
        </p>
        <Bullets
          items={[
            'transmit unlawful, threatening, harassing, obscene, sexually explicit, pornographic, hateful, profane, libellous or defamatory information;',
            'transmit junk mail or spam;',
            'promote or use viruses or other malicious code;',
            'violate any law, regulation or statute; and/or',
            'infringe any legally protected property right.',
          ]}
        />
        <p>
          By using this website, the Customer agrees that information they transmit to or through this website will not be
          treated as confidential or proprietary, except for personal data, which is handled as described in our Privacy
          Policy. {BRAND} and its group / affiliate companies reserve the right to monitor transmissions, investigate any
          alleged prohibited use and disclose information relating to such use.
        </p>
        <p>
          {BRAND}, its officers, directors, affiliates, employees, agents, partners, subsidiaries and/or contractors do not
          assume, and expressly disclaim, all liability relating to any individual’s illegal or prohibited use of this
          website. Any violation of this or any other section may result in termination of service and/or any other action
          {` ${BRAND}`} considers appropriate in the circumstances.
        </p>
      </Card>

      <Card id="terms-liability" eyebrow="Liability" title="Warranties, limitation of liability & indemnity">
        <p className="text-sm uppercase leading-relaxed tracking-wide">
          To the maximum extent permitted by applicable law, {BRAND} disclaims all warranties, express or implied,
          including but not limited to implied warranties of merchantability and fitness for a particular purpose. In no
          event shall {BRAND} be liable for any direct, special, indirect, incidental, punitive, consequential or exemplary
          damages relating to or arising from this website, whether or not either party had or should have had any
          knowledge, actual or constructive, that such damages might be incurred.
        </p>
        <SubHead>Force majeure</SubHead>
        <p>
          Notwithstanding any other provision of these terms, {BRAND} shall not be liable for any failure or delay in
          performance due to any cause beyond its reasonable control, including without limitation war or civil
          insurrection, national emergencies, acts of God, fire, explosion, vandalism, storm, earthquake, flood, epidemic,
          embargo, riot, sabotage, industry-wide strikes, lockouts, work stoppages or other labour difficulties,
          industry-wide supplier failures, unavailability of materials, rights of way or governmental acts. {BRAND} will use
          commercially reasonable efforts to promptly correct any such failure or delay, consistent with applicable law and
          regulatory requirements and the circumstances at the time.
        </p>
        <SubHead>Indemnification</SubHead>
        <p>
          The Customer agrees to indemnify, defend and hold harmless {BRAND}, its officers, directors, affiliates,
          employees, contractors, subcontractors, agents, partners and subsidiaries from and against all claims, actions,
          suits, demands, costs and damages (including reasonable attorney’s fees) asserted by any third party as a result
          of the Customer’s use of this website. {BRAND} has the right to control any defence under this section.
        </p>
      </Card>

      <Card id="terms-legal" eyebrow="Legal" title="General provisions">
        <SubHead>Order ID & account security</SubHead>
        <p>
          Each order receives a unique Order ID (for example <span className="font-mono text-ivory">O8-XXXXXXXX</span>)
          that lets you track its status. If you are given a password or account on this website, you are responsible for
          keeping it, and your Order IDs, confidential, and for all activity that takes place using them.
        </p>
        <SubHead>Modifications</SubHead>
        <p>
          This website may contain typographical errors or technical inaccuracies. {BRAND} reserves the right to modify the
          content of this website at any time without prior notice. {BRAND}’s failure to enforce any section of these terms
          shall not be construed as a waiver of that provision.
        </p>
        <SubHead>Severability</SubHead>
        <p>
          If one or more provisions of these terms are held unenforceable under applicable law, that provision shall be
          limited in scope as appropriate. If such limitation is not feasible, the provision shall be excluded and the
          remaining terms shall continue to be enforceable.
        </p>
        <SubHead>Governing law & jurisdiction</SubHead>
        <p>
          These terms are governed by and construed in accordance with the laws of India. Disputes arising in relation to
          them are subject to the exclusive jurisdiction of the courts at Gautam Buddh Nagar, Uttar Pradesh.
        </p>
        <SubHead>Entire agreement</SubHead>
        <p>
          These terms and conditions constitute the full and entire understanding and agreement between the parties on this
          subject matter, and supersede all prior written or oral agreements between the parties on the same subject.
        </p>
      </Card>
    </div>
  )
}
