import { createContext } from 'react'
import type { CartItem, Watch } from '../types/watch'

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (watchId: string, variantId: string) => void
  changeQuantity: (watchId: string, variantId: string, amount: number) => void
  removeItem: (watchId: string, variantId: string) => void
  clearCart: () => void
  getWatch: (watchId: string) => Watch | undefined
}

export const CartContext = createContext<CartContextValue | null>(null)
