import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { money } from '../config'
import { orderMessage, waLink } from '../lib/wa'
import { Arrow, Check, Minus, Plus, Truck, WhatsApp } from '../components/Icons'

const GOVERNORATES = ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Port Said', 'Suez', 'Dakahlia', 'Sharqia', 'Gharbia', 'Monufia', 'Beheira', 'Kafr El Sheikh', 'Damietta', 'Ismailia', 'Faiyum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'Matrouh', 'North Sinai', 'South Sinai', 'New Valley']

export function CartPage() {
  const { cart, setQty, remove, subtotal, shipping, settings } = useStore()
  const free = settings.shipping.freeOver
  const progress = Math.min(100, Math.round((subtotal / free) * 100))

  if (cart.length === 0) {
    return (
      <main className="shop">
        <header className="page-head"><span className="eyebrow">Bag</span><h1>Your bag is empty</h1><p>Add a piece and it will show up here.</p></header>
        <div className="empty"><Link to="/shop" className="btn btn-ink">Shop the drop <Arrow size={16} /></Link></div>
      </main>
    )
  }

  return (
    <main className="shop cart-page">
      <header className="page-head">
        <span className="eyebrow">{cart.reduce((s, l) => s + l.qty, 0)} items</span>
        <h1>Your bag</h1>
      </header>
      <div className="cart-grid">
        <div className="cart-lines">
          <div className="ship-bar">
            <div className="ship-bar-track"><i style={{ width: progress + '%' }} /></div>
            <span>{shipping === 0 ? 'Free shipping unlocked.' : 'Add ' + money(free - subtotal) + ' for free shipping.'}</span>
          </div>
          {cart.map((l) => (
            <div className="cart-line" key={l.key}>
              <Link to={'/product/' + l.slug}><img src={l.image} alt={l.name} /></Link>
              <div className="cl-body">
                <div className="cl-top">
                  <div>
                    <Link to={'/product/' + l.slug} className="cl-name">{l.name}</Link>
                    <span className="cl-meta">{l.colourName} · Size {l.size}</span>
                  </div>
                  <b>{money(l.price * l.qty)}</b>
                </div>
                <div className="cl-bottom">
                  <div className="stepper">
                    <button aria-label="Less" onClick={() => setQty(l.key, l.qty - 1)}><Minus size={14} /></button>
                    <span>{l.qty}</span>
                    <button aria-label="More" onClick={() => setQty(l.key, l.qty + 1)}><Plus size={14} /></button>
                  </div>
                  <button className="link-quiet" onClick={() => remove(l.key)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <aside className="cart-summary">
          <h3>Summary</h3>
          <div className="sum-row"><span>Subtotal</span><b>{money(subtotal)}</b></div>
          <div className="sum-row"><span>Shipping</span><b>{shipping === 0 ? 'Free' : money(shipping)}</b></div>
          <div className="sum-row total"><span>Total</span><b>{money(subtotal + shipping)}</b></div>
          <Link to="/checkout" className="btn btn-ink btn-block">Checkout <Arrow size={16} /></Link>
          <p className="sum-note"><Truck size={14} /> {settings.shipping.codNote}</p>
          <p className="sum-note"><WhatsApp size={14} /> Your order goes to our WhatsApp, no card needed.</p>
        </aside>
      </div>
    </main>
  )
}

export function Checkout() {
  const { cart, subtotal, shipping, clear, addOrder, settings } = useStore()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', city: 'Cairo', address: '', notes: '' })
  const [error, setError] = useState('')
  const total = subtotal + shipping

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError('Name, phone and address are needed to send the order.')
      return
    }
    const id = 'FL-' + String(Date.now()).slice(-6)
    const message = orderMessage(cart, form, subtotal, shipping)
    addOrder({
      id, at: new Date().toISOString(), lines: cart.slice(), subtotal, shipping, total,
      customer: form, status: 'new',
    })
    window.open(waLink(message, settings.whatsapp), '_blank')
    clear()
    nav('/order/' + id)
  }

  if (cart.length === 0) {
    return (
      <main className="shop">
        <header className="page-head"><span className="eyebrow">Checkout</span><h1>Nothing to check out</h1><p>Your bag is empty.</p></header>
        <div className="empty"><Link to="/shop" className="btn btn-ink">Shop the drop</Link></div>
      </main>
    )
  }

  return (
    <main className="shop checkout">
      <header className="page-head">
        <span className="eyebrow">Step 2 of 2</span>
        <h1>Checkout</h1>
        <p>No card, no account. Fill this in, send the order on WhatsApp, pay the courier when it arrives.</p>
      </header>
      <div className="checkout-grid">
        <form className="co-form" onSubmit={submit}>
          <h3>Delivery</h3>
          <div className="field-row">
            <label>Full name<input value={form.name} onChange={set('name')} placeholder="Amr Tarek" required /></label>
            <label>Phone<input value={form.phone} onChange={set('phone')} placeholder="010 1234 5678" inputMode="tel" required /></label>
          </div>
          <label>Governorate
            <select value={form.city} onChange={set('city')}>
              {GOVERNORATES.map((g) => <option key={g}>{g}</option>)}
            </select>
          </label>
          <label>Address<textarea value={form.address} onChange={set('address')} rows={3} placeholder="Street, building, floor, landmark" required /></label>
          <label>Notes for the courier (optional)<textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="Call before arriving" /></label>

          <h3 className="mt">Payment</h3>
          <div className="pay-option is-on">
            <span className="pay-radio"><Check size={14} /></span>
            <div>
              <b>Cash on delivery</b>
              <span>Pay the courier when the order arrives. {money(total)} total.</span>
            </div>
          </div>
          <p className="pay-note">Prefer Instapay or Vodafone Cash? Mention it in the notes and we will send the details on WhatsApp.</p>

          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-ink btn-block btn-lg" type="submit">
            Send order on WhatsApp — {money(total)}
          </button>
          <p className="co-fine">This opens WhatsApp with your order written out. Nothing is charged here.</p>
        </form>

        <aside className="co-summary">
          <h3>Order</h3>
          {cart.map((l) => {
            return (
              <div className="co-line" key={l.key}>
                <img src={l.image} alt="" />
                <div>
                  <b>{l.name}</b>
                  <span>{l.colourName} · {l.size} · ×{l.qty}</span>
                </div>
                <b>{money(l.price * l.qty)}</b>
              </div>
            )
          })}
          <div className="sum-row"><span>Subtotal</span><b>{money(subtotal)}</b></div>
          <div className="sum-row"><span>Shipping</span><b>{shipping === 0 ? 'Free' : money(shipping)}</b></div>
          <div className="sum-row total"><span>Total</span><b>{money(total)}</b></div>
          <p className="sum-note">{settings.shipping.deliveryWindow}</p>
        </aside>
      </div>
    </main>
  )
}

export function OrderDone() {
  const { orders, settings } = useStore()
  const last = orders[0]
  return (
    <main className="shop">
      <div className="order-done">
        <span className="done-badge"><Check size={26} /></span>
        <h1>Order sent</h1>
        <p>
          Your order is written out in WhatsApp — hit send there and we will confirm it within a few hours.
          {last && <> Order reference <b>{last.id}</b>.</>}
        </p>
        {last && (
          <div className="done-lines">
            {last.lines.map((l) => (
              <div key={l.key}><span>{l.name} · {l.colourName} · {l.size} ×{l.qty}</span><b>{money(l.price * l.qty)}</b></div>
            ))}
            <div className="done-total"><span>Total</span><b>{money(last.total)}</b></div>
          </div>
        )}
        <div className="done-actions">
          <Link to="/shop" className="btn btn-ink">Keep shopping</Link>
          <a href={'https://wa.me/' + settings.whatsapp} className="btn btn-ghost">Message the store</a>
        </div>
      </div>
    </main>
  )
}
