export interface NavLink {
  href: string
  label: string
}

export const navLinks: NavLink[] = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'Sobre' },
  { href: '/#projects', label: 'Projetos' },
  { href: '/#contact', label: 'Contato' },
  { href: '/blog', label: 'Blog' },
]
