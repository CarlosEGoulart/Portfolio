import { motion } from 'framer-motion'

const tools = [
  { name: 'PHP', color: '#777BB3', icon: 'php' },
  { name: 'Laravel', color: '#FF2D20', icon: 'laravel' },
  { name: 'Node.js', color: '#339933', icon: 'nodejs' },
  { name: 'PostgreSQL', color: '#336791', icon: 'postgres' },
  { name: 'MySQL', color: '#00758F', icon: 'mysql' },
  { name: 'TypeScript', color: '#3178C6', icon: 'typescript' },
  { name: 'React', color: '#61DAFB', icon: 'react' },
  { name: 'React Native', color: '#61DAFB', icon: 'reactnative' },
  { name: 'Tailwind CSS', color: '#06B6D4', icon: 'tailwind' },
  { name: 'Git', color: '#F05032', icon: 'git' },
  { name: 'Docker', color: '#0DB9ED', icon: 'docker' },
  { name: 'TDD', color: '#FF6B6B', icon: 'tdd' },
  { name: 'OpenSpec', color: '#4A90E2', icon: 'openspec' },
  { name: 'Opencode', color: '#8B5CF6', icon: 'opencode' },
  { name: 'HuggingFace', color: '#FFD21E', icon: 'huggingface' },
  { name: 'Playwright', color: '#201B2D', icon: 'playwright' },
]

function ToolIcon({ name, color }: { name: string; color: string }) {
  const icons: Record<string, React.ReactNode> = {
    php: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12H6V18H18V12H22L12 2Z" fill={color} />
      </svg>
    ),
    laravel: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L4 10V14L12 22L20 14V10L12 2Z" fill={color} />
      </svg>
    ),
    nodejs: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.47 2 2 6.47 2 12C2 17.53 6.47 22 12 22C17.53 22 22 17.53 22 12C22 6.47 17.53 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z"
          fill={color}
        />
      </svg>
    ),
    postgres: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14Z"
          fill={color}
        />
      </svg>
    ),
    mysql: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14Z"
          fill={color}
        />
      </svg>
    ),
    typescript: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 14L12 22L22 14L12 2ZM12 4L15.5 9H8.5L12 4ZM12 20L8.5 15H15.5L12 20Z" fill={color} />
      </svg>
    ),
    react: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14ZM12 18C10.34 18 9 16.66 9 15C9 13.34 10.34 12 12 12C13.66 12 15 13.34 15 15C15 16.66 13.66 18 12 18Z"
          fill={color}
        />
      </svg>
    ),
    reactnative: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14ZM12 18C10.34 18 9 16.66 9 15C9 13.34 10.34 12 12 12C13.66 12 15 13.34 15 15C15 16.66 13.66 18 12 18Z"
          fill={color}
        />
      </svg>
    ),
    tailwind: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
      </svg>
    ),
    git: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14ZM12 18C10.34 18 9 16.66 9 15C9 13.34 10.34 12 12 12C13.66 12 15 13.34 15 15C15 16.66 13.66 18 12 18Z"
          fill={color}
        />
      </svg>
    ),
    docker: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14ZM12 18C10.34 18 9 16.66 9 15C9 13.34 10.34 12 12 12C13.66 12 15 13.34 15 15C15 16.66 13.66 18 12 18Z"
          fill={color}
        />
      </svg>
    ),
    tdd: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L6 6H18L12 2ZM12 22L6 18H18L12 22ZM12 14L6 10H18L12 14Z" fill={color} />
      </svg>
    ),
    openspec: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
      </svg>
    ),
    opencode: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
      </svg>
    ),
    huggingface: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
      </svg>
    ),
    playwright: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
      </svg>
    ),
  }

  return <>{icons[name] || <span className="text-xs font-bold">{name.charAt(0)}</span>}</>
}

export function ToolsTicker() {
  return (
    <section id="tools" className="py-20 bg-zinc-950 border-y border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <span className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
            <span className="text-blue-400 text-xs">⚙</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-text">Ferramentas</h2>
        </div>
        <p className="text-textSecondary text-sm mb-12 max-w-md">
          Tecnologias e ferramentas que utilizo no dia a dia como desenvolvedor.
        </p>

        <div className="relative group">
          <div className="overflow-hidden">
            <div className="ticker-container flex gap-6 md:gap-8 pb-4">
              {tools.map((tool) => (
                <motion.div
                  key={tool.name}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  <ToolIcon name={tool.icon} color={tool.color} />
                  <span>{tool.name}</span>
                </motion.div>
              ))}
              {tools.map((tool) => (
                <motion.div
                  key={tool.name + '-2'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  <ToolIcon name={tool.icon} color={tool.color} />
                  <span>{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          .ticker-container {
            display: flex;
            gap: 1.5rem;
            padding-bottom: 1rem;
            width: max-content;
            animation: ticker 25s linear infinite;
          }
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .group:hover .ticker-container {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </section>
  )
}
