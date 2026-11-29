import { describe, expect, it } from 'vitest'
import { canTransitionOrder, lineTotalKopecks, unitPriceKopecks, validateQuantity } from './pricing'
import type { Product } from './model'
import { demoProducts } from './demo-data'

const bag: Product = { id: 'demo-bag', category: 'pp-bag', name: 'Демо-мешок', unit: 'шт.', minimumQuantity: 100, quantityStep: 100, priceTiers: [{ fromQuantity: 100, unitPriceKopecks: 1800 }, { fromQuantity: 1000, unitPriceKopecks: 1600 }], specifications: {}, isArchived: false }

describe('commercial rules', () => {
  it('enforces minimum and quantity step', () => { expect(validateQuantity(bag, 200).valid).toBe(true); expect(validateQuantity(bag, 150)).toMatchObject({ valid: false, reason: 'invalid-step' }); expect(validateQuantity(bag, 99)).toMatchObject({ valid: false, reason: 'below-minimum' }) })
  it('selects tier and keeps money in kopecks', () => { expect(unitPriceKopecks(bag, 1000)).toBe(1600); expect(lineTotalKopecks(bag, 1000)).toBe(1_600_000) })
  it('returns unknown price when no applicable tier exists', () => { expect(unitPriceKopecks({ ...bag, priceTiers: [] }, 100)).toBeNull() })
  it('allows only deliberate status transitions', () => { expect(canTransitionOrder('submitted', 'confirmed')).toBe(true); expect(canTransitionOrder('submitted', 'shipped')).toBe(false) })
  it('keeps the demo catalogue synthetic and representative', () => { expect(demoProducts).toHaveLength(30); expect(new Set(demoProducts.map((product) => product.id)).size).toBe(30) })
})
