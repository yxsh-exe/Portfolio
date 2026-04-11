import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function ProseNormal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        // Base prose styling
        'prose prose-sm font-sans text-foreground dark:prose-invert max-w-none',
        // Prose sizing
        'prose-p:text-sm prose-p:leading-relaxed',
        // Prose headings
        'prose-headings:tracking-tight prose-headings:text-balance prose-h2:font-semibold prose-h3:font-semibold',
        // Prose links
        'prose-a:font-medium prose-a:text-foreground prose-a:underline prose-a:underline-offset-4 hover:prose-a:opacity-75',
        // Prose code
        'prose-code:rounded-md prose-code:border prose-code:bg-muted/50 prose-code:px-[0.3rem] prose-code:py-[0.2rem] prose-code:text-sm',
        // Prose strong
        'prose-strong:font-medium prose-strong:text-foreground',
        // Prose hr
        'prose-hr',
        // Prose blockquote
        'prose-blockquote:border-s-2 prose-blockquote:border-muted-foreground prose-blockquote:text-muted-foreground',
        className
      )}
    >
      {children}
    </div>
  )
}

export function ProseMono({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        // Base prose styling with mono font
        'prose prose-sm font-mono text-foreground dark:prose-invert max-w-none',
        // Prose sizing
        'prose-p:text-sm prose-p:leading-relaxed',
        // Prose headings
        'prose-headings:tracking-tight prose-headings:text-balance prose-h2:font-semibold prose-h3:font-semibold',
        // Prose links
        'prose-a:font-medium prose-a:text-foreground prose-a:underline prose-a:underline-offset-4 hover:prose-a:opacity-75',
        // Prose code
        'prose-code:rounded-md prose-code:border prose-code:bg-muted/50 prose-code:px-[0.3rem] prose-code:py-[0.2rem] prose-code:text-sm',
        // Prose strong
        'prose-strong:font-medium prose-strong:text-foreground',
        // Prose hr
        'prose-hr:border-line',
        // Prose blockquote
        'prose-blockquote:border-s-2 prose-blockquote:border-muted-foreground prose-blockquote:text-muted-foreground',
        className
      )}
    >
      {children}
    </div>
  )
}
