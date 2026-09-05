import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { useContactModal } from '../../contexts/ContactModalContext'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
}

const sizeClass: Record<Size, string> = {
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
}

interface ButtonAsButton extends CommonProps, ButtonHTMLAttributes<HTMLButtonElement> {
  to?: undefined
}

interface ButtonAsLink extends CommonProps {
  to: string
  external?: boolean
  className?: string
  children?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonAsButton>(
  ({ variant = 'primary', size = 'md', className = '', ...props }, ref) => (
    <button
      ref={ref}
      className={`${variantClass[variant]} ${sizeClass[size]} ${className}`}
      {...props}
    />
  ),
)
Button.displayName = 'Button'

export function LinkButton({
  to,
  external,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
}: ButtonAsLink) {
  const classes = `${variantClass[variant]} ${sizeClass[size]} ${className}`
  const { openContactModal } = useContactModal()

  if (!external && to === '/contact') {
    return (
      <button type="button" onClick={openContactModal} className={classes}>
        {children}
      </button>
    )
  }
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }
  if (to.startsWith('#')) {
    return (
      <a href={to} className={classes}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  )
}
