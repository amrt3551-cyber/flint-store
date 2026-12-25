import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { money } from '../config'
import { categories, sizeGuide } from '../data/products'
import { Check, Close, Ruler } from '../components/Icons'
import { small } from '../lib/img'

export function Admin() {
  const { products, setProducts, orders, setOrders, settings, setSettings, notify } = useStore()
  const [tab, setTab] = useState<'products' | 'orders' | 'settings'>('products')
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState<{ name: string; price: string; stock: string }>({ name: '', price: '', stock: '' })

  const revenue = useMemo(() => orders.reduce((s, o) => s + o.total, 0), [orders])
  const lowStock = useMemo(
    () => products.filter((p) => Object.values(p.stock).some((v) => v === 0)).length,
    [products],
  )

  const startEdit = (id: string) => {
    const p = products.find((x) => x.id === id)
    if (!p) return
    setEditing(id)
    setDraft({ name: p.name, price: String(p.price), stock: String(Object.values(p.stock).reduce((a, b) => a + b, 0)) })
  }

  const saveEdit = () => {
    if (!editing) return
    setProducts(products.map((p) => {
      if (p.id !== editing) return p
      const stock: Record<string, number> = {}
      p.sizes.forEach((s) => { stock[s] = Math.max(0, Math.round(Number(draft.stock) / p.sizes.length)) })
      return { ...p, name: draft.name, price: Number(draft.price) || p.price, stock }
    }))
    setEditing(null)
    notify('Product saved')
  }

  return (
    <main className="shop admin">
      <header className="page-head">
        <span className="eyebrow">Store admin</span>
        <h1>Dashboard</h1>
        <p>Local demo admin — everything is stored in this browser with localStorage. No server, no login.</p>
      </header>

      <div className="admin-stats">
        <div className="stat"><span>Orders</span><b>{orders.length}</b></div>
        <div className="stat"><span>Revenue</span><b>{money(revenue)}</b></div>
        <div className="stat"><span>Products</span><b>{products.length}</b></div>
        <div className="stat"><span>Out of stock</span><b>{lowStock}</b></div>
      </div>

      <div className="admin-tabs">
        {(['products', 'orders', 'settings'] as const).map((t) => (
          <button key={t} className={tab === t ? 'is-on' : ''} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {tab === 'products' && (
        <div className="admin-table">
          <div className="at-head"><span>Product</span><span>Category</span><span>Colours</span><span>Price</span><span>Stock</span><span /></div>
          {products.map((p) => (
            <div className="at-row" key={p.id}>
              <span className="at-name">
                <img src={small(p.colours[0].images[0])} alt="" />
                <b>{p.name}</b>
              </span>
              <span>{p.category}</span>
              <span>{p.colours.length}</span>
              <span>{editing === p.id ? <input value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} /> : money(p.price)}</span>
              <span>{editing === p.id
                ? <input value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: e.target.value })} />
                : Object.values(p.stock).reduce((a, b) => a + b, 0)}</span>
              <span className="at-actions">
                {editing === p.id ? (
                  <>
                    <button className="btn btn-sm btn-ink" onClick={saveEdit}>Save</button>
                    <button className="icon-pill" onClick={() => setEditing(null)}><Close size={14} /></button>
                  </>
                ) : (
                  <button className="btn btn-sm btn-ghost" onClick={() => startEdit(p.id)}>Edit</button>
                )}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === 'orders' && (
        <div className="admin-orders">
          {orders.length === 0 ? (
            <div className="empty"><h3>No orders yet.</h3><p>Place a test order from the storefront and it will appear here.</p><Link className="btn btn-ink" to="/shop">Go to shop</Link></div>
          ) : orders.map((o) => (
            <div className="admin-order" key={o.id}>
              <div className="ao-head">
                <div><b>{o.id}</b><span>{new Date(o.at).toLocaleString()}</span></div>
                <div><b>{money(o.total)}</b><span>{o.customer.name} · {o.customer.phone}</span></div>
                <select value={o.status} onChange={(e) => setOrders(orders.map((x) => x.id === o.id ? { ...x, status: e.target.value as typeof o.status } : x))}>
                  <option value="new">New</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className="ao-lines">
                {o.lines.map((l) => <span key={l.key}>{l.name} · {l.colourName} · {l.size} ×{l.qty}</span>)}
                <span className="muted">{o.customer.city} — {o.customer.address}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'settings' && (
        <div className="admin-settings">
          <label>Brand name<input value={settings.brand} onChange={(e) => setSettings({ ...settings, brand: e.target.value, brandMark: e.target.value })} /></label>
          <label>WhatsApp number (digits only)<input value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} /></label>
          <label>Email<input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} /></label>
          <label>Flat shipping (EGP)<input value={settings.shipping.flatRate} onChange={(e) => setSettings({ ...settings, shipping: { ...settings.shipping, flatRate: Number(e.target.value) || 0 } })} /></label>
          <label>Free shipping over (EGP)<input value={settings.shipping.freeOver} onChange={(e) => setSettings({ ...settings, shipping: { ...settings.shipping, freeOver: Number(e.target.value) || 0 } })} /></label>
          <button className="btn btn-ink" onClick={() => notify('Settings saved')}>Save settings</button>
          <p className="muted small">Brand name, WhatsApp number and shipping rules are also in <code>src/config.ts</code> — edit that file to change the defaults for everyone.</p>
        </div>
      )}
    </main>
  )
}

const shell = (title: string, eyebrow: string, children: React.ReactNode) => (
  <main className="shop legal">
    <header className="page-head">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
    </header>
    <div className="prose">{children}</div>
  </main>
)

export function ShippingPage() {
  return shell('Shipping & returns', 'Help', (
    <>
      <h2>Delivery</h2>
      <p>Orders are packed in Cairo and handed to the courier within one working day. Delivery is 2–4 working days inside Cairo and Giza, and 3–6 working days everywhere else in Egypt. We ship inside Egypt only.</p>
      <h2>Cost</h2>
      <ul>
        <li>Flat rate: 70 EGP anywhere in Egypt.</li>
        <li>Free over 2,500 EGP.</li>
        <li>Cash on delivery — pay the courier when the order arrives.</li>
      </ul>
      <h2>Returns and exchanges</h2>
      <p>You have 14 days from delivery to exchange or return a piece. It needs to be unworn, unwashed and still have its tags. Start it by messaging us on WhatsApp with your order reference and we will arrange the pickup.</p>
      <p>Faulty seam or hardware? We repair it free for two years, and we cover the shipping both ways.</p>
      <h2>Refunds</h2>
      <p>Refunds go back the way you paid within 5 working days of the piece reaching us. Cash-on-delivery orders are refunded by Instapay or Vodafone Cash, whichever you prefer.</p>
    </>
  ))
}

export function PrivacyPage() {
  return shell('Privacy policy', 'Legal', (
    <>
      <h2>What we collect</h2>
      <p>When you send an order we receive your name, phone number, governorate and address, plus whatever you write in the notes. That is what the courier needs, and it is all we ask for.</p>
      <h2>Where it lives</h2>
      <p>Orders arrive as a WhatsApp message and are kept in the store's WhatsApp business account. This website stores your bag and wishlist in your own browser (localStorage) — clearing your browser data clears them.</p>
      <h2>What we never do</h2>
      <p>We do not run advertising trackers, we do not sell or rent your details, and we do not email you unless you ask us to.</p>
      <h2>Your choices</h2>
      <p>Message us on WhatsApp to see, correct or delete everything we hold about you. We answer within a working day.</p>
    </>
  ))
}

export function TermsPage() {
  return shell('Terms of service', 'Legal', (
    <>
      <h2>Orders</h2>
      <p>An order is an offer to buy. It is confirmed when we reply on WhatsApp with a delivery date. Prices are in Egyptian pounds and include VAT where it applies.</p>
      <h2>Stock and colour</h2>
      <p>Stock is limited and not updated live on this site. If a piece sells out after you order, we will offer the nearest colourway or a refund. Screen colour varies slightly; garment-dyed pieces vary by design.</p>
      <h2>Payment</h2>
      <p>Cash on delivery, Instapay or Vodafone Cash. We never ask for card details on this site or on WhatsApp.</p>
      <h2>Care and wear</h2>
      <p>Follow the care label. Damage from tumble drying, bleaching or tailoring is not covered.</p>
      <h2>Contact</h2>
      <p>FLINT Apparel, 12 El Serag Mall, Nasr City, Cairo. WhatsApp and email are on the contact page.</p>
    </>
  ))
}

export function FaqPage() {
  const items = [
    ['How do I know my size?', 'Every product page has a size guide with flat garment measurements in cm and inches, a height-and-weight finder, and the size the model is wearing. If you are between sizes in a hoodie, take the larger one.'],
    ['Do the colours look like the photos?', 'Every colourway is shot on the same model, in the same light, against the same wall, so you can compare them honestly. Screens still shift colour slightly.'],
    ['Is there really no online payment?', 'Correct. You order through WhatsApp and pay the courier in cash when it arrives, or by Instapay or Vodafone Cash if you prefer.'],
    ['How long does delivery take?', '2–4 working days in Cairo and Giza, 3–6 elsewhere in Egypt. We ship inside Egypt only.'],
    ['Can I exchange a size?', 'Yes — 14 days, unworn with tags. Message us with your order reference and we arrange the pickup.'],
    ['Will sold-out colours come back?', 'Most do. Tell us which one you want on WhatsApp and we will message you when it is cut again.'],
  ]
  return shell('FAQ', 'Help', (
    <>
      {items.map(([q, a]) => (
        <details key={q} className="faq-item">
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  ))
}

export function ContactPage() {
  const { settings } = useStore()
  return (
    <main className="shop legal">
      <header className="page-head">
        <span className="eyebrow">Talk to us</span>
        <h1>Contact</h1>
        <p>WhatsApp is fastest — we answer within a working day, usually much sooner.</p>
      </header>
      <div className="contact-grid">
        <a className="contact-card" href={'https://wa.me/' + settings.whatsapp}>
          <span>WhatsApp</span><b>{settings.whatsappDisplay}</b><em>Orders, sizing, exchanges</em>
        </a>
        <a className="contact-card" href={'mailto:' + settings.email}>
          <span>Email</span><b>{settings.email}</b><em>Wholesale and press</em>
        </a>
        <div className="contact-card">
          <span>Studio</span><b>{settings.address}</b><em>{settings.hours}</em>
        </div>
        <div className="contact-card">
          <span>Social</span>
          <b>
            <a href={settings.socials.instagram}>Instagram</a> · <a href={settings.socials.tiktok}>TikTok</a> · <a href={settings.socials.facebook}>Facebook</a>
          </b>
          <em>Drops, restocks, lookbooks</em>
        </div>
      </div>
    </main>
  )
}

export function SizeGuidePage() {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [fit, setFit] = useState<'snug' | 'regular' | 'oversized'>('regular')
  const [picked, setPicked] = useState('')
  const conv = (cm: number) => (unit === 'cm' ? cm : Math.round((cm / 2.54) * 10) / 10)
  const findSize = () => {
    const h = Number(height)
    const w = Number(weight)
    if (!h || !w) { setPicked('Enter your height and weight first.'); return }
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
    setPicked(order[idx])
  }
  return (
    <main className="shop legal">
      <header className="page-head">
        <span className="eyebrow"><Ruler size={14} /> Sizing</span>
        <h1>Size guide</h1>
        <p>{sizeGuide.model} All measurements are of the garment laid flat, in {unit}.</p>
      </header>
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
        <button className="btn btn-ink" onClick={findSize}>Find my size</button>
      </div>
      {picked && (
        <div className="finder-result">
          {['XS', 'S', 'M', 'L', 'XL', 'XXL'].includes(picked)
            ? <>We recommend <b>size {picked}</b> for a {fit} fit.</>
            : picked}
        </div>
      )}
      <div className="unit-toggle" style={{ marginTop: 18 }}>
        <button className={unit === 'cm' ? 'is-on' : ''} onClick={() => setUnit('cm')}>CM</button>
        <button className={unit === 'in' ? 'is-on' : ''} onClick={() => setUnit('in')}>Inches</button>
      </div>
      <div className="table-wrap">
        <table className="size-table">
          <thead>
            <tr><th>Size</th>{sizeGuide.columns.map((c) => <th key={c.key}>{c.label}<em>{c.hint}</em></th>)}</tr>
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
      <div className="prose">
        <h2>How to measure</h2>
        <ul>
          <li><b>Chest:</b> lay the piece flat, measure pit to pit, double it for the full chest.</li>
          <li><b>Body length:</b> from the high point of the shoulder to the hem.</li>
          <li><b>Waist:</b> the relaxed waistband of the denim and sweatpants.</li>
        </ul>
        <h2>Fit by piece</h2>
        {categories.map((c) => (
          <p key={c.slug}><b>{c.name}</b> — {c.note}. True to size unless the product page says otherwise.</p>
        ))}
        <p className="muted"><Check size={14} /> Between two sizes? Take the larger one in hoodies and jackets, the smaller in denim.</p>
      </div>
    </main>
  )
}

export function NotFound() {
  return (
    <main className="shop">
      <div className="empty">
        <h1>404</h1>
        <p>That page is not here.</p>
        <Link to="/" className="btn btn-ink">Back to the store</Link>
      </div>
    </main>
  )
}
