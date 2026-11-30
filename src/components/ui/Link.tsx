import { useNavigate } from 'react-router-dom'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  replace?: boolean
  state?: unknown
}

export function Link({ to, children, replace, state, className, ...props }: LinkProps) {
  const navigate = useNavigate()
  const isExternal = to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')
  const isAnchor = to.startsWith('#')

  if (isExternal) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    )
  }

  if (isAnchor) {
    return (
      <a
        href={to}
        onClick={(e) => {
          e.preventDefault()
          const element = document.querySelector(to)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }}
        className={className}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault()
        navigate(to, { replace, state })
      }}
      className={className}
      {...props}
    >
      {children}
    </a>
  )
}
