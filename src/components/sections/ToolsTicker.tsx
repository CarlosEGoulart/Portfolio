import { motion } from 'framer-motion'

const tools = [
  { name: 'PHP', color: '#777BB3', svg: 'php' },
  { name: 'Laravel', color: '#FF2D20', svg: 'laravel' },
  { name: 'Node.js', color: '#339933', svg: 'nodejs' },
  { name: 'PostgreSQL', color: '#336791', svg: 'postgres' },
  { name: 'MySQL', color: '#00758F', svg: 'mysql' },
  { name: 'TypeScript', color: '#3178C6', svg: 'typescript' },
  { name: 'React', color: '#61DAFB', svg: 'react' },
  { name: 'React Native', color: '#61DAFB', svg: 'reactnative' },
  { name: 'Tailwind CSS', color: '#06B6D4', svg: 'tailwind' },
  { name: 'Git', color: '#F05032', svg: 'git' },
  { name: 'Docker', color: '#0DB9ED', svg: 'docker' },
  { name: 'TDD', color: '#FF6B6B', svg: 'tdd' },
  { name: 'OpenSpec', color: '#4A90E2', svg: 'openspec' },
  { name: 'Opencode', color: '#8B5CF6', svg: 'opencode' },
  { name: 'HuggingFace', color: '#FFD21E', svg: 'huggingface' },
  { name: 'Playwright', color: '#201B2D', svg: 'playwright' },
]

function ToolIcon({ svg, color }: { svg: string; color: string }) {
  const icons: Record<string, React.ReactNode> = {
    php: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H6V18H18V12H22L12 2Z" fill={color} />
        <path d="M12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14Z" fill={color} opacity={0.8} />
      </svg>
    ),
    laravel: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4 10V14L12 22L20 14V10L12 2Z" fill={color} />
        <path d="M6 10L12 6L18 10L12 14L6 10Z" fill="#fff" opacity={0.9} />
      </svg>
    ),
    nodejs: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4Z" fill={color} />
        <path d="M12 16C10.34 16 9 14.66 9 13C9 11.34 10.34 10 12 10C13.66 10 15 11.34 15 13C15 14.66 13.66 16 12 16Z" fill="#fff" />
      </svg>
    ),
    postgres: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill={color} />
        <path d="M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4ZM12 16C10.34 16 9 14.66 9 13C9 11.34 10.34 10 12 10C13.66 10 15 11.34 15 13C15 14.66 13.66 16 12 16Z" fill="#fff" />
      </svg>
    ),
    mysql: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill={color} />
        <path d="M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4ZM12 16C10.34 16 9 14.66 9 13C9 11.34 10.34 10 12 10C13.66 10 15 11.34 15 13C15 14.66 13.66 16 12 16Z" fill="#fff" />
      </svg>
    ),
    typescript: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 14L12 22L22 14L12 2Z" fill={color} />
        <path d="M12 4L15.5 9H8.5L12 4ZM12 20L8.5 15H15.5L12 20Z" fill="#fff" />
      </svg>
    ),
    react: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill={color} />
        <path d="M12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14ZM12 18C10.34 18 9 16.66 9 15C9 13.34 10.34 12 12 12C13.66 12 15 13.34 15 15C15 16.66 13.66 18 12 18Z" fill="#61DAFB" opacity={0.9} />
      </svg>
    ),
    reactnative: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill={color} />
        <path d="M12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14ZM12 18C10.34 18 9 16.66 9 15C9 13.34 10.34 12 12 12C13.66 12 15 13.34 15 15C15 16.66 13.66 18 12 18Z" fill="#61DAFB" opacity={0.9} />
      </svg>
    ),
    tailwind: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#06B6D4" opacity={0.9} />
      </svg>
    ),
    git: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4Z" fill={color} />
        <path d="M12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14Z" fill="#fff" />
      </svg>
    ),
    docker: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill={color} />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill="#fff" />
      </svg>
    ),
    tdd: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L6 6H18L12 2ZM12 22L6 18H18L12 22ZM12 14L6 10H18L12 14Z" fill={color} />
        <path d="M12 10C10.34 10 9 11.34 9 13C9 14.66 10.34 16 12 16C13.66 16 15 14.66 15 13C15 11.34 13.66 10 12 10Z" fill="#fff" />
      </svg>
    ),
    openspec: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#fff" opacity={0.9} />
      </svg>
    ),
    opencode: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#fff" opacity={0.9} />
      </svg>
    ),
    huggingface: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2Z" fill={color} />
        <path d="M12 6C9.79 6 8 7.79 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 7.79 14.21 6 12 6Z" fill="#fff" />
      </svg>
    ),
    playwright: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill={color} />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill="#fff" />
      </svg>
    ),
  }

  return <>{icons[svg] || <span className="text-xs font-bold">{svg.charAt(0)}</span>}</>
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

        {/* Linha 1 - rola para a esquerda */}
        <div className="relative group line-1">
          <div className="overflow-hidden">
            <div className="ticker-container flex gap-6 md:gap-8 pb-4">
              {tools.map((tool) => (
                <motion.div
                  key={tool.svg}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  <ToolIcon svg={tool.svg} color={tool.color} />
                  <span>{tool.name}</span>
                </motion.div>
              ))}
              {tools.map((tool) => (
                <motion.div
                  key={tool.svg + '-2'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  <ToolIcon svg={tool.svg} color={tool.color} />
                  <span>{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Linha 2 - rola para a direita (direção oposta) */}
        <div className="relative group line-2 mt-8">
          <div className="overflow-hidden">
            <div className="ticker-container-reverse flex gap-6 md:gap-8 pb-4">
              {tools.map((tool) => (
                <motion.div
                  key={tool.svg + '-r1'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  <ToolIcon svg={tool.svg} color={tool.color} />
                  <span>{tool.name}</span>
                </motion.div>
              ))}
              {tools.map((tool) => (
                <motion.div
                  key={tool.svg + '-r2'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  <ToolIcon svg={tool.svg} color={tool.color} />
                  <span>{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          /* Linha 1 - roda para a esquerda */
          .ticker-container {
            display: flex;
            gap: 1.5rem;
            padding-bottom: 1rem;
            width: max-content;
            animation: ticker-left 25s linear infinite;
          }
          @keyframes ticker-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .line-1.group:hover .ticker-container {
            animation-play-state: paused;
          }

          /* Linha 2 - roda para a direita (direção oposta) */
          .ticker-container-reverse {
            display: flex;
            gap: 1.5rem;
            padding-bottom: 1rem;
            width: max-content;
            animation: ticker-right 20s linear infinite;
          }
          @keyframes ticker-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .line-2.group:hover .ticker-container-reverse {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </section>
  )
}
