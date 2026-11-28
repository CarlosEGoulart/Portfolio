import { cn } from '../../lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function Card({ className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface p-6 transition-colors duration-300',
        hover
          ? 'hover:border-blue-500/50 hover:bg-surfaceLight hover:shadow-lg'
          : '',
        className,
      )}
      {...props}
    />
  )
}

export function CardHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="flex flex-col space-y-1.5 mb-4" {...props} />
}

export function CardTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className="text-xl font-bold text-text" {...props} />
}

export function CardDescription(props: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className="text-sm text-textSecondary" {...props} />
}

export function CardContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="mt-2" {...props} />
}

export function CardFooter(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="mt-6 flex items-center gap-4" {...props} />
}
