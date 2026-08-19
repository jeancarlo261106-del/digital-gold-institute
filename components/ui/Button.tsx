import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils/helpers'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'gold'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-sans font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--gold))] disabled:opacity-50 disabled:pointer-events-none',
          {
            // Variants
            'bg-[rgb(var(--text-primary))] text-[rgb(var(--background))] hover:bg-white':
              variant === 'default',
            'border border-[rgb(var(--border))] text-[rgb(var(--text-primary))] hover:border-[rgb(var(--text-secondary))] hover:text-white bg-transparent':
              variant === 'outline',
            'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] bg-transparent':
              variant === 'ghost',
            'border border-[rgb(var(--gold))] text-[rgb(var(--gold))] hover:bg-[rgb(var(--gold))] hover:text-[rgb(var(--background))] bg-transparent':
              variant === 'gold',
          },
          {
            // Sizes
            'text-xs px-3 py-1.5 tracking-wide': size === 'sm',
            'text-sm px-5 py-2.5 tracking-wide': size === 'md',
            'text-base px-7 py-3.5 tracking-wide': size === 'lg',
          },
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

export default Button
