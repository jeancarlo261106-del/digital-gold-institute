import { cn } from '@/lib/utils/helpers'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'gold' | 'outline'
  className?: string
}

export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-mono text-[10px] font-medium tracking-widest uppercase',
        {
          'text-[rgb(var(--text-tertiary))] border border-[rgb(var(--border))] px-2.5 py-1':
            variant === 'default',
          'text-[rgb(var(--gold))] border border-[rgb(var(--gold-subtle))] px-2.5 py-1':
            variant === 'gold',
          'text-[rgb(var(--text-secondary))] border border-[rgb(var(--border-subtle))] px-2.5 py-1':
            variant === 'outline',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
