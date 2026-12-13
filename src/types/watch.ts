export type WatchCategory = 'Chronograph' | 'Automatic' | 'Diver' | 'Minimalist'

export interface WatchVariant {
  id: string
  name: string
  color: string
  image: string
  priceAdjustment: number
}

export interface WatchSpecs {
  caseDiameter: string
  movement: string
  crystal: string
  waterResistance: string
  powerReserve: string
}

export interface Watch {
  id: string
  name: string
  referenceNumber: string
  category: WatchCategory
  price: number
  description: string
  specs: WatchSpecs
  variants: WatchVariant[]
  image: string
  featured?: boolean
  badge?: 'BESTSELLER' | 'ONLY 3 LEFT' | 'NEW RELEASE'
}

export interface CartItem {
  watchId: string
  variantId: string
  quantity: number
}
