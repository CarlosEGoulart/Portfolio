import { useNavigate, useLocation } from 'react-router-dom'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  replace?: boolean
  state?: unknown
}

export function Link({ to, children, replace, state, className, ...props }: LinkProps) {
  const navigate = useNavigate()
  const location = useLocation()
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
        href={location.pathname === '/' ? to : '/'}
        onClick={(e) => {
          e.preventDefault()
          const anchor = to.slice(1)

          if (location.pathname === '/') {
            // Já estamos na Home, fazer scroll direto
            const element = document.querySelector(to)
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
          } else {
            // Estamos em outra página, navegar para Home com estado de scroll
            sessionStorage.setItem('scrollTo', anchor)
            navigate('/', { replace })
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