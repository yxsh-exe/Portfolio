import { CaretDown } from 'phosphor-react'

interface CollapsibleChevronsIconProps {
  duration?: number
}

export function CollapsibleChevronsIcon({
  duration = 0.15,
}: CollapsibleChevronsIconProps) {
  const durationMs = duration * 1000
  return (
    <CaretDown
      className="transition-transform"
      style={{ transitionDuration: `${durationMs}ms` }}
      weight="bold"
    />
  )
}
