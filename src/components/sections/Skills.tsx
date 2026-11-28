import { motion } from 'framer-motion'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { Card } from '../../components/ui/Card'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

const skillCategories = [
  {
    title: 'Backend',
    skills: ['PHP', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL', 'REST API'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Mobile',
    skills: ['React Native', 'Expo', 'TypeScript'],
  },
  {
    title: 'Ferramentas',
    skills: ['Git', 'Docker', 'TDD', 'OpenSpec', 'Vite', 'VS Code'],
  },
]

export function Skills() {
  const { ref } = useScrollAnimation()

  return (
    <section id="skills" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Habilidades"
          subtitle="Tecnologias e ferramentas que utilizo no dia a dia."
        />

        <div ref={ref} className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              whileHover={{ y: -6 }}
            >
              <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
                  <span className="text-blue-400">{category.title.charAt(0)}</span>
                </div>
                <h3 className="font-bold text-text">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900 text-xs text-zinc-300 font-medium transition-colors hover:border-blue-500/50 hover:text-blue-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
