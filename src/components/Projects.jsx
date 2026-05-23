import { motion } from 'framer-motion'

const projectColors = [
  'from-cyan-500/20 to-blue-500/20',
  'from-violet-500/20 to-purple-500/20',
  'from-emerald-500/20 to-teal-500/20',
  'from-orange-500/20 to-rose-500/20',
]

const projectIcons = ['📝', '✍️', '🗳️', '🛒']

const projects = [
  {
    title: 'My Note App',
    subtitle: 'Full-Stack MERN Note-Taking Application',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    period: '2026',
    links: {
      github: 'https://github.com/Akhileh123x/MY-NOTE-APP',
    },
    points: [
      'Built full-stack CRUD note-taking app with React + Vite frontend and Express/MongoDB backend',
      'Designed REST APIs with Axios integration and Mongoose schema modeling',
      'Deployed with Git version control and API testing via Postman',
    ],
  },
  {
    title: 'QuickBlog',
    subtitle: 'Full Stack Blogging Platform',
    tech: ['React.js', 'Redux', 'JWT', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    period: 'Jan – Mar 2026',
    links: {
      github: 'https://github.com/Akhileh123x/mern-blog-app',
    },
    points: [
      'Built JWT-authenticated blogging platform with React.js, Redux, and Tailwind CSS',
      'Engineered REST APIs with Express.js — authentication middleware, bcrypt, and JSON error handling',
      'Integrated AI-powered blog drafting and designed indexed MongoDB schemas',
    ],
  },
  {
    title: 'E-Vote',
    subtitle: 'Blockchain Voting System · IEEE Published',
    tech: ['React.js', 'Web3.js', 'MetaMask', 'Solidity', 'Truffle'],
    period: 'Oct 2025 – Mar 2026',
    links: {
      ieee: '#',
    },
    points: [
      'Built React.js frontend for blockchain-based e-voting system with Web3.js + MetaMask integration',
      'Wired frontend to Ethereum smart contracts via Truffle for tamper-proof voting',
      'Published research paper at IEEE Xplore (CI2A-2026 International Conference)',
    ],
  },
  {
    title: 'A2Z Stores',
    subtitle: 'Modern E-commerce Frontend',
    tech: ['React.js', 'React Router', 'Tailwind CSS', 'Vite'],
    period: '2026',
    links: {
      github: '#',
    },
    points: [
      'Built responsive e-commerce frontend with React component architecture and Tailwind CSS',
      'Implemented React Router across 6 pages with dynamic product details and cart state management',
      'Added real-time search, category filtering, and conditional payment UI (Card/UPI/COD)',
    ],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6 bg-surface-light/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Featured{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-surface-light rounded-2xl border border-surface-lighter/50 hover:border-primary/30 transition-all duration-300 group flex flex-col overflow-hidden"
            >
              <div className={`h-32 bg-gradient-to-br ${projectColors[i]} flex items-center justify-center text-4xl`}>
                {projectIcons[i]}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <span className="text-xs text-text-muted bg-surface-lighter/50 px-3 py-1 rounded-full shrink-0">
                    {project.period}
                  </span>
                </div>
                {project.subtitle && (
                  <p className="text-xs text-accent/80 mb-3">{project.subtitle}</p>
                )}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-surface-lighter/50 rounded text-[11px] text-primary/80">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1.5 mb-5 flex-1">
                  {project.points.map((point) => (
                    <li key={point} className="text-sm text-text-muted leading-relaxed flex gap-2">
                      <span className="text-accent mt-1.5 shrink-0">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3 pt-4 border-t border-surface-lighter/30">
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-text-muted hover:text-primary transition-colors flex items-center gap-1.5"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Source Code
                  </a>
                  <a
                    href="#"
                    className="text-xs text-text-muted hover:text-accent transition-colors flex items-center gap-1.5"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
