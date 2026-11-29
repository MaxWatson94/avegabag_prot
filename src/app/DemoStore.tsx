import { useMemo, useState, type PropsWithChildren } from 'react'
import type { CartLine } from '../entities/catalog/model'
import { createDemoRepository } from '../shared/storage/repository'
import { DemoStoreContext, type DemoStore } from './demo-store-context'

const repository = createDemoRepository(window.localStorage)

export function DemoStoreProvider({ children }: PropsWithChildren) {
  const [cartLines, setCartLines] = useState<readonly CartLine[]>(() => repository.load()?.cartLines ?? [])
  const persist = (next: readonly CartLine[]) => { setCartLines(next); repository.save({ version: 1, updatedAt: new Date().toISOString(), cartLines: next }) }
  const store = useMemo<DemoStore>(() => ({ cartLines, addToCart(productId, quantity) { const existing = cartLines.find((line) => line.productId === productId); persist(existing ? cartLines.map((line) => line.productId === productId ? { ...line, quantity } : line) : [...cartLines, { productId, quantity }]) }, removeFromCart(productId) { persist(cartLines.filter((line) => line.productId !== productId)) }, clearCart() { persist([]) } }), [cartLines])
  return <DemoStoreContext.Provider value={store}>{children}</DemoStoreContext.Provider>
}

