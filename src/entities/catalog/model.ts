export type ProductCategory = 'fibc' | 'liner' | 'pp-bag' | 'laminated-bag' | 'supply'

export type PriceTier = { readonly fromQuantity: number; readonly unitPriceKopecks: number }

export type Product = {
  readonly id: string
  readonly category: ProductCategory
  readonly name: string
  readonly unit: 'шт.' | 'пара' | 'рулон'
  readonly minimumQuantity: number
  readonly quantityStep: number
  readonly priceTiers: readonly PriceTier[]
  readonly specifications: Readonly<Record<string, string>>
  readonly isArchived: boolean
}

export type CartLine = { readonly productId: string; readonly quantity: number }

export type Cart = { readonly lines: readonly CartLine[] }
