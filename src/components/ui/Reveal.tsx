import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'up' | 'scale'
}

export function Reveal({ children, className = '', delay = 0, variant = 'up' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  const hiddenTransform = variant === 'scale' ? 'translateY(18px) scale(0.97)' : 'translateY(20px)'

  const style: CSSProperties = {
    transitionDelay: `${delay}ms`,
    transform: inView ? 'translateY(0) scale(1)' : hiddenTransform,
    opacity: inView ? 1 : 0,
  }

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}
