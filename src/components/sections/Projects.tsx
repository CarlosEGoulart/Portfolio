import { motion } from 'framer-motion'
import { Link } from '../../components/ui/Link'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { projects, featuredProjects } from '../../constants/projects'
import { Github, ExternalLink } from 'lucide-react'

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Projetos em Destaque"
          subtitle="Uma seleção dos projetos que mais me orgulho. Desde APIs robustas até aplicações mobile."
        />

        {/* Featured projects - larger cards */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <Card className="p-8 group-hover:border-blue-500/30 transition-colors">
                <CardHeader className="mb-6">
                  <CardTitle className="text-2xl">{project.title}</CardTitle>
                  <p className="text-textSecondary">{project.description}</p>
                </CardHeader>

                <CardContent className="mb-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech: string) => (
                      <Badge key={tech} variant="accent">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="flex items-center gap-2 text-xs text-textMuted">
                        <span className="w-3 h-3 rounded-full bg-zinc-700" />
                        <span>Linguagem: {project.language}</span>
                      </span>
                      <span className="flex items-center gap-2 text-xs text-textMuted">
                        <span className="w-3 h-3 rounded-full bg-zinc-700" />
                        <span>Atualizado: {project.updatedAt}</span>
                      </span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <Link
                    to={`/projects/${project.id}`}
                    className="flex items-center gap-2 text-blue-400 text-sm font-medium hover:text-blue-300"
                  >
                    Ver caso de estudo <ExternalLink size={16} />
                  </Link>
                  <a
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-xs font-medium hidden md:inline">GitHub</span>
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* All projects grid */}
        <div className="mt-20">
          <SectionTitle
            title="Todos os Projetos"
            subtitle="Repositórios públicos disponíveis no GitHub."
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -4 }}
              >
                <Card hover className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-text">{project.title}</h3>
                      <p className="text-sm text-textSecondary">{project.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-xs text-textMuted">
                        <span className="w-2 h-2 rounded-full bg-zinc-700" />
                        {project.stars}
                      </span>
                      <Github size={16} className="text-zinc-500 hover:text-zinc-400" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.slice(0, 4).map((tech: string) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <Link to={`/projects/${project.id}`} className="text-sm text-blue-400 hover:text-blue-300 font-medium">
                      Ver projeto
                    </Link>
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-blue-400 transition-colors"
                    >
                      Código <ExternalLink size={14} />
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
