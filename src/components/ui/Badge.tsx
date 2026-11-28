import { cn } from '../../lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'accent'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-surfaceLight text-text border border-border',
    secondary: 'bg-zinc-800 text-zinc-300 border border-zinc-700',
    accent: 'bg-blue-600/10 text-blue-400 border border-blue-500/20',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border transition-colors',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
