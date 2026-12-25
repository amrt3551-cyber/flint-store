import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { money } from '../config'
import { ProductGrid } from '../components/parts'
import { ArrowLink, SectionHead } from '../components/chrome'
import { Reveal } from '../components/Reveal'
import { Arrow, Spark, Truck, Ruler, WhatsApp } from '../components/Icons'
import { imgSrcSet } from '../lib/img'

export function Home() {
  const { products, settings } = useStore()
  const featured = products.filter((p) => p.featured).slice(0, 4)
  const hero = products.find((p) => p.slug === 'core-hoodie') ?? products[0]
  const [heroColour, setHeroColour] = useState(0)
  const story = products.find((p) => p.slug === 'harrington-jacket') ?? products[0]
  const [storyColour, setStoryColour] = useState(0)

  const hoodie = products.find((p) => p.slug === 'studio-hoodie')
  const denim = products.find((p) => p.slug === 'wide-leg-denim')

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Spark size={14} /> Winter 26 — heavyweight essentials</span>
          <h1>
            Built heavy.<br />
            <span className="thin">Worn light.</span>
          </h1>
          <p className="hero-sub">
            480 to 520 GSM fleece, rigid 13.5 oz denim and harrington twill. Cut in Cairo, made to be
            worn until it fades in all the right places.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-ink">Shop the drop <Arrow size={16} /></Link>
            <Link to="/lookbook" className="btn btn-ghost">See the lookbook</Link>
          </div>
          <div className="hero-facts">
            <div><b>{products.length}</b><span>Pieces</span></div>
            <div><b>{products.reduce((n, p) => n + p.colours.length, 0)}</b><span>Colourways</span></div>
            <div><b>480</b><span>GSM fleece</span></div>
          </div>
        </div>
        <div className="hero-media">
          <img src={hero.colours[heroColour].images[0]} srcSet={imgSrcSet(hero.colours[heroColour].images[0])} sizes="(max-width: 1080px) 92vw, 46vw" alt={hero.name} />
          <div className="hero-panel">
            <div>
              <b>{hero.name}</b>
              <span>{hero.colours[heroColour].name}</span>
            </div>
            <div className="hero-dots">
              {hero.colours.map((c, i) => (
                <button
                  key={c.slug}
                  className={`dot ${i === heroColour ? 'is-on' : ''}`}
                  style={{ background: c.hex }}
                  aria-label={c.name}
                  onClick={() => setHeroColour(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="marquee">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div className="marquee-set" key={k} aria-hidden={k === 1}>
              <span>480 GSM fleece</span><i>✳</i><span>Rigid 13.5 oz denim</span><i>✳</i>
              <span>Made in Egypt</span><i>✳</i><span>Cash on delivery</span><i>✳</i>
              <span>Free shipping over 2,500 EGP</span><i>✳</i>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal>
          <SectionHead
            eyebrow="Just landed"
            title="New arrivals"
            action={<ArrowLink to="/shop">All {products.length} pieces</ArrowLink>}
          />
        </Reveal>
        <Reveal delay={80}>
          <ProductGrid items={featured} />
        </Reveal>
      </section>

      <section className="section">
        <Reveal>
          <SectionHead eyebrow="Categories" title="Shop by category" />
        </Reveal>
        <div className="cat-grid">
          {[
            { label: 'Hoodies', note: '400–520 GSM', to: '/shop?category=hoodies', img: hoodie?.colours[1].images[0] },
            { label: 'Jeans', note: 'Rigid denim', to: '/shop?category=jeans', img: denim?.colours[0].images[0] },
            { label: 'Jackets', note: 'Harrington twill', to: '/shop?category=jackets', img: story.colours[1].images[0] },
          ].map((c, i) => (
            <Reveal key={c.label} delay={i * 90}>
              <Link to={c.to} className="cat-tile">
                <img src={c.img} srcSet={imgSrcSet(c.img)} sizes="(max-width: 760px) 92vw, 30vw" alt={c.label} loading="lazy" />
                <div className="cat-meta">
                  <div>
                    <b>{c.label}</b>
                    <span>{c.note}</span>
                  </div>
                  <span className="cat-arrow"><Arrow size={16} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section colour-story">
        <div className="cs-media">
          <img key={storyColour} src={story.colours[storyColour].images[0]} srcSet={imgSrcSet(story.colours[storyColour].images[0])} sizes="(max-width: 1080px) 92vw, 44vw" alt={story.name} className="fade-in" />
        </div>
        <div className="cs-copy">
          <span className="eyebrow">The colour switcher</span>
          <h2>Six colourways.<br />One shape.</h2>
          <p>
            Every piece is photographed in every colourway on the same model, in the same light, against the
            same wall. Pick a colour and the photo changes with it — not just the swatch.
          </p>
          <div className="cs-colours">
            {story.colours.map((c, i) => (
              <button
                key={c.slug}
                className={`cs-colour ${i === storyColour ? 'is-on' : ''}`}
                onClick={() => setStoryColour(i)}
              >
                <span className="dot" style={{ background: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>
          <Link to={'/product/' + story.slug} className="btn btn-ink">See the {story.name} <Arrow size={16} /></Link>
        </div>
      </section>

      <section className="section look-strip">
        <Reveal>
          <SectionHead eyebrow="Lookbook" title="Worn together" action={<ArrowLink to="/lookbook">Open lookbook</ArrowLink>} />
        </Reveal>
        <div className="look-grid">
          {[
            { img: products.find((p) => p.slug === 'washed-hoodie')?.colours[2].images[0], tag: 'Look 01 — Washed fleece' },
            { img: products.find((p) => p.slug === 'wide-leg-denim')?.colours[1].images[0], tag: 'Look 02 — Rigid denim' },
            { img: products.find((p) => p.slug === 'harrington-jacket')?.colours[3].images[0], tag: 'Look 03 — Harrington' },
          ].map((l, i) => (
            <Reveal key={l.tag} delay={i * 80}>
              <figure className="look-tile">
                <img src={l.img} srcSet={imgSrcSet(l.img)} sizes="(max-width: 760px) 92vw, 30vw" alt={l.tag} loading="lazy" />
                <figcaption>{l.tag}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section story">
        <div className="story-copy">
          <span className="eyebrow">The studio</span>
          <h2>Weight first.</h2>
          <p>
            FLINT started with one argument: a hoodie should feel like something. So we buy fleece by the
            gram, not by the metre — 480 GSM for the Core, 520 for the Studio box — and we wash every piece
            before it leaves the workshop, so the fit you try on is the fit you keep.
          </p>
          <p>
            Nine pieces, no seasonal noise. When a colour sells out we cut it again. When a seam fails we fix
            it, free, for two years.
          </p>
          <div className="story-points">
            <div><Truck size={18} /><span>Free shipping over {money(settings.shipping.freeOver)}</span></div>
            <div><Ruler size={18} /><span>True-to-size measurements on every page</span></div>
            <div><WhatsApp size={18} /><span>Order on WhatsApp, pay on delivery</span></div>
          </div>
        </div>
        <div className="story-media">
          <img src={products.find((p) => p.slug === 'loopback-hoodie')?.colours[0].images[0]} srcSet={imgSrcSet(products.find((p) => p.slug === 'loopback-hoodie')?.colours[0].images[0] ?? '')} sizes="(max-width: 1080px) 92vw, 44vw" alt="FLINT studio" loading="lazy" />
        </div>
      </section>

      <section className="newsletter">
        <div>
          <span className="eyebrow">Restocks &amp; drops</span>
          <h2>Get the next colourway first.</h2>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="news-form">
          <input type="email" placeholder="you@email.com" aria-label="Email" required />
          <button className="btn btn-ink">Notify me</button>
        </form>
      </section>
    </main>
  )
}
