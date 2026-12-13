import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react'
import { useCart } from '../context/useCart'
import { WatchImage } from './WatchImage'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

const money = (amount: number) => `$${amount.toLocaleString('en-US')}`

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, subtotal, getWatch, changeQuantity, removeItem, clearCart } = useCart()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [orderNumber] = useState(() => `CH-${new Date().getFullYear()}-${String(Math.floor(10000 + Math.random() * 90000))}`)

  const finishOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setConfirmed(true)
    clearCart()
  }

  const closeDrawer = () => {
    setCheckoutOpen(false)
    setConfirmed(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay drawer-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeDrawer()
        }}>
          <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }}>
            <header className="drawer-header">
              <div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping bag <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2></div>
              <button className="icon-button" onClick={closeDrawer} aria-label="Close shopping bag"><X size={19} /></button>
            </header>
            {items.length > 0 ? (
              <>
                <div className="cart-items">
                  {items.map((item) => {
                    const watch = getWatch(item.watchId)
                    const variant = watch?.variants.find((option) => option.id === item.variantId)
                    if (!watch || !variant) return null
                    const price = watch.price + variant.priceAdjustment
                    return (
                      <article className="cart-item" key={`${item.watchId}-${item.variantId}`}>
                        <div className="cart-item-image"><WatchImage src={variant.image} alt={watch.name} /></div>
                        <div className="cart-item-details">
                          <div className="cart-item-title"><div><p className="reference">{watch.referenceNumber}</p><h3>{watch.name}</h3></div><button className="remove-button" onClick={() => removeItem(item.watchId, item.variantId)} aria-label={`Remove ${watch.name}`}><Trash2 size={15} /></button></div>
                          <p className="cart-variant">{variant.name}</p>
                          <div className="cart-line-bottom">
                            <div className="quantity-control">
                              <button onClick={() => changeQuantity(item.watchId, item.variantId, -1)} aria-label={`Decrease ${watch.name} quantity`}><Minus size={13} /></button>
                              <span>{item.quantity}</span>
                              <button onClick={() => changeQuantity(item.watchId, item.variantId, 1)} aria-label={`Increase ${watch.name} quantity`}><Plus size={13} /></button>
                            </div>
                            <span className="cart-line-price">{money(price * item.quantity)}</span>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
                <div className="drawer-bottom">
                  <div className="shipping-note"><ShieldCheck size={17} /><span>Insured global delivery</span><strong>Complimentary</strong></div>
                  <div className="subtotal-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  <p className="tax-note">Taxes calculated at checkout. Complimentary insured shipping on every order.</p>
                  <button className="gold-button checkout-button" onClick={() => setCheckoutOpen(true)}>Proceed to checkout <span>→</span></button>
                  <button className="continue-shopping" onClick={closeDrawer}><ArrowLeft size={14} /> Continue exploring</button>
                </div>
              </>
            ) : (
              <div className="empty-bag">
                <div className="empty-watchmark">C</div>
                <h3>Your bag is taking a moment</h3>
                <p>Discover a timepiece made to be kept.</p>
                <button className="gold-button" onClick={closeDrawer}>Explore the collection <span>→</span></button>
              </div>
            )}
            <AnimatePresence>
              {checkoutOpen && (
                <motion.div className="checkout-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.section className="checkout-modal" role="dialog" aria-modal="true" aria-label="Secure checkout" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
                    <button className="icon-button modal-close" onClick={() => { setCheckoutOpen(false); setConfirmed(false) }} aria-label="Close checkout"><X size={18} /></button>
                    {confirmed ? (
                      <div className="receipt">
                        <div className="receipt-check"><Check size={25} /></div>
                        <p className="eyebrow">ORDER CONFIRMED</p>
                        <h2>Time, well chosen.</h2>
                        <p className="receipt-copy">Thank you, {name}. Your order is being prepared with care. A confirmation has been sent to <strong>{email}</strong>.</p>
                        <div className="receipt-number"><span>ORDER REFERENCE</span><strong>{orderNumber}</strong></div>
                        <button className="gold-button" onClick={closeDrawer}>Continue exploring <span>→</span></button>
                      </div>
                    ) : (
                      <form className="checkout-form" onSubmit={finishOrder}>
                        <p className="eyebrow">A PRIVATE CLIENT EXPERIENCE</p>
                        <h2>Complete your order</h2>
                        <p className="checkout-total">Order total <strong>{money(subtotal)}</strong></p>
                        <label>Full name<input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Your name" /></label>
                        <label>Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" /></label>
                        <p className="checkout-disclaimer"><ShieldCheck size={15} /> This is a simulated checkout. No payment will be taken.</p>
                        <button className="gold-button" type="submit">Place order <span>→</span></button>
                      </form>
                    )}
                  </motion.section>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
