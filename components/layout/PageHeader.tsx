import Container from '@/components/ui/Container'
import Divider from '@/components/ui/Divider'
import { cn } from '@/lib/utils/helpers'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'pt-16 pb-12 border-b border-[rgb(var(--border-subtle))]',
        className
      )}
    >
      <Container>
        {eyebrow && (
          <p className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-5">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[rgb(var(--text-primary))] leading-tight max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-sans text-lg text-[rgb(var(--text-secondary))] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  )
}
