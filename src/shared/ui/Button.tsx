import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>> & { readonly variant?: 'primary' | 'secondary' }

export function Button({ children, className = '', variant = 'primary', type = 'button', ...props }: ButtonProps) {
  return <button {...props} type={type} className={`ui-button${variant === 'secondary' ? ' ui-button--secondary' : ''} ${className}`}>{children}</button>
}
