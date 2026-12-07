import { Github, Linkedin, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full" />
            <span className="text-lg font-bold tracking-tight text-text">Carlos<span className="text-blue-600"> Goulart</span></span>
          </div>
          <p className="text-textMuted text-sm">
            Desenvolvedor Backend · Estudante de Sistemas para Internet · UTFPR
          </p>
        </div>

        <div className="flex gap-6">
          <a
            href="https://github.com/CarlosEGoulart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/carlosegoulart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://www.instagram.com/carlllos.png/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Instagram size={24} />
          </a>
          <a
            href={import.meta.env.DEV
              ? `${import.meta.env.VITE_API_TARGET || 'http://localhost:8082'}/admin/login`
              : '/admin/login'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-4"
          >
            Painel
          </a>
        </div>

        <p className="mt-8 text-center text-textMuted text-sm">
          © {new Date().getFullYear()} Carlos Eduardo Goulart Oliveira. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
