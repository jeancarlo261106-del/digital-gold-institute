import { cn } from '@/lib/utils/helpers'

interface DividerProps {
  label?: string
  className?: string
  gold?: boolean
}

export default function Divider({ label, className, gold = false }: DividerProps) {
  if (label) {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        <div
          className={cn(
            'flex-1 h-px',
            gold ? 'bg-[rgb(var(--gold-subtle))]' : 'bg-[rgb(var(--border))]'
          )}
        />
        <span className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--text-tertiary))]">
          {label}
        </span>
        <div
          className={cn(
            'flex-1 h-px',
            gold ? 'bg-[rgb(var(--gold-subtle))]' : 'bg-[rgb(var(--border))]'
          )}
        />
      </div>
    )
  }

  return (
    <hr
      className={cn(
        'border-0 h-px',
        gold ? 'bg-[rgb(var(--gold-subtle))]' : 'bg-[rgb(var(--border))]',
        className
      )}
    />
  )
}
