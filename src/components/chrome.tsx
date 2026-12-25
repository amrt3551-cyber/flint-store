import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { money } from '../config'
import { Cart, Close, Heart, Menu, Search, Minus, Plus, Arrow, Instagram, TikTok, Facebook, WhatsApp, Check, Ruler } from './Icons'
import { sizeGuide } from '../data/products'
import { small } from '../lib/img'

const links = [
  { to: '/shop', label: 'Shop all' },
  { to: '/shop?category=hoodies', label: 'Hoodies' },
  { to: '/shop?category=jeans', label: 'Jeans' },
  { to: '/shop?category=jackets', label: 'Jackets' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/size-guide', label: 'Sizing' },
]

export function Header() {
  const { cartCount, setDrawerOpen, wishlist, settings, products } = useStore()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const loc = useLocation()

  useEffect(() => { setMenu(false); setSearch(false) }, [loc.pathname, loc.search])
  useEffect(() => {
    document.body.style.overflow = menu || search ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menu, search])

  const hits = q.trim().length > 1
    ? products
        .filter((p) => (p.name + ' ' + p.fabric + ' ' + p.colours.map((c) => c.name).join(' ')).toLowerCase().includes(q.toLowerCase()))
        .slice(0, 5)
    : []

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!q.trim()) return
    setSearch(false)
    nav('/shop?q=' + encodeURIComponent(q.trim()))
  }

  return (
    <>
      <div className="announce">
        <div className="announce-track">
          {[0, 1].map((k) => (
            <div className="announce-set" key={k} aria-hidden={k === 1}>
              {settings.announcement.map((a) => (
                <span key={a}>{a}<i>✳</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <header className="header">
        <div className="header-inner">
          <button className="icon-btn only-mobile" aria-label="Menu" onClick={() => setMenu(true)}>
            <Menu size={20} />
          </button>
          <nav className="nav only-desktop">
            {links.slice(0, 4).map((l) => (
              <NavLink key={l.label} to={l.to} className="nav-link">{l.label}</NavLink>
            ))}
          </nav>
          <Link to="/" className="logo" aria-label={settings.brand}>{settings.brandMark}</Link>
          <div className="header-right">
            <nav className="nav only-desktop">
              {links.slice(4).map((l) => (
                <NavLink key={l.label} to={l.to} className="nav-link">{l.label}</NavLink>
              ))}
            </nav>
            <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}><Search size={19} /></button>
            <Link className="icon-btn only-desktop" to="/wishlist" aria-label="Wishlist">
              <Heart size={19} />
              {wishlist.length > 0 && <i className="count">{wishlist.length}</i>}
            </Link>
            <button className="icon-btn" aria-label="Cart" onClick={() => setDrawerOpen(true)}>
              <Cart size={19} />
              {cartCount > 0 && <i className="count">{cartCount}</i>}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="mobile-menu">
          <div className="mm-head">
            <span className="logo">{settings.brandMark}</span>
            <button className="icon-btn" aria-label="Close" onClick={() => setMenu(false)}><Close size={22} /></button>
          </div>
          <nav>
            {links.map((l, i) => (
              <Link key={l.label} to={l.to} style={{ animationDelay: i * 40 + 'ms' }}>{l.label}</Link>
            ))}
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="mm-foot">
            <a href={'https://wa.me/' + settings.whatsapp} className="btn btn-ink btn-block">Order on WhatsApp</a>
          </div>
        </div>
      )}

      {search && (
        <div className="search-overlay" onClick={() => setSearch(false)}>
          <div className="search-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={submit}>
              <Search size={20} />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hoodies, denim, jackets…" />
              <button type="button" className="icon-btn" aria-label="Close search" onClick={() => setSearch(false)}><Close size={20} /></button>
            </form>
            {hits.length > 0 && (
              <ul className="search-hits">
                {hits.map((p) => (
                  <li key={p.id}>
                    <Link to={'/product/' + p.slug}>
                      <img src={small(p.colours[0].images[0])} alt="" />
                      <span>
                        <b>{p.name}</b>
                        <em>{p.colours.length} colours · {p.fabric.split(',')[0]}</em>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {q.length > 1 && hits.length === 0 && <p className="search-empty">No matches. Try “hoodie” or “denim”.</p>}
          </div>
        </div>
      )}
    </>
  )
}

export function CartDrawer() {
  const { cart, drawerOpen, setDrawerOpen, setQty, remove, subtotal, shipping, settings } = useStore()
  const nav = useNavigate()
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  return (
    <div className={`drawer-wrap ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
      <div className="drawer-scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer">
        <header>
          <h3>Your bag {cart.length > 0 && <span>({cart.reduce((s, l) => s + l.qty, 0)})</span>}</h3>
          <button className="icon-btn" aria-label="Close bag" onClick={() => setDrawerOpen(false)}><Close size={20} /></button>
        </header>
        {cart.length === 0 ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <button className="btn btn-ink" onClick={() => { setDrawerOpen(false); nav('/shop') }}>Shop the drop</button>
          </div>
        ) : (
          <>
            <div className="drawer-lines">
              {cart.map((l) => (
                <div className="line" key={l.key}>
                  <img src={small(l.image)} alt="" />
                  <div className="line-body">
                    <div className="line-top">
                      <b>{l.name}</b>
                      <button className="link-quiet" onClick={() => remove(l.key)}>Remove</button>
                    </div>
                    <em>{l.colourName} · {l.size}</em>
                    <div className="line-bottom">
                      <div className="stepper">
                        <button aria-label="Decrease" onClick={() => setQty(l.key, l.qty - 1)}><Minus size={14} /></button>
                        <span>{l.qty}</span>
                        <button aria-label="Increase" onClick={() => setQty(l.key, l.qty + 1)}><Plus size={14} /></button>
                      </div>
                      <b>{money(l.price * l.qty)}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer-foot">
              <div className="sum-row"><span>Subtotal</span><b>{money(subtotal)}</b></div>
              <div className="sum-row muted">
                <span>Shipping</span>
                <b>{shipping === 0 ? 'Free' : money(shipping)}</b>
              </div>
              {shipping > 0 && <p className="ship-note">Add {money(settings.shipping.freeOver - subtotal)} for free shipping.</p>}
              <button className="btn btn-ink btn-block" onClick={() => { setDrawerOpen(false); nav('/checkout') }}>
                Checkout · {money(subtotal + shipping)}
              </button>
              <button className="btn btn-ghost btn-block" onClick={() => setDrawerOpen(false)}>Keep shopping</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export function Toast() {
  const { toast } = useStore()
  return (
    <div className={`toast ${toast ? 'is-on' : ''}`}>
      <Check size={16} /> {toast}
    </div>
  )
}

export function Footer() {
  const { settings } = useStore()
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="f-brand">
          <span className="logo">{settings.brandMark}</span>
          <p>{settings.tagline}</p>
          <div className="socials">
            <a href={settings.socials.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
            <a href={settings.socials.tiktok} aria-label="TikTok" target="_blank" rel="noreferrer"><TikTok size={18} /></a>
            <a href={settings.socials.facebook} aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={18} /></a>
            <a href={'https://wa.me/' + settings.whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer"><WhatsApp size={18} /></a>
          </div>
        </div>
        <div className="f-col">
          <h4>Shop</h4>
          <Link to="/shop?category=hoodies">Hoodies</Link>
          <Link to="/shop?category=jeans">Jeans</Link>
          <Link to="/shop?category=jackets">Jackets</Link>
          <Link to="/shop?category=pants">Pants</Link>
          <Link to="/shop">Everything</Link>
        </div>
        <div className="f-col">
          <h4>Help</h4>
          <Link to="/shipping-returns">Shipping &amp; returns</Link>
          <Link to="/size-guide">Size guide</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/admin">Store admin</Link>
        </div>
        <div className="f-col">
          <h4>Legal</h4>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms of service</Link>
          <Link to="/shipping-returns">Refund policy</Link>
        </div>
        <div className="f-col f-contact">
          <h4>Visit</h4>
          <p>{settings.address}</p>
          <p>{settings.hours}</p>
          <a href={'mailto:' + settings.email}>{settings.email}</a>
          <a href={'https://wa.me/' + settings.whatsapp}>{settings.whatsappDisplay}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {settings.legalName}. All rights reserved.</span>
        <span>Cash on delivery · Instapay · Vodafone Cash</span>
      </div>
    </footer>
  )
}

export function SizeGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [fit, setFit] = useState<'snug' | 'regular' | 'oversized'>('regular')
  const [result, setResult] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const conv = (cm: number) => (unit === 'cm' ? cm : Math.round((cm / 2.54) * 10) / 10)

  const find = () => {
    const h = Number(height)
    const w = Number(weight)
    if (!h || !w) { setResult('Enter your height and weight first.'); return }
    const bmi = w / Math.pow(h / 100, 2)
    let size = 'M'
    if (h < 168) size = bmi > 24 ? 'M' : 'S'
    else if (h < 176) size = bmi > 26 ? 'L' : bmi > 23 ? 'M' : 'S'
    else if (h < 184) size = bmi > 27 ? 'XL' : bmi > 24 ? 'L' : 'M'
    else size = bmi > 28 ? 'XXL' : bmi > 25 ? 'XL' : 'L'
    const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    let idx = order.indexOf(size)
    if (fit === 'oversized') idx = Math.min(order.length - 1, idx + 1)
    if (fit === 'snug') idx = Math.max(0, idx - 1)
    setResult(order[idx])
  }

  if (!open) return null
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal size-modal" onClick={(e) => e.stopPropagation()}>
        <header>
          <div>
            <span className="eyebrow"><Ruler size={14} /> Size guide</span>
            <h3>Find your size</h3>
          </div>
          <button className="icon-btn" aria-label="Close" onClick={onClose}><Close size={20} /></button>
        </header>

        <div className="unit-toggle">
          <button className={unit === 'cm' ? 'is-on' : ''} onClick={() => setUnit('cm')}>CM</button>
          <button className={unit === 'in' ? 'is-on' : ''} onClick={() => setUnit('in')}>Inches</button>
        </div>

        <div className="finder">
          <label>Height (cm)<input inputMode="numeric" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="178" /></label>
          <label>Weight (kg)<input inputMode="numeric" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="76" /></label>
          <label>Fit
            <select value={fit} onChange={(e) => setFit(e.target.value as 'snug' | 'regular' | 'oversized')}>
              <option value="snug">Snug</option>
              <option value="regular">Regular</option>
              <option value="oversized">Oversized</option>
            </select>
          </label>
          <button className="btn btn-ink" onClick={find}>Find my size</button>
        </div>
        {result && (
          <div className="finder-result">
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].includes(result) ? (
              <>We recommend <b>size {result}</b> for a {fit} fit.</>
            ) : (
              result
            )}
          </div>
        )}

        <div className="table-wrap">
          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                {sizeGuide.columns.map((c) => <th key={c.key}>{c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {sizeGuide.rows.map((r) => (
                <tr key={r.size}>
                  <th>{r.size}</th>
                  {sizeGuide.columns.map((c) => (
                    <td key={c.key}>{conv(r[c.key as keyof typeof r][0] as number)}–{conv(r[c.key as keyof typeof r][1] as number)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="model-note">{sizeGuide.model} All measurements are of the garment laid flat, half-chest.</p>
      </div>
    </div>
  )
}

export function SectionHead({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="arrow-link">
      {children} <Arrow size={16} />
    </Link>
  )
}
