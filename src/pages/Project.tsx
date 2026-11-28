import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Link } from '../components/ui/Link'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { SectionTitle } from '../components/ui/SectionTitle'
import { projects } from '../constants/projects'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Github } from 'lucide-react'

export function Project() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="bg-zinc-950 min-h-screen flex flex-col">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <SectionTitle title="Projeto não encontrado" subtitle="Este projeto não existe no portfolio." />
          <Link to="/" className="text-blue-400 hover:text-blue-300">
            Voltar ao início
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="bg-zinc-950 min-h-screen flex flex-col">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/" className="inline-block mb-8 text-sm text-zinc-400 hover:text-blue-400 transition-colors">
            ← Voltar aos projetos
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-600/10 text-blue-400 text-xs font-medium uppercase tracking-wider">
                Caso de Estudo
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-text leading-tight mb-6">
                {project.title}
              </h1>
              <p className="text-lg text-textSecondary leading-relaxed mb-8">
                {project.longDescription}
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-4">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 flex-shrink-0 mt-0.5">
                    <span className="text-[10px] text-zinc-400 leading-none flex items-center justify-center">
                      {project.language.charAt(0)}
                    </span>
                  </span>
                  <div>
                    <p className="font-medium text-text">Linguagem Principal</p>
                    <p className="text-textSecondary text-sm">{project.language}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 flex-shrink-0 mt-0.5">
                    <span className="text-[10px] text-zinc-400 leading-none flex items-center justify-center">
                      ★
                    </span>
                  </span>
                  <div>
                    <p className="font-medium text-text">Estrelas no GitHub</p>
                    <p className="text-textSecondary text-sm">{project.stars}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-5 h-5 rounded-full bg-zinc-800 flex-shrink-0 mt-0.5">
                    <span className="text-[10px] text-zinc-400 leading-none flex items-center justify-center">
                      ⬤
                    </span>
                  </span>
                  <div>
                    <p className="font-medium text-text">Última Atualização</p>
                    <p className="text-textSecondary text-sm">{project.updatedAt}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors"
                >
                  <Github size={20} />
                  Ver no GitHub
                </a>
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-3 rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors text-sm font-medium"
                  >
                    Acessar Projeto
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="p-8">
                <SectionTitle title="Stack Tecnológica" subtitle="" />
                <div className="flex flex-wrap gap-3">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>

              {project.caseStudy && (
                <Card className="p-8">
                  <SectionTitle title="Sobre este Projeto" subtitle="" />
                  <p className="text-textSecondary leading-relaxed text-sm">
                    Este projeto representa um marco na minha trajetória como desenvolvedor.
                    Foi desenvolvido com foco em boas práticas de engenharia de software,
                    código limpo e arquitetura escalável.
                  </p>
                  <p className="mt-4 text-textSecondary leading-relaxed text-sm">
                    O desafio principal foi criar uma solução que equilibrasse
                    performance, manutenibilidade e experiência do usuário.
                  </p>
                </Card>
              )}
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  )
}
