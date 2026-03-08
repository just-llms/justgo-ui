import * as React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: 'default' | 'ghost'
  size?: 'default' | 'icon'
}

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] disabled:opacity-50',
        variant === 'default' && 'rounded-lg bg-white/10 text-[#fafafa] hover:bg-white/15',
        variant === 'ghost' && 'rounded-lg text-zinc-400 hover:bg-white/5 hover:text-[#fafafa]',
        size === 'default' && 'h-9 px-4 py-2',
        size === 'icon' && 'h-9 w-9 rounded-lg',
        className
      )}
      {...props}
    />
  )
}

export { Button }
