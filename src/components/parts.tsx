import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { money } from '../config'
import { useStore } from '../lib/store'
import { ProductCard } from './ProductCard'
import { Close, Heart, Minus, Plus } from './Icons'
import { SizeGuideModal } from './chrome'
import { imgSrcSet } from '../lib/img'

export function ProductGrid({ items }: { items: Product[] }) {
  const [quick, setQuick] = useState<Product | null>(null)
  return (
    <>
      <div className="grid-products">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} onQuickView={setQuick} />
        ))}
      </div>
      {quick && <QuickView product={quick} onClose={() => setQuick(null)} />}
    </>
  )
}

export function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const { add, wishlist, toggleWish, notify } = useStore()
  const [ci, setCi] = useState(0)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [guide, setGuide] = useState(false)
  const colour = product.colours[ci]

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const addToBag = () => {
    if (!size) { notify('Pick a size first'); return }
    add({
      productId: product.id, slug: product.slug, name: product.name,
      colour: colour.slug, colourName: colour.name, size, price: product.price,
      image: colour.images[0], qty,
    })
    onClose()
  }

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal quick-modal" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" aria-label="Close" onClick={onClose}><Close size={20} /></button>
        <div className="quick-grid">
          <div className="quick-media">
            <img src={colour.images[0]} srcSet={imgSrcSet(colour.images[0])} sizes="(max-width: 760px) 92vw, 460px" alt={product.name} />
            <span className="quick-count">{ci + 1} / {product.colours.length} colours</span>
          </div>
          <div className="quick-body">
            <span className="eyebrow">{product.fit}</span>
            <h3>{product.name}</h3>
            <div className="quick-price">
              {product.compareAt && <s>{money(product.compareAt)}</s>}
              {money(product.price)}
            </div>
            <p className="quick-blurb">{product.blurb}</p>
            <div className="swatch-block">
              <span className="label">Colour — <b>{colour.name}</b></span>
              <div className="swatches">
                {product.colours.map((c, i) => (
                  <button
                    key={c.slug}
                    className={`swatch ${i === ci ? 'is-on' : ''}`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => setCi(i)}
                  />
                ))}
              </div>
            </div>
            <div className="swatch-block">
              <span className="label">Size <button className="link-quiet" onClick={() => setGuide(true)}>Size guide</button></span>
              <div className="sizes">
                {product.sizes.map((s) => (
                  <button key={s} className={`size ${size === s ? 'is-on' : ''}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>
            <div className="quick-actions">
              <div className="stepper">
                <button aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
                <span>{qty}</span>
                <button aria-label="More" onClick={() => setQty(Math.min(9, qty + 1))}><Plus size={14} /></button>
              </div>
              <button className="btn btn-ink grow" onClick={addToBag}>Add to bag</button>
              <button className={`icon-pill ${wishlist.includes(product.id) ? 'is-on' : ''}`} aria-label="Wishlist" onClick={() => toggleWish(product.id)}>
                <Heart size={17} />
              </button>
            </div>
            <Link to={'/product/' + product.slug} className="arrow-link" onClick={onClose}>Full product page</Link>
          </div>
        </div>
      </div>
      <SizeGuideModal open={guide} onClose={() => setGuide(false)} />
    </div>
  )
}
