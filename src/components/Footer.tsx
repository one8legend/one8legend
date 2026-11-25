import { Link } from '@tanstack/react-router'
import { Logo } from './Logo'
import { site } from '@/lib/site'

function Instagram() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}
function Facebook() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  )
}
function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.5-.7-2.3-1.6-.6-.6-1-1.2-1.1-1.4-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  )
}

export function Footer() {
  const socials = [
    { label: 'Instagram', href: site.social.instagram, Icon: Instagram },
    { label: 'Facebook', href: site.social.facebook, Icon: Facebook },
    { label: 'WhatsApp', href: site.social.whatsapp, Icon: WhatsApp },
  ]
  return (
    <footer className="theme-dark mt-24 border-t border-line bg-coal">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">{site.intro}</p>
        </div>

        <div>
          <h3 className="mb-5 font-display text-xl text-gold">About Us</h3>
          <ul className="space-y-3 text-sm text-mute">
            <li><Link to="/about" className="hover:text-ivory">Our Story</Link></li>
            <li><Link to="/about" hash="authenticity" className="hover:text-ivory">Authenticity Promise</Link></li>
            <li><Link to="/about" hash="contact" className="hover:text-ivory">Contact Us</Link></li>
            <li><Link to="/status" className="hover:text-ivory">Check Payment Status</Link></li>
            <li><Link to="/track-order" className="hover:text-ivory">Track Your Order</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-display text-xl text-gold">Our Policies</h3>
          <ul className="space-y-3 text-sm text-mute">
            <li><Link to="/policies" hash="shipping" className="hover:text-ivory">Shipping Policy</Link></li>
            <li><Link to="/policies" hash="returns" className="hover:text-ivory">Return &amp; Refund Policy</Link></li>
            <li><Link to="/warranty-claims" className="hover:text-ivory">Warranty &amp; Claims</Link></li>
            <li><Link to="/policies" hash="privacy" className="hover:text-ivory">Privacy Policy</Link></li>
            <li><Link to="/policies" hash="terms" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-display text-xl text-gold">Social Links</h3>
          <ul className="space-y-3 text-sm text-mute">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-gold">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line">
                    <Icon />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-mute">
        © {new Date().getFullYear()} One8 Legend · Imported &amp; sold in India by {site.company}
      </div>
    </footer>
  )
}
