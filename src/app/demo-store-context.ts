import { createContext, useContext } from 'react'
import type { CartLine } from '../entities/catalog/model'

export type DemoStore = { readonly cartLines: readonly CartLine[]; addToCart(productId: string, quantity: number): void; removeFromCart(productId: string): void; clearCart(): void }
export const DemoStoreContext = createContext<DemoStore | null>(null)
export function useDemoStore(): DemoStore { const store = useContext(DemoStoreContext); if (!store) throw new Error('DemoStoreProvider is required'); return store }
