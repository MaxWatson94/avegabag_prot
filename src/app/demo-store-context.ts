import { createContext, useContext } from 'react'
import type { CartLine } from '../entities/catalog/model'
import type { StoredQuoteRequest } from '../shared/storage/repository'

export type DemoStore = { readonly cartLines: readonly CartLine[]; readonly quoteRequests: readonly StoredQuoteRequest[]; addToCart(productId: string, quantity: number): void; removeFromCart(productId: string): void; clearCart(): void; createQuote(input: Omit<StoredQuoteRequest, 'id' | 'createdAt' | 'status'>): void }
export const DemoStoreContext = createContext<DemoStore | null>(null)
export function useDemoStore(): DemoStore { const store = useContext(DemoStoreContext); if (!store) throw new Error('DemoStoreProvider is required'); return store }
