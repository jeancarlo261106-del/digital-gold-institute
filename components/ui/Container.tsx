import { cn } from '@/lib/utils/helpers'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'narrow' | 'wide' | 'full'
}

export default function Container({
  children,
  className,
  variant = 'default',
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 lg:px-8',
        {
          'max-w-6xl': variant === 'default',
          'max-w-3xl': variant === 'narrow',
          'max-w-7xl': variant === 'wide',
          'max-w-none': variant === 'full',
        },
        className
      )}
    >
      {children}
    </div>
  )
}
