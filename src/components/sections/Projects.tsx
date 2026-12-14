import { motion } from 'framer-motion'
import { Link } from '../../components/ui/Link'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { featuredProjects } from '../../constants/projects'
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
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex-wrap gap-x-4 gap-y-2">
                  <Link
                    to={`/projects/${project.id}`}
                    className="flex items-center gap-2 text-blue-400 text-sm font-medium hover:text-blue-300"
                  >
                    Ver caso de estudo <ExternalLink size={16} />
                  </Link>

                  <div className="ml-auto flex items-center gap-4">
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition-colors"
                      >
                        <ExternalLink size={18} />
                        <span className="text-xs font-medium hidden md:inline">Demo</span>
                      </a>
                    )}
                    {(project.repositories ?? [
                      { label: 'GitHub', url: project.repository },
                    ]).map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition-colors"
                      >
                        <Github size={18} />
                        <span className="text-xs font-medium hidden md:inline">{repo.label}</span>
                      </a>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
