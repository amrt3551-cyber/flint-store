import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { money } from '../config'
import { useStore } from '../lib/store'
import { Heart, Plus } from './Icons'
import { small } from '../lib/img'

export function ProductCard({ product, onQuickView }: { product: Product; onQuickView?: (p: Product) => void }) {
  const [colourIdx, setColourIdx] = useState(0)
  const { wishlist, toggleWish } = useStore()
  const colour = product.colours[colourIdx]
  const wished = wishlist.includes(product.id)
  const image = colour.images[0]

  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/product/${product.slug}`} aria-label={product.name}>
          <img src={small(image)} alt={`${product.name} in ${colour.name}`} loading="lazy" />
        </Link>
        {product.badge && <span className="card-badge">{product.badge}</span>}
        <button
          className={`card-wish ${wished ? 'is-on' : ''}`}
          aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
          onClick={() => toggleWish(product.id)}
        >
          <Heart size={16} />
        </button>
        <div className="card-actions">
          <button className="btn btn-sm btn-ink" onClick={() => onQuickView?.(product)}>
            Quick view
          </button>
          <button className="icon-pill" aria-label="View product" onClick={() => onQuickView?.(product)}>
            <Plus size={16} />
          </button>
        </div>
      </div>
      <div className="card-body">
        <div className="card-row">
          <Link to={`/product/${product.slug}`} className="card-name">
            {product.name}
          </Link>
          <span className="card-price">
            {product.compareAt && <s>{money(product.compareAt)}</s>}
            {money(product.price)}
          </span>
        </div>
        <div className="card-meta">
          <span className="card-colour">{colour.name}</span>
          <span className="card-dots">
            {product.colours.map((c, i) => (
              <button
                key={c.slug}
                className={`dot ${i === colourIdx ? 'is-on' : ''}`}
                style={{ background: c.hex }}
                aria-label={c.name}
                onMouseEnter={() => setColourIdx(i)}
                onFocus={() => setColourIdx(i)}
                onClick={() => setColourIdx(i)}
              />
            ))}
          </span>
        </div>
      </div>
    </article>
  )
}
