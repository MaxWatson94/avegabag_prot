export type OrderStatus = 'draft' | 'submitted' | 'confirmed' | 'in-production' | 'shipped' | 'cancelled'

export type OrderLineSnapshot = {
  readonly productId: string
  readonly name: string
  readonly quantity: number
  readonly unitPriceKopecks: number | null
}

export type Order = {
  readonly id: string
  readonly customerId: string
  readonly status: OrderStatus
  readonly lines: readonly OrderLineSnapshot[]
  readonly createdAt: string
}

export type Customer = { readonly id: string; readonly companyName: string; readonly contactName: string }
export type QuoteRequest = { readonly id: string; readonly customerId: string; readonly productIds: readonly string[]; readonly comment: string; readonly status: 'new' | 'in-progress' | 'quoted' }
export type CustomRequest = { readonly id: string; readonly customerId: string; readonly productKind: 'fibc' | 'pp-bag'; readonly requirements: Readonly<Record<string, string>>; readonly status: 'new' | 'in-progress' | 'done' }
