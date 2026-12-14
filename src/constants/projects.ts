export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  stack: string[]
  language: string
  repository: string
  /** Repositórios adicionais (ex.: web + mobile do mesmo projeto). */
  repositories?: ProjectLink[]
  homepage?: string
  featured: boolean
  stars: number
  forks: number
  updatedAt: string
  caseStudy?: boolean
}

export const projects: Project[] = [
  {
    id: 'goski',
    title: 'GOSKI',
    description:
      'Rede social em produção (web em Laravel e mobile em React Native) com moderação e recomendação de conteúdo via Google Cloud Vision: a cada post enviado, um webhook chama a API do Google, que retorna tags para recomendação e um ranking de probabilidade de conteúdo indevido — probabilidade alta é negada automaticamente, baixa é aprovada e a faixa intermediária vai para decisão do administrador em um dashboard.',
    longDescription:
      'O GOSKI é uma rede social em produção, dividida em uma API e painel administrativo em Laravel e um aplicativo mobile em React Native. A cada post enviado, um webhook consome a API do Google Cloud Vision, que devolve tags para o sistema de recomendação e um ranking de probabilidade de conteúdo indevido: posts com probabilidade alta são negados automaticamente, posts com probabilidade baixa são aprovados e a faixa intermediária vai para decisão do administrador no dashboard. O projeto roda em produção com Docker, banco de dados, autenticação e moderação.',
    stack: [
      'Laravel',
      'React Native',
      'TypeScript',
      'PHP',
      'MySQL',
      'REST API',
      'Expo',
      'Axios',
      'AsyncStorage',
      'Docker',
    ],
    language: 'PHP & TypeScript',
    repository: 'https://github.com/GOSKI-Gallery/GOSKI-Laravel',
    repositories: [
      {
        label: 'Web',
        url: 'https://github.com/GOSKI-Gallery/GOSKI-Laravel',
      },
      {
        label: 'Mobile',
        url: 'https://github.com/GOSKI-Gallery/GOSKI-Mobile',
      },
    ],
    homepage: 'https://goski.carlosgoulart.stream',
    featured: true,
    stars: 1,
    forks: 0,
    updatedAt: '2026-10-24',
    caseStudy: true,
  },
  {
    id: 'macro-to-pr',
    title: 'macro-to-pr',
    description:
      'Plataforma de orquestração assistida por IA para transformar demandas de desenvolvimento em tarefas revisáveis e Pull Requests.',
    longDescription:
      'Sistema que utiliza IA para converter requisitos de desenvolvimento em tarefas estruturadas, com fluxo de revisão independente e governança humana. Foco em automação de processos de engenharia de software.',
    stack: ['TypeScript', 'Node.js', 'OpenAI API', 'GitHub API', 'TDD'],
    language: 'TypeScript',
    repository: 'https://github.com/CarlosEGoulart/macro-to-pr',
    homepage: undefined,
    featured: true,
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-18',
    caseStudy: true,
  },
  {
    id: 'goulart-sdd',
    title: 'goulart-sdd',
    description:
      'Workflow de desenvolvimento orientado por especificações (Spec-Driven Development) com TDD, reviews independentes e governança human-in-the-loop.',
    longDescription:
      'Metodologia e ferramentas para SDD baseada em OpenSpec, incluindo TDD, revisões independentes e governança com participação humana. Demonstrando maturidade em práticas de engenharia de software.',
    stack: ['OpenSpec', 'TDD', 'Git', 'Code Review', 'Governança'],
    language: 'Documentação',
    repository: 'https://github.com/CarlosEGoulart/goulart-sdd',
    homepage: undefined,
    featured: true,
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-18',
    caseStudy: true,
  },
  {
    id: 'aiclip',
    title: 'AiClip',
    description: 'Projeto recente desenvolvido em PHP.',
    longDescription:
      'Projeto de automação e integração desenvolvido em PHP, focado em soluções práticas para problemas do dia a dia.',
    stack: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    language: 'PHP',
    repository: 'https://github.com/CarlosEGoulart/AiClip',
    homepage: undefined,
    featured: true,
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-24',
    caseStudy: false,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
