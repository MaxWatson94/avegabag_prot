import type { ReactNode } from 'react'

export function EmptyState({ title, children }: { readonly title: string; readonly children?: ReactNode }) {
  return <section className="ui-empty" aria-live="polite"><h2>{title}</h2>{children}</section>
}
