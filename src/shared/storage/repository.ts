const STORAGE_KEY = 'avega-demo-state'
const VERSION = 1

export type StoredCartLine = { readonly productId: string; readonly quantity: number }
export type StoredQuoteRequest = { readonly id: string; readonly companyName: string; readonly contactName: string; readonly comment: string; readonly productIds: readonly string[]; readonly status: 'new'; readonly createdAt: string }
export type StoredCustomRequest = { readonly id: string; readonly productKind: 'fibc' | 'pp-bag'; readonly requirements: Readonly<Record<string, string>>; readonly createdAt: string; readonly status: 'new' }
export type DemoState = { readonly version: number; readonly updatedAt: string; readonly cartLines: readonly StoredCartLine[]; readonly quoteRequests: readonly StoredQuoteRequest[]; readonly customRequests: readonly StoredCustomRequest[] }

export interface DemoRepository {
  load(): DemoState | null
  save(state: DemoState): void
  reset(): void
}

export function createDemoRepository(storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>): DemoRepository {
  return {
    load() {
      const raw = storage.getItem(STORAGE_KEY)
      if (!raw) return null
      try {
        const state: unknown = JSON.parse(raw)
        if (!isDemoState(state)) return null
        return state
      } catch { return null }
    },
    save(state) { storage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: VERSION })) },
    reset() { storage.removeItem(STORAGE_KEY) },
  }
}

function isDemoState(value: unknown): value is DemoState {
  return typeof value === 'object' && value !== null && 'version' in value && (value as { version: unknown }).version === VERSION
}
