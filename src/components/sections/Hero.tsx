import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram } from 'lucide-react'
import { Link } from '../../components/ui/Link'
import { Button } from '../../components/ui/Button'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 pb-20 overflow-hidden bg-zinc-950"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center space-y-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-600/10 text-blue-400 text-xs font-medium uppercase tracking-wider"
        >
          Desenvolvedor Backend &amp; Full Stack
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-bold text-text tracking-tight leading-tight">
          Construo<span className="text-blue-600"> soluções</span>
          <br />
          com <span className="text-blue-600">propósito</span>.
        </h1>

        <p className="text-lg md:text-xl text-textSecondary max-w-2xl mx-auto leading-relaxed">
          Estudante de Sistemas para Internet na UTFPR e desenvolvedor com foco
          em backend. Crio sistemas escaláveis, APIs robustas e aplicações
          modernas com TypeScript, PHP e Laravel.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/projects"
            className="w-full sm:w-auto"
          >
            <Button variant="primary" size="lg">
              Ver Projetos
            </Button>
          </Link>
          <Link
            to="/blog"
            className="w-full sm:w-auto"
          >
            <Button variant="secondary" size="lg">
              Ler Blog
            </Button>
          </Link>
        </div>

        <div className="flex justify-center gap-6 mt-8 opacity-60 hover:opacity-100 transition-opacity">
          <a
            href="https://github.com/CarlosEGoulart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/carlosegoulart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="https://www.instagram.com/carlllos.png/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <Instagram size={28} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
