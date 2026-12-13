import { useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import type { Watch } from '../types/watch'
import { useCart } from '../context/useCart'
import { WatchImage } from './WatchImage'

interface WatchCardProps {
  watch: Watch
  index: number
  onQuickView: (watch: Watch) => void
}

const money = (amount: number) => `$${amount.toLocaleString('en-US')}`

export function WatchCard({ watch, index, onQuickView }: WatchCardProps) {
  const [variantIndex, setVariantIndex] = useState(0)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const variant = watch.variants[variantIndex]
  const price = watch.price + variant.priceAdjustment

  const handleAdd = () => {
    addItem(watch.id, variant.id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  const trackSpotlight = (event: ReactPointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <motion.article
      className="watch-card"
      onPointerMove={trackSpotlight}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07 }}
    >
      <div className="watch-card-image">
        <WatchImage src={variant.image} alt={`${watch.name} in ${variant.name}`} />
        <span className="card-category">{watch.category}</span>
        {watch.badge && <span className={`scarcity-badge ${watch.badge === 'ONLY 3 LEFT' ? 'scarcity-critical' : ''}`}>{watch.badge}</span>}
        <button className="quick-view-trigger" onClick={() => onQuickView(watch)} aria-label={`Quick view ${watch.name}`}>
          <span>Quick view</span><ArrowUpRight size={15} />
        </button>
      </div>
      <div className="watch-card-body">
        <div className="watch-card-title-row">
          <div>
            <p className="reference">{watch.referenceNumber}</p>
            <h3>{watch.name}</h3>
          </div>
          <span className="card-price">{money(price)}</span>
        </div>
        <p className="card-description">{watch.description}</p>
        <div className="swatch-row">
          <div className="swatches" aria-label="Select watch finish">
            {watch.variants.map((option, index) => (
              <button
                key={option.id}
                className={`swatch ${variantIndex === index ? 'selected' : ''}`}
                style={{ '--swatch': option.color } as CSSProperties}
                onClick={() => setVariantIndex(index)}
                aria-label={option.name}
                aria-pressed={variantIndex === index}
                title={option.name}
              />
            ))}
          </div>
          <span className="variant-name">{variant.name}</span>
        </div>
        <button className={`add-button ${added ? 'added' : ''}`} onClick={handleAdd}>
          {added ? <><Check size={15} /> Added to bag</> : <><Plus size={15} /> Add to bag</>}
        </button>
      </div>
    </motion.article>
  )
}
