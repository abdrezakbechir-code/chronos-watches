import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CartItem } from '../types/watch'
import { watches } from '../data/watches'
import { CartContext, type CartContextValue } from './cart-context'
const STORAGE_KEY = 'chronos-cart'

function readCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is CartItem =>
      typeof item?.watchId === 'string' &&
      typeof item?.variantId === 'string' &&
      Number.isInteger(item?.quantity) &&
      item.quantity > 0 &&
      watches.some((watch) => watch.id === item.watchId && watch.variants.some((variant) => variant.id === item.variantId)),
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const getWatch = (watchId: string) => watches.find((watch) => watch.id === watchId)
    const subtotal = items.reduce((total, item) => {
      const watch = getWatch(item.watchId)
      const variant = watch?.variants.find((option) => option.id === item.variantId)
      return total + (watch ? watch.price + (variant?.priceAdjustment ?? 0) : 0) * item.quantity
    }, 0)
    return {
      items,
      itemCount: items.reduce((count, item) => count + item.quantity, 0),
      subtotal,
      getWatch,
      addItem: (watchId, variantId) => setItems((current) => {
        const existing = current.find((item) => item.watchId === watchId && item.variantId === variantId)
        return existing
          ? current.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item)
          : [...current, { watchId, variantId, quantity: 1 }]
      }),
      changeQuantity: (watchId, variantId, amount) => setItems((current) =>
        current.flatMap((item) => {
          if (item.watchId !== watchId || item.variantId !== variantId) return [item]
          const quantity = item.quantity + amount
          return quantity > 0 ? [{ ...item, quantity }] : []
        }),
      ),
      removeItem: (watchId, variantId) => setItems((current) =>
        current.filter((item) => item.watchId !== watchId || item.variantId !== variantId),
      ),
      clearCart: () => setItems([]),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
