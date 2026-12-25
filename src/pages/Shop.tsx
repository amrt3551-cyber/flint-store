import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useStore } from '../lib/store'
import { money } from '../config'
import { categories } from '../data/products'
import { ProductGrid } from '../components/parts'
import { ArrowLink, SectionHead, SizeGuideModal } from '../components/chrome'
import { Arrow, Check, Close, Heart, Minus, Plus, Ruler } from '../components/Icons'
import { Reveal } from '../components/Reveal'
import { imgSrcSet, small } from '../lib/img'

const SORTS = [
  { key: 'featured', label: 'Featured' },
  { key: 'new', label: 'Newest' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
]

export function Shop() {
  const { products } = useStore()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [cat, setCat] = useState(params.get('category') ?? 'all')
  const [sizes, setSizes] = useState<string[]>([])
  const [colours, setColours] = useState<string[]>([])
  const [maxPrice, setMaxPrice] = useState(2600)
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const chipsRef = useRef<HTMLDivElement>(null)
  const [chipsMore, setChipsMore] = useState(false)

  useEffect(() => {
    const el = chipsRef.current
    if (!el) return
    const check = () => setChipsMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 2)
    check()
    el.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null
    ro?.observe(el)
    return () => { el.removeEventListener('scroll', check); window.removeEventListener('resize', check); ro?.disconnect() }
  }, [])

  useEffect(() => { setCat(params.get('category') ?? 'all'); setQ(params.get('q') ?? '') }, [params])

  const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes)))
  const allColours = Array.from(new Set(products.flatMap((p) => p.colours.map((c) => c.name)))).sort()

  const list = useMemo(() => {
    let out = products.slice()
    if (cat !== 'all') out = out.filter((p) => p.category === cat)
    if (q.trim()) {
      const needle = q.toLowerCase()
      out = out.filter((p) => (p.name + ' ' + p.blurb + ' ' + p.fabric + ' ' + p.colours.map((c) => c.name).join(' ')).toLowerCase().includes(needle))
    }
    if (sizes.length) out = out.filter((p) => p.sizes.some((s) => sizes.includes(s)))
    if (colours.length) out = out.filter((p) => p.colours.some((c) => colours.includes(c.name)))
    out = out.filter((p) => p.price <= maxPrice)
    if (sort === 'price-asc') out.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') out.sort((a, b) => b.price - a.price)
    if (sort === 'new') out.sort((a, b) => Number(b.badge === 'New') - Number(a.badge === 'New'))
    return out
  }, [products, cat, q, sizes, colours, maxPrice, sort])

  const toggle = (arr: string[], v: string, set: (v: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  const activeCount = (cat !== 'all' ? 1 : 0) + sizes.length + colours.length + (maxPrice < 2600 ? 1 : 0) + (q ? 1 : 0)

  const reset = () => { setCat('all'); setSizes([]); setColours([]); setMaxPrice(2600); setQ(''); setParams({}) }

  return (
    <main className="shop">
      <header className="page-head">
        <span className="eyebrow">{list.length} pieces</span>
        <h1>{cat === 'all' ? 'Everything' : categories.find((c) => c.slug === cat)?.name}</h1>
        <p>Heavyweight fleece, rigid denim and harrington twill. Every colourway photographed on the same model.</p>
      </header>

      <div className="shop-bar">
        <div className={`chips ${chipsMore ? 'is-more' : ''}`} ref={chipsRef}>
          <button className={`chip ${cat === 'all' ? 'is-on' : ''}`} onClick={() => { setCat('all'); setParams({}) }}>All</button>
          {categories.map((c) => (
            <button key={c.slug} className={`chip ${cat === c.slug ? 'is-on' : ''}`} onClick={() => { setCat(c.slug); setParams({ category: c.slug }) }}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="shop-tools">
          <input className="shop-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search this drop" />
          <button className="btn btn-ghost btn-sm only-mobile" onClick={() => setFiltersOpen(true)}>
            Filters {activeCount > 0 && <b>({activeCount})</b>}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>
      </div>

      <div className="shop-body">
        <aside className={`filters ${filtersOpen ? 'is-open' : ''}`}>
          <div className="filters-head only-mobile">
            <h3>Filters</h3>
            <button className="icon-btn" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><Close size={20} /></button>
          </div>
          <div className="filter">
            <h4>Size</h4>
            <div className="size-row">
              {allSizes.map((s) => (
                <button key={s} className={`size ${sizes.includes(s) ? 'is-on' : ''}`} onClick={() => toggle(sizes, s, setSizes)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="filter">
            <h4>Colour</h4>
            <div className="colour-list">
              {allColours.map((c) => (
                <button key={c} className={`colour-row ${colours.includes(c) ? 'is-on' : ''}`} onClick={() => toggle(colours, c, setColours)}>
                  <span>{c}</span>
                  {colours.includes(c) && <Check size={14} />}
                </button>
              ))}
            </div>
          </div>
          <div className="filter">
            <h4>Max price</h4>
            <input type="range" min={1000} max={2600} step={50} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
            <div className="range-val">Up to {money(maxPrice)}</div>
          </div>
          <div className="filter">
            <h4>Fit notes</h4>
            <p className="filter-note">Hoodies run true to size. Size down in the Studio Box Hoodie for a closer fit.</p>
          </div>
          <button className="btn btn-ghost btn-block only-mobile" onClick={() => setFiltersOpen(false)}>Show {list.length} pieces</button>
          {activeCount > 0 && <button className="link-quiet reset" onClick={reset}>Clear all filters</button>}
        </aside>

        <div className="shop-results">
          {activeCount > 0 && (
            <div className="active-chips">
              {cat !== 'all' && <button className="chip chip-sm" onClick={() => { setCat('all'); setParams({}) }}>{categories.find((c) => c.slug === cat)?.name} <Close size={12} /></button>}
              {sizes.map((s) => <button key={s} className="chip chip-sm" onClick={() => toggle(sizes, s, setSizes)}>Size {s} <Close size={12} /></button>)}
              {colours.map((c) => <button key={c} className="chip chip-sm" onClick={() => toggle(colours, c, setColours)}>{c} <Close size={12} /></button>)}
              {q && <button className="chip chip-sm" onClick={() => setQ('')}>“{q}” <Close size={12} /></button>}
              {maxPrice < 2600 && <button className="chip chip-sm" onClick={() => setMaxPrice(2600)}>Under {money(maxPrice)} <Close size={12} /></button>}
            </div>
          )}
          {list.length === 0 ? (
            <div className="empty">
              <h3>Nothing matches those filters.</h3>
              <p>Try clearing a filter — the drop is small on purpose.</p>
              <button className="btn btn-ink" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <ProductGrid items={list} />
          )}
        </div>
      </div>
    </main>
  )
}

export function ProductPage() {
  const { slug } = useParams()
  const { products, add, wishlist, toggleWish, notify } = useStore()
  const product = products.find((p) => p.slug === slug)
  const [ci, setCi] = useState(0)
  const [img, setImg] = useState(0)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [guide, setGuide] = useState(false)
  const [open, setOpen] = useState<string | null>('fabric')

  useEffect(() => { setCi(0); setImg(0); setSize(''); setQty(1) }, [slug])

  if (!product) return <main className="empty"><h3>Product not found.</h3><Link className="btn btn-ink" to="/shop">Back to shop</Link></main>

  const colour = product.colours[ci]
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)
  const wished = wishlist.includes(product.id)
  const low = product.stock[size] === 0

  const addToBag = () => {
    if (!size) { notify('Pick a size first'); return }
    add({
      productId: product.id, slug: product.slug, name: product.name,
      colour: colour.slug, colourName: colour.name, size, price: product.price,
      image: colour.images[0], qty,
    })
  }

  return (
    <main className="product">
      <nav className="crumbs">
        <Link to="/shop">Shop</Link> <span>/</span> <Link to={'/shop?category=' + product.category}>{product.category}</Link> <span>/</span> <b>{product.name}</b>
      </nav>
      <div className="product-grid">
        <div className="gallery">
          <div className="gallery-main">
            <img key={colour.images[img]} src={colour.images[img]} srcSet={imgSrcSet(colour.images[img])} sizes="(max-width: 1080px) 92vw, 46vw" alt={product.name + ' in ' + colour.name} className="fade-in" />
            {product.badge && <span className="card-badge">{product.badge}</span>}
          </div>
          <div className="gallery-thumbs">
            {colour.images.map((src, i) => (
              <button key={src} className={img === i ? 'is-on' : ''} onClick={() => setImg(i)}>
                <img src={small(src)} alt="" />
              </button>
            ))}
            {product.colours.filter((_, i) => i !== ci).slice(0, 2).map((c) => (
              <button key={c.slug} onClick={() => { setCi(product.colours.findIndex((x) => x.slug === c.slug)); setImg(0) }}>
                <img src={small(c.images[0])} alt={c.name} />
              </button>
            ))}
          </div>
        </div>

        <div className="buy">
          <span className="eyebrow">{product.fit}</span>
          <h1>{product.name}</h1>
          <div className="buy-price">
            {product.compareAt && <s>{money(product.compareAt)}</s>}
            <b>{money(product.price)}</b>
            {product.compareAt && <em>Save {money(product.compareAt - product.price)}</em>}
          </div>
          <p className="buy-blurb">{product.blurb}</p>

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
                  onClick={() => { setCi(i); setImg(0) }}
                />
              ))}
            </div>
            <div className="swatch-names">
              {product.colours.map((c, i) => (
                <button key={c.slug} className={i === ci ? 'is-on' : ''} onClick={() => { setCi(i); setImg(0) }}>{c.name}</button>
              ))}
            </div>
          </div>

          <div className="swatch-block">
            <span className="label">
              Size <button className="link-quiet" onClick={() => setGuide(true)}><Ruler size={13} /> Size guide</button>
            </span>
            <div className="sizes">
              {product.sizes.map((s) => (
                <button key={s} className={`size ${size === s ? 'is-on' : ''} ${product.stock[s] === 0 ? 'is-out' : ''}`} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
            {size && low && <p className="stock-note">Size {size} is out of stock — pick another size or message us on WhatsApp.</p>}
          </div>

          <div className="buy-actions">
            <div className="stepper">
              <button aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
              <span>{qty}</span>
              <button aria-label="More" onClick={() => setQty(Math.min(9, qty + 1))}><Plus size={14} /></button>
            </div>
            <button className="btn btn-ink grow" onClick={addToBag}>Add to bag — {money(product.price * qty)}</button>
            <button className={`icon-pill ${wished ? 'is-on' : ''}`} aria-label="Wishlist" onClick={() => toggleWish(product.id)}><Heart size={18} /></button>
          </div>

          <div className="buy-notes">
            <span><Check size={14} /> Cash on delivery</span>
            <span><Check size={14} /> Free shipping over {money(2500)}</span>
            <span><Check size={14} /> 14-day exchange</span>
          </div>

          <div className="accordions">
            {[
              { key: 'fabric', title: 'Fabric & care', body: (<><p>{product.fabric}</p><ul>{product.details.map((d) => <li key={d}>{d}</li>)}</ul><p className="muted">Wash cold, inside out, with like colours. Do not tumble dry.</p></>) },
              { key: 'fit', title: 'Fit & sizing', body: (<><p>{product.fit}. {product.model}</p><p className="muted">Measurements for every size are in the size guide, taken flat across the garment.</p></>) },
              { key: 'ship', title: 'Shipping & returns', body: (<><p>2–4 working days inside Cairo and Giza, 3–6 elsewhere in Egypt. Cash on delivery.</p><p className="muted">14 days for an exchange or refund, unworn with tags. Message us on WhatsApp to start one.</p></>) },
            ].map((a) => (
              <div className={`acc ${open === a.key ? 'is-open' : ''}`} key={a.key}>
                <button onClick={() => setOpen(open === a.key ? null : a.key)}>
                  {a.title} <Plus size={16} />
                </button>
                {open === a.key && <div className="acc-body">{a.body}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <SectionHead eyebrow="Pairs with" title="Complete the fit" action={<ArrowLink to="/shop">Shop all</ArrowLink>} />
          <ProductGrid items={related} />
        </section>
      )}
      <SizeGuideModal open={guide} onClose={() => setGuide(false)} />
    </main>
  )
}

export function Wishlist() {
  const { products, wishlist } = useStore()
  const items = products.filter((p) => wishlist.includes(p.id))
  return (
    <main className="shop">
      <header className="page-head">
        <span className="eyebrow">Saved</span>
        <h1>Your wishlist</h1>
        <p>{items.length === 0 ? 'Nothing saved yet. Tap the heart on any piece.' : 'Everything you have saved, in one place.'}</p>
      </header>
      {items.length === 0 ? (
        <div className="empty">
          <Link className="btn btn-ink" to="/shop">Shop the drop <Arrow size={16} /></Link>
        </div>
      ) : (
        <ProductGrid items={items} />
      )}
    </main>
  )
}

export function Lookbook() {
  const { products } = useStore()
  const pick = (slug: string, c = 0) => products.find((p) => p.slug === slug)?.colours[c]?.images[0] ?? ''
  const shots = [
    { img: pick('studio-hoodie', 2), title: 'Look 01', copy: 'Studio Box Hoodie in Forest with the Wide Leg Denim.' },
    { img: pick('wide-leg-denim', 1), title: 'Look 02', copy: 'Rigid 13.5 oz denim, high rise, 24 cm hem.' },
    { img: pick('harrington-jacket', 3), title: 'Look 03', copy: 'Harrington in Green over the Washed Hoodie.' },
    { img: pick('washed-hoodie', 2), title: 'Look 04', copy: 'Garment-dyed violet, washed twice before it ships.' },
    { img: pick('core-hoodie', 0), title: 'Look 05', copy: 'The 480 GSM Core in Cocoa.' },
    { img: pick('harrington-jacket', 0), title: 'Look 06', copy: 'Harrington in Black, worn open.' },
  ]
  return (
    <main className="shop">
      <header className="page-head">
        <span className="eyebrow">Winter 26</span>
        <h1>Lookbook</h1>
        <p>Six looks, shot on one model against one wall, in natural light. Nothing retouched beyond the crop.</p>
      </header>
      <div className="lookbook">
        {shots.map((s, i) => (
          <Reveal key={s.title} delay={i * 60}>
            <figure className={`lb ${i % 3 === 1 ? 'tall' : ''}`}>
              <img src={s.img} srcSet={imgSrcSet(s.img)} sizes="(max-width: 760px) 92vw, 40vw" alt={s.title} loading="lazy" />
              <figcaption>
                <b>{s.title}</b>
                <span>{s.copy}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </main>
  )
}
