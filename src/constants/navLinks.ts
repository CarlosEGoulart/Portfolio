export interface NavLink {
  href: string
  label: string
}

export const navLinks: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projetos' },
  { href: '#about', label: 'Sobre' },
  { href: '/blog', label: 'Blog' },
  { href: '#contact', label: 'Contato' },
]
