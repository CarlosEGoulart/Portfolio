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

  // Âncoras podem vir como "#projects" ou "/#projects"
  const hashIndex = to.indexOf('#')
  const isAnchor = hashIndex !== -1
  const anchor = isAnchor ? to.slice(hashIndex) : ''
  const anchorTarget = isAnchor ? to.slice(0, hashIndex) : ''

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
    const targetPath = anchorTarget || '/'

    return (
      <a
        href={`${targetPath}${anchor}`}
        onClick={(e) => {
          e.preventDefault()

          // Se já estamos na página alvo e o hash é o mesmo,
          // forçamos o scroll manualmente (o useEffect não dispara)
          if (location.pathname === targetPath && location.hash === anchor) {
            const element = document.querySelector(anchor)
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
            return
          }

          // Navegação via SPA preservando o hash
          navigate(`${targetPath}${anchor}`, { replace: location.pathname === targetPath })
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