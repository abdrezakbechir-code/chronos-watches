import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { watches } from './data/watches'
import type { Watch } from './types/watch'
import { CartProvider } from './context/CartContext'
import { useCart } from './context/useCart'
import { CartDrawer } from './components/CartDrawer'
import { QuickViewModal } from './components/QuickViewModal'
import { WatchCard } from './components/WatchCard'
import { WatchImage } from './components/WatchImage'
import './App.css'

const categories = ['All', 'Chronograph', 'Automatic', 'Diver', 'Minimalist'] as const
type CategoryFilter = typeof categories[number]
type SortOrder = 'Featured' | 'Price: Low to High' | 'Price: High to Low'
const money = (amount: number) => `$${amount.toLocaleString('en-US')}`
const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
}
const heroReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function AppContent() {
  const { itemCount } = useCart()
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [sortOrder, setSortOrder] = useState<SortOrder>('Featured')
  const [activeWatch, setActiveWatch] = useState<Watch | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [compareOne, setCompareOne] = useState(watches[0].id)
  const [compareTwo, setCompareTwo] = useState(watches[3].id)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const catalog = useMemo(() => {
    const filtered = watches.filter((watch) => {
      const matchesCategory = category === 'All' || watch.category === category
      const matchesSearch = `${watch.name} ${watch.category} ${watch.referenceNumber}`.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })
    if (sortOrder === 'Price: Low to High') filtered.sort((a, b) => a.price - b.price)
    if (sortOrder === 'Price: High to Low') filtered.sort((a, b) => b.price - a.price)
    if (sortOrder === 'Featured') filtered.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    return filtered
  }, [category, searchTerm, sortOrder])

  const watchOne = watches.find((watch) => watch.id === compareOne) ?? watches[0]
  const watchTwo = watches.find((watch) => watch.id === compareTwo) ?? watches[1]
  const closeSearch = () => {
    setSearchOpen(false)
    setSearchTerm('')
  }

  const navLinks = [
    { label: 'Collection', href: '#collection' },
    { label: 'Craftsmanship', href: '#craftsmanship' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Compare', href: '#compare' },
  ]

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="announcement"><span>COMPLIMENTARY INSURED GLOBAL DELIVERY</span><i /> <span>5-YEAR INTERNATIONAL WARRANTY</span></div>
        <nav className="navbar">
          <a className="brand" href="#top" aria-label="Chronos home">
            <span className="brand-mark"><span /></span>
            <span className="brand-name">CHRONOS<small>HOROLOGY</small></span>
          </a>
          <div className={`nav-links ${mobileNavOpen ? 'mobile-open' : ''}`}>
            {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMobileNavOpen(false)}>{link.label}</a>)}
          </div>
          <div className="nav-actions">
            <button className="icon-button search-action" onClick={() => setSearchOpen(true)} aria-label="Search collection"><Search size={18} /><span>Search</span></button>
            <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${itemCount} items`}>
              <ShoppingBag size={18} /><span className="bag-label">Bag</span><span className="bag-count">{itemCount}</span>
            </button>
          </div>
          <button className="mobile-menu icon-button" onClick={() => setMobileNavOpen((open) => !open)} aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}>{mobileNavOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-glow" />
          <motion.div className="hero-copy" variants={heroStagger} initial="hidden" animate="visible">
            <motion.p className="eyebrow hero-eyebrow" variants={heroReveal}>INDEPENDENT SWISS WATCHMAKING</motion.p>
            <motion.h1 variants={heroReveal}>ENGINEERED FOR<br />THOSE WHO<br />OWN EVERY<br /><span>SECOND.</span></motion.h1>
            <motion.p className="hero-description" variants={heroReveal}>Own the moment. The CHRONOS Sovereign Tourbillon pairs precision CH-01 engineering with 72 hours of uninterrupted power.</motion.p>
            <motion.div className="hero-actions" variants={heroReveal}>
              <a className="gold-button" href="#collection">Explore Collection <ArrowRight size={15} /></a>
              <button className="text-button" onClick={() => setActiveWatch(watches[0])}>Configure Edition <ArrowUpRight size={15} /></button>
            </motion.div>
            <motion.div className="hero-caption" variants={heroReveal}><span className="caption-line" /> GENEVA · SWITZERLAND · EST. 1888</motion.div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }}>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <motion.div className="hero-image-frame" animate={{ y: [0, -9, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
              <WatchImage src={watches[0].image} alt="CHRONOS Sovereign Tourbillon in brushed titanium" />
              <div className="hero-image-gradient" />
              <div className="hero-serial"><span>01</span> / 08</div>
              <div className="hero-product-label"><span>THE SOVEREIGN COLLECTION</span><strong>REF. CH-01 / 001</strong></div>
            </motion.div>
            <div className="hero-live-badge"><span className="live-dot" /><span>CALIBRE CH-01</span><i /> <span>IN STOCK</span><i /> <span>SHIPS IN 24H</span></div>
          </motion.div>
          <div className="hero-scroll"><ArrowDown size={14} /><span>SCROLL TO DISCOVER</span></div>
        </section>

        <section className="spec-ribbon" aria-label="Sovereign Tourbillon specifications">
          {[
            ['72H', 'Power reserve'],
            ['100M', 'Water resistance'],
            ['CH-01', 'Swiss automatic calibre'],
            ['GRADE 5', 'Titanium'],
          ].map(([value, label]) => <div className="ribbon-item" key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </section>

        <section className="kinetic-marquee" aria-label="Swiss automatic movement, Grade 5 titanium, sapphire crystal, five-year global warranty, insured express delivery">
          <div className="marquee-track" aria-hidden="true">
            <span>SWISS AUTOMATIC MOVEMENT <b>✦</b> GRADE 5 TITANIUM <b>✦</b> SAPPHIRE CRYSTAL <b>✦</b> 5-YEAR GLOBAL WARRANTY <b>✦</b> INSURED EXPRESS DELIVERY <b>✦</b></span>
            <span>SWISS AUTOMATIC MOVEMENT <b>✦</b> GRADE 5 TITANIUM <b>✦</b> SAPPHIRE CRYSTAL <b>✦</b> 5-YEAR GLOBAL WARRANTY <b>✦</b> INSURED EXPRESS DELIVERY <b>✦</b></span>
          </div>
        </section>

        <section className="collection-section section-wrap" id="collection">
          <div className="section-heading collection-heading">
            <div><p className="eyebrow">THE CHRONOS COLLECTION</p><h2>Built for <em>every second.</em></h2></div>
            <p className="section-intro">Eight precision-built references. Swiss automatic movements. Find the one built for your hours.</p>
          </div>
          <div className="catalog-controls">
            <div className="category-tabs" role="tablist" aria-label="Filter by watch category">
              {categories.map((item) => (
                <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>
                  {category === item && <motion.span layoutId="active-category" className="tab-indicator" />}{item}
                </button>
              ))}
            </div>
            <label className="sort-control"><span>SORT BY</span><select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)} aria-label="Sort watches"><option>Featured</option><option>Price: Low to High</option><option>Price: High to Low</option></select><ChevronDown size={13} /></label>
          </div>
          <div className="catalog-meta"><span>{catalog.length.toString().padStart(2, '0')} TIMEPIECES</span><span>HAND-FINISHED IN GENEVA</span></div>
          <div className="watch-grid">
            <AnimatePresence mode="popLayout">
              {catalog.map((watch, index) => <WatchCard key={watch.id} watch={watch} index={index} onQuickView={setActiveWatch} />)}
            </AnimatePresence>
          </div>
          {catalog.length === 0 && <div className="no-results"><Compass size={23} /><p>No timepieces found. Try another search or category.</p></div>}
        </section>

        <section className="editorial-section" id="craftsmanship">
          <div className="editorial-image">
            <WatchImage src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1400&q=85" alt="Watchmaker's tools and precision horology craftsmanship" />
            <div className="editorial-image-caption">ATELIER CHRONOS · GENEVA</div>
          </div>
          <div className="editorial-copy">
            <p className="eyebrow">THE ART OF THE UNSEEN</p>
            <h2>Precision is a<br /><em>state of mind.</em></h2>
            <p>Built in Geneva. Tested beyond the expected. Every detail earns its place—and every calibre earns your trust.</p>
            <a href="#heritage" className="underlined-link">Discover our craft <ArrowUpRight size={15} /></a>
            <div className="editorial-signature"><span className="signature-rule" /> Founded in Geneva, 1888</div>
          </div>
        </section>

        <section className="craft-grid section-wrap">
          <div className="craft-heading"><p className="eyebrow">THE CHRONOS STANDARD</p><h2>Precision in<br /><em>every detail.</em></h2></div>
          {[
            { number: '01', title: 'Swiss calibre precision', body: 'Hand-assembled in Geneva. Tested in five positions. Accuracy you can count on, hour after hour.' },
            { number: '02', title: 'Sapphire, without compromise', body: 'Anti-reflective sapphire on both sides. Crystal-clear visibility, engineered for daily wear.' },
            { number: '03', title: 'Care that carries forward', body: 'Five-year global warranty. Insured express delivery. Lifetime service from our atelier.' },
          ].map((item) => <article className="craft-card" key={item.number}><span className="craft-number">{item.number}</span><div className="craft-icon"><span /></div><h3>{item.title}</h3><p>{item.body}</p><span className="craft-rule" /></article>)}
        </section>

        <section className="heritage-section" id="heritage">
          <div className="heritage-inner">
            <div className="heritage-mark"><span className="brand-mark large-mark"><span /></span><span>EST. MDCCCLXXXVIII</span></div>
            <p className="eyebrow">A LEGACY, STILL IN MOTION</p>
            <h2>Swiss made.<br /><em>Never standing still.</em></h2>
            <p className="heritage-copy">Since 1888, we have pushed Swiss engineering forward—building timepieces you wear hard and keep for life.</p>
            <a className="text-button heritage-link" href="#collection">Explore the house <ArrowRight size={15} /></a>
            <span className="heritage-year">GENEVA · 1888</span>
          </div>
        </section>

        <section className="compare-section section-wrap" id="compare">
          <div className="section-heading compare-heading">
            <div><p className="eyebrow">A CLOSER LOOK</p><h2>Find your <em>timepiece.</em></h2></div>
            <p className="section-intro">Compare specs side by side. Find the timepiece built to move with you.</p>
          </div>
          <div className="compare-matrix">
            <div className="compare-row compare-selectors">
              <div className="compare-label">SELECT A TIMEPIECE</div>
              {[{ value: compareOne, setter: setCompareOne }, { value: compareTwo, setter: setCompareTwo }].map((selection, index) => (
                <label key={index} className="compare-watch-select">
                  <select value={selection.value} onChange={(event) => selection.setter(event.target.value)} aria-label={`Select timepiece ${index + 1}`}>
                    {watches.map((watch) => <option value={watch.id} key={watch.id}>{watch.name}</option>)}
                  </select><ChevronDown size={15} />
                </label>
              ))}
            </div>
            <div className="compare-product-row">
              <div className="compare-label">THE DETAILS</div>
              {[watchOne, watchTwo].map((watch) => <div className="compare-product" key={watch.id}><div className="compare-product-image"><WatchImage src={watch.image} alt={watch.name} /></div><div><span className="reference">{watch.referenceNumber}</span><h3>{watch.name}</h3></div></div>)}
            </div>
            {[
              ['Price', money(watchOne.price), money(watchTwo.price)],
              ['Movement', watchOne.specs.movement, watchTwo.specs.movement],
              ['Case size', watchOne.specs.caseDiameter, watchTwo.specs.caseDiameter],
              ['Water resistance', watchOne.specs.waterResistance, watchTwo.specs.waterResistance],
              ['Power reserve', watchOne.specs.powerReserve, watchTwo.specs.powerReserve],
            ].map(([label, first, second]) => <div className="compare-row" key={label}><div className="compare-label">{label}</div><div className="compare-value">{first}</div><div className="compare-value">{second}</div></div>)}
          </div>
        </section>

        <section className="newsletter-section">
          <div className="newsletter-content">
            <p className="eyebrow">A NOTE FROM THE ATELIER</p>
            <h2>Stay ahead of<br /><em>every second.</em></h2>
            <p>First access to new releases, limited runs, and the engineering behind every CHRONOS.</p>
            {subscribed ? <div className="subscribed-message"><Check size={17} /> You are on the list. We look forward to writing.</div> : (
              <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setSubscribed(true) }}>
                <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
                <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
                <button type="submit" aria-label="Subscribe to newsletter"><ArrowRight size={18} /></button>
              </form>
            )}
            <span className="newsletter-privacy">A considered note, never noise. Unsubscribe at any time.</span>
          </div>
          <div className="newsletter-decoration"><div className="dial"><span className="dial-center" /><span className="dial-hand hand-hour" /><span className="dial-hand hand-minute" />{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ transform: `rotate(${index * 30}deg)` }} />)}</div></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="brand" href="#top"><span className="brand-mark"><span /></span><span className="brand-name">CHRONOS<small>HOROLOGY</small></span></a>
            <p>Swiss precision.<br />Built for your every second.</p>
            <span className="footer-location">GENEVA · SWITZERLAND</span>
          </div>
          <div className="footer-column"><span className="footer-heading">EXPLORE</span><a href="#collection">Collection</a><a href="#craftsmanship">Craftsmanship</a><a href="#heritage">Our heritage</a><a href="#compare">Compare models</a></div>
          <div className="footer-column"><span className="footer-heading">CLIENT CARE</span><a href="#heritage">Contact the atelier</a><a href="#craftsmanship">Shipping & returns</a><a href="#craftsmanship">Warranty & service</a><a href="#craftsmanship">Care guide</a></div>
          <div className="footer-note"><span className="footer-heading">AN INVITATION</span><p>Book a private consultation. Get a direct answer from the CHRONOS atelier.</p><a className="underlined-link" href="mailto:atelier@chronos.example">Get in touch <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 CHRONOS Horology</span><span>INDEPENDENTLY MADE · GENERATIONALLY MINDED</span><a href="#top">Back to top ↑</a></div>
      </footer>

      <AnimatePresence>
        {searchOpen && (
          <motion.div className="overlay search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) closeSearch() }}>
            <motion.section className="search-panel" role="dialog" aria-modal="true" aria-label="Search the collection" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              <div className="search-panel-top"><span className="eyebrow">DISCOVER CHRONOS</span><button className="icon-button" onClick={closeSearch} aria-label="Close search"><X size={18} /></button></div>
              <div className="search-input-wrap"><Search size={19} /><input autoFocus placeholder="Search by name, reference or style" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /><span>ESC</span></div>
              <div className="search-results">
                <span className="footer-heading">{searchTerm ? `${catalog.length} MATCHING TIMEPIECES` : 'POPULAR IN THE COLLECTION'}</span>
                {(searchTerm ? catalog : watches.slice(0, 3)).map((watch) => <button key={watch.id} className="search-result" onClick={() => { setActiveWatch(watch); closeSearch() }}><span>{watch.name}<small>{watch.category} · {watch.referenceNumber}</small></span><span>{money(watch.price)} <ArrowUpRight size={14} /></span></button>)}
                {searchTerm && catalog.length === 0 && <p className="search-empty">No timepieces found. Try “Automatic” or “Diver”.</p>}
              </div>
              <a className="search-all-link" href="#collection" onClick={closeSearch}>View the complete collection <ArrowRight size={14} /></a>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
      <QuickViewModal key={activeWatch?.id ?? 'closed'} watch={activeWatch} onClose={() => setActiveWatch(null)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

export default function App() {
  return <CartProvider><AppContent /></CartProvider>
}
