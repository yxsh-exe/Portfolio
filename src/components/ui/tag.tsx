import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TagProps {
  children: ReactNode
  className?: string
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full',
        'px-2.5 py-0.5',
        'bg-muted text-muted-foreground',
        'border border-muted-foreground/15',
        'text-xs font-medium',
        className
      )}
    >
      {children}
    </span>
  )
}
