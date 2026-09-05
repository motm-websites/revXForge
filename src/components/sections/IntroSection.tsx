import { Reveal } from '../ui/Reveal'
import type { PageImage } from '../../data/pageImages'

interface IntroSectionProps {
  paragraphs: string[]
  image?: PageImage
}

export function IntroSection({ paragraphs, image }: IntroSectionProps) {
  if (!paragraphs.length) return null

  if (image) {
    return (
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="container-px mx-auto max-w-container">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <Reveal className="space-y-5 md:order-1">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-foreground/80 sm:text-lg">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal variant="scale" delay={100} className="md:order-2">
              <div className="group overflow-hidden rounded-2xl shadow-lg ring-1 ring-border">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-[280px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[340px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="container-px mx-auto max-w-container">
        <Reveal className="max-w-3xl space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-foreground/80 sm:text-lg">
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
