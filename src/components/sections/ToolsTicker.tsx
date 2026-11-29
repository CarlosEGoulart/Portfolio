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
    // PHP - Elefante estilizado com cores oficiais
    php: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H6V18H18V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#fff" opacity={0.9} />
        <circle cx="12" cy="10" r="2" fill={color} />
      </svg>
    ),
    // Laravel - Losango vermelho com "L" branco
    laravel: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4 10V14L12 22L20 14V10L12 2Z" fill={color} />
        <path d="M8 10L12 14L16 10L12 6L8 10Z" fill="#fff" />
        <path d="M8 14L12 10L16 14L12 18L8 14Z" fill="#fff" opacity={0.7} />
      </svg>
    ),
    // Node.js - Círculo verde com detalhe
    nodejs: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4Z" fill="#fff" />
        <path d="M12 16C10.34 16 9 14.66 9 13C9 11.34 10.34 10 12 10C13.66 10 15 11.34 15 13C15 14.66 13.66 16 12 16Z" fill={color} />
      </svg>
    ),
    // PostgreSQL - Elefante azul
    postgres: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4Z" fill="#fff" />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill={color} />
      </svg>
    ),
    // MySQL - Golfinho azul escuro
    mysql: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4Z" fill="#fff" />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill={color} />
      </svg>
    ),
    // TypeScript - Losango azul
    typescript: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 14L12 22L22 14L12 2Z" fill={color} />
        <path d="M12 4L15.5 9H8.5L12 4ZM12 20L8.5 15H15.5L12 20Z" fill="#fff" />
        <path d="M12 10L15.5 15H8.5L12 10Z" fill="#fff" opacity={0.7} />
      </svg>
    ),
    // React - Átomo azul claro
    react: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#61DAFB" opacity={0.1} />
        <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2Z" fill={color} />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill="#61DAFB" />
        <path d="M12 8C10.34 8 9 9.34 9 11C9 12.66 10.34 14 12 14C13.66 14 15 12.66 15 11C15 9.34 13.66 8 12 8Z" fill={color} opacity={0.8} />
      </svg>
    ),
    // React Native - Átomo com "RN"
    reactnative: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#61DAFB" opacity={0.1} />
        <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2Z" fill={color} />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill="#61DAFB" />
        <path d="M12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14Z" fill={color} opacity={0.8} />
      </svg>
    ),
    // Tailwind CSS - Losango ciano
    tailwind: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#06B6D4" opacity={0.9} />
        <path d="M12 12L8 16H16L12 12Z" fill="#fff" opacity={0.6} />
      </svg>
    ),
    // Git - Círculo laranja com ramo
    git: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2Z" fill="#fff" />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill={color} />
        <path d="M12 8C10.34 8 9 9.34 9 11C9 12.66 10.34 14 12 14C13.66 14 15 12.66 15 11C15 9.34 13.66 8 12 8Z" fill={color} opacity={0.8} />
      </svg>
    ),
    // Docker - Baleia azul
    docker: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2Z" fill="#fff" />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill={color} />
      </svg>
    ),
    // TDD - Pirâmide de testes vermelha
    tdd: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L6 6H18L12 2ZM12 22L6 18H18L12 22ZM12 14L6 10H18L12 14Z" fill={color} />
        <path d="M12 10C10.34 10 9 11.34 9 13C9 14.66 10.34 16 12 16C13.66 16 15 14.66 15 13C15 11.34 13.66 10 12 10Z" fill="#fff" />
        <path d="M12 6L8 8H16L12 6Z" fill="#fff" opacity={0.5} />
      </svg>
    ),
    // OpenSpec - Documento azul
    openspec: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#fff" opacity={0.9} />
        <path d="M12 12L8 16H16L12 12Z" fill={color} opacity={0.6} />
      </svg>
    ),
    // Opencode - Código aberto roxo
    opencode: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 12H10V22H14V12H22L12 2Z" fill={color} />
        <path d="M12 6L8 10H16L12 6ZM12 18L8 14H16L12 18Z" fill="#fff" opacity={0.9} />
        <path d="M12 10L8 12H16L12 10ZM12 14L8 16H16L12 14Z" fill="#fff" opacity={0.6} />
      </svg>
    ),
    // HuggingFace - Rosto amarelo
    huggingface: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 6C9.79 6 8 7.79 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 7.79 14.21 6 12 6Z" fill="#fff" />
        <path d="M10 8C10 7.45 10.45 7 11 7C11.55 7 12 7.45 12 8C12 8.55 11.55 9 11 9C10.45 9 10 8.55 10 8Z" fill={color} />
        <path d="M14 8C14 7.45 13.55 7 13 7C12.45 7 12 7.45 12 8C12 8.55 12.45 9 13 9C13.55 9 14 8.55 14 8Z" fill={color} />
        <path d="M11 11C11 11.55 10.55 12 10 12C9.45 12 9 11.55 9 11C9 10.45 9.45 10 10 10C10.55 10 11 10.45 11 11Z" fill="#fff" />
        <path d="M13 11C13 11.55 12.55 12 12 12C11.45 12 11 11.55 11 11C11 10.45 11.45 10 12 10C12.55 10 13 10.45 13 11Z" fill="#fff" />
      </svg>
    ),
    // Playwright - Máscara de teatro preta
    playwright: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2Z" fill="#201B2D" />
        <path d="M8 12C8 10.34 9.34 9 11 9C12.66 9 14 10.34 14 12C14 13.66 12.66 15 11 15C9.34 15 8 13.66 8 12Z" fill="#fff" />
        <path d="M12 8C10.34 8 9 9.34 9 11C9 12.66 10.34 14 12 14C13.66 14 15 12.66 15 11C15 9.34 13.66 8 12 8Z" fill="#201B2D" opacity={0.8} />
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
