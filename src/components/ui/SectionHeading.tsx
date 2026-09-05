import { useInView } from '../../hooks/useInView'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
}: SectionHeadingProps) {
  const Tag = as
  const { ref, inView } = useInView<HTMLDivElement>()
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'
  return (
    <div
      ref={ref}
      className={`flex max-w-2xl flex-col gap-4 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${alignClass}`}
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(18px)' }}
    >
      {eyebrow && <span className="kicker">{eyebrow}</span>}
      <Tag
        className={`font-display font-semibold tracking-tight text-balance text-foreground ${
          as === 'h2' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className="text-base sm:text-lg leading-relaxed text-muted-foreground transition-opacity duration-700"
          style={{ transitionDelay: '120ms', opacity: inView ? 1 : 0 }}
        >
          {description}
        </p>
      )}
    </div>
  )
}
