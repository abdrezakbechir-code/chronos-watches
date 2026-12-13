import { useState } from 'react'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, X } from 'lucide-react'
import type { Watch } from '../types/watch'
import { useCart } from '../context/useCart'
import { WatchImage } from './WatchImage'

interface QuickViewModalProps {
  watch: Watch | null
  onClose: () => void
}

const money = (amount: number) => `$${amount.toLocaleString('en-US')}`

export function QuickViewModal({ watch, onClose }: QuickViewModalProps) {
  const [variantIndex, setVariantIndex] = useState(0)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  return (
    <AnimatePresence>
      {watch && (
        <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}>
          <motion.section className="quick-modal" role="dialog" aria-modal="true" aria-label={`${watch.name} details`} initial={{ opacity: 0, y: 22, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.25 }}>
            <button className="icon-button modal-close" onClick={onClose} aria-label="Close quick view"><X size={18} /></button>
            <div className="quick-modal-image"><WatchImage src={watch.variants[variantIndex].image} alt={watch.name} /></div>
            <div className="quick-modal-content">
              <p className="eyebrow">{watch.referenceNumber} <span>·</span> {watch.category}</p>
              <h2>{watch.name}</h2>
              <p className="quick-description">{watch.description}</p>
              <div className="modal-price">{money(watch.price + watch.variants[variantIndex].priceAdjustment)} <span>USD</span></div>
              <div className="variant-picker">
                <span className="field-label">FINISH <b>{watch.variants[variantIndex].name}</b></span>
                <div className="swatches">
                  {watch.variants.map((variant, index) => (
                    <button
                      key={variant.id}
                      className={`swatch large ${variantIndex === index ? 'selected' : ''}`}
                      style={{ '--swatch': variant.color } as CSSProperties}
                      aria-label={variant.name}
                      aria-pressed={variantIndex === index}
                      onClick={() => setVariantIndex(index)}
                    />
                  ))}
                </div>
              </div>
              <h3 className="spec-heading">Technical specifications</h3>
              <dl className="spec-table">
                {Object.entries(watch.specs).map(([label, value]) => (
                  <div key={label}><dt>{label.replace(/([A-Z])/g, ' $1')}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <button className={`add-button modal-add ${added ? 'added' : ''}`} onClick={() => {
                addItem(watch.id, watch.variants[variantIndex].id)
                setAdded(true)
              }}>
                {added ? <><Check size={16} /> Added to bag</> : <><Plus size={16} /> Add to bag</>}
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
