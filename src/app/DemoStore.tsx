import { useCallback, useMemo, useState, type PropsWithChildren } from 'react'
import type { CartLine } from '../entities/catalog/model'
import { createDemoRepository } from '../shared/storage/repository'
import { DemoStoreContext, type DemoStore } from './demo-store-context'

const repository = createDemoRepository(window.localStorage)

export function DemoStoreProvider({ children }: PropsWithChildren) {
  const initial = repository.load()
  const [cartLines, setCartLines] = useState<readonly CartLine[]>(() => initial?.cartLines ?? [])
  const [quoteRequests, setQuoteRequests] = useState(() => initial?.quoteRequests ?? [])
  const [customRequests, setCustomRequests] = useState(() => initial?.customRequests ?? [])
  const persist = useCallback((nextCart: readonly CartLine[], nextQuotes = quoteRequests, nextCustom = customRequests) => { setCartLines(nextCart); setQuoteRequests(nextQuotes); setCustomRequests(nextCustom); repository.save({ version: 1, updatedAt: new Date().toISOString(), cartLines: nextCart, quoteRequests: nextQuotes, customRequests: nextCustom }) }, [customRequests, quoteRequests])
  const store = useMemo<DemoStore>(() => ({ cartLines, quoteRequests, customRequests, addToCart(productId, quantity) { const existing = cartLines.find((line) => line.productId === productId); persist(existing ? cartLines.map((line) => line.productId === productId ? { ...line, quantity } : line) : [...cartLines, { productId, quantity }]) }, removeFromCart(productId) { persist(cartLines.filter((line) => line.productId !== productId)) }, clearCart() { persist([]) }, createQuote(input) { const next = [...quoteRequests, { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'new' as const }]; persist(cartLines, next) }, createCustomRequest(input) { const next = [...customRequests, { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'new' as const }]; persist(cartLines, quoteRequests, next) } }), [cartLines, customRequests, persist, quoteRequests])
  return <DemoStoreContext.Provider value={store}>{children}</DemoStoreContext.Provider>
}

