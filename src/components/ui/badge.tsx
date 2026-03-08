import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.ComponentProps<'span'> {
  variant?: 'default' | 'secondary' | 'outline'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variant === 'default' && 'bg-white/10 text-[#fafafa]',
        variant === 'secondary' && 'bg-white/5 text-zinc-400',
        variant === 'outline' && 'border border-white/20 text-zinc-300',
        className
      )}
      {...props}
    />
  )
}

export { Badge }
