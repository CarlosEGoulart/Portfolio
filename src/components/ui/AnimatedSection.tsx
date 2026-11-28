import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { cn } from '../../lib/utils'
import { motion } from 'framer-motion'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  variant?: 'fade' | 'slide' | 'scale'
}

export function AnimatedSection({
  children,
  className,
  variant = 'fade',
  ...props
}: AnimatedSectionProps & { [key: string]: unknown }) {
  const { ref, isVisible } = useIntersectionObserver({
    threshold: 0.1,
  })

  const variants = {
    fade: { opacity: 0, y: 20 },
    slide: { opacity: 0, x: -30 },
    scale: { opacity: 0, scale: 0.9 },
  }

  return (
    <motion.div
      ref={ref}
      initial={variants[variant]}
      animate={isVisible ? { opacity: 1, y: 0, x: 0, scale: 1 } : variants[variant]}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn('opacity-0', className)}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.div>
  )
}
