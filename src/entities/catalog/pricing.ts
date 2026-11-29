import type { Product } from './model'

export type QuantityValidation = { readonly valid: boolean; readonly reason?: 'below-minimum' | 'invalid-step' }

export function validateQuantity(product: Product, quantity: number): QuantityValidation {
  if (!Number.isInteger(quantity) || quantity < product.minimumQuantity) return { valid: false, reason: 'below-minimum' }
  return (quantity - product.minimumQuantity) % product.quantityStep === 0
    ? { valid: true }
    : { valid: false, reason: 'invalid-step' }
}

export function unitPriceKopecks(product: Product, quantity: number): number | null {
  const validTiers = product.priceTiers.filter((tier) => tier.fromQuantity <= quantity)
  return validTiers.length ? validTiers.reduce((best, tier) => tier.fromQuantity > best.fromQuantity ? tier : best).unitPriceKopecks : null
}

export function lineTotalKopecks(product: Product, quantity: number): number | null {
  const price = unitPriceKopecks(product, quantity)
  return price === null ? null : price * quantity
}

const allowed: Readonly<Record<string, readonly string[]>> = {
  draft: ['submitted', 'cancelled'], submitted: ['confirmed', 'cancelled'], confirmed: ['in-production', 'cancelled'], 'in-production': ['shipped'], shipped: [], cancelled: [],
}

export function canTransitionOrder(from: string, to: string): boolean {
  return allowed[from]?.includes(to) ?? false
}
