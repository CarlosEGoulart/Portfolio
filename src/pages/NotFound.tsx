import { Link } from '../components/ui/Link'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'

export function NotFound() {
  return (
    <div className="bg-zinc-950 min-h-screen flex flex-col">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-24 text-center flex flex-col items-center justify-center flex-1">
        <h1 className="text-9xl font-bold text-text mb-4 tracking-tighter">404</h1>
        <h2 className="text-2xl font-bold text-text mb-2">Página não encontrada</h2>
        <p className="text-textSecondary mb-8">A página que você procura não existe ou foi movida.</p>
        <Link to="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">
          Voltar ao início
        </Link>
      </div>
      <Footer />
    </div>
  )
}
