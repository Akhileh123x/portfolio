import { motion } from 'framer-motion'

const projects = [
  {
    title: '📝 My Note App',
    subtitle: 'Full-Stack MERN Note-Taking Application',
    tech: 'React.js, Vite, Tailwind CSS, Axios, Node.js, Express.js, MongoDB, Mongoose',
    period: '2026',
    links: {
      github: 'https://github.com/Akhileh123x/MY-NOTE-APP',
    },
    points: [
      'Built a full-stack note-taking web app with complete CRUD — create, view, edit, and delete notes with a clean responsive UI.',
      'Developed fast frontend with React + Vite and Tailwind CSS; integrated REST APIs via Axios for seamless backend communication.',
      'Designed MongoDB schemas with Mongoose for persistent note storage; managed version control with Git and tested APIs with Postman.',
    ],
  },
  {
    title: 'QuickBlog — Full Stack Blogging Platform',
    tech: 'React.js, Node.js, Express.js, MongoDB, Redux, JWT, Tailwind CSS',
    period: 'Jan – Mar 2026',
    links: {
      github: 'https://github.com/Akhileh123x/mern-blog-app',
    },
    points: [
      'Developed a full stack blogging platform with complete frontend development in React.js — dynamic routing, React Hooks, and a mobile-responsive UI built with Tailwind CSS.',
      'Engineered RESTful APIs in Express.js with JWT authentication, authentication middleware for route-level authorization, bcrypt password hashing, and structured JSON error handling.',
      'Designed MongoDB schemas with indexing; managed application-wide state with Redux; integrated a Generative AI API enabling users to draft post content with AI assistance.',
    ],
  },
  {
    title: 'E-Vote: Blockchain-Based Voting System',
    subtitle: 'Blockchain Development | Final Year Academic Project',
    tech: 'React.js, Web3.js, MetaMask, Solidity, Truffle',
    period: 'October 2025 – March 2026',
    links: {
      ieee: '#',
    },
    points: [
      'Developed React.js frontend for blockchain-based e-voting system with responsive UI design.',
      'Integrated MetaMask wallet for secure user authentication and wallet management.',
      'Connected frontend to smart contracts using Web3.js and Truffle framework.',
      'Learned Solidity and smart contract development for understanding blockchain architecture.',
      'Gained practical knowledge of blockchain concepts, Ethereum network, and cryptographic security.',
      'Collaborated with team on blockchain voting system ensuring immutability and security.',
      'Published academic research paper at IEEE Xplore International Conference on Connected Intelligence (CI2A-2026).',
    ],
  },
  {
    title: 'A2Z Stores — Modern E-commerce Frontend',
    subtitle: 'Mini E-Commerce Website',
    tech: 'React.js, JavaScript, Tailwind CSS, React Router DOM, Vite',
    period: '2026',
    links: {
      github: '#',
    },
    points: [
      'Developed a responsive e-commerce frontend application with modern component-based architecture using React.js and Tailwind CSS.',
      'Built dynamic product browsing experience with real-time search, category-based filtering, and reusable product card components.',
      'Implemented client-side routing with React Router, including Home, Products, Product Details, Cart, Checkout, and Payment pages.',
      'Developed dynamic product details pages using route parameters and data-driven rendering with React Hooks.',
      'Built shopping cart functionality with add-to-cart logic, shared state management, and live cart count updates across components.',
      'Designed clean, mobile-responsive UI with promotional sections, offers, category exploration, and modern interactive layouts.',
      'Applied core React concepts including components, props, useState, conditional rendering, event handling, list rendering, filtering, and state lifting.',
    ],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-surface-light/30">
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
              className="bg-surface-light rounded-2xl p-6 border border-surface-lighter/50 hover:border-primary/30 transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                <span className="text-xs text-text-muted bg-surface-lighter/50 px-3 py-1 rounded-full shrink-0">
                  {project.period}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
              {project.subtitle && (
                <p className="text-xs text-accent/80 mb-1">{project.subtitle}</p>
              )}
              <p className="text-xs text-primary/80 mb-4">{project.tech}</p>

              <ul className="space-y-2 mb-6 flex-1">
                {project.points.map((point) => (
                  <li
                    key={point}
                    className="text-sm text-text-muted leading-relaxed flex gap-2"
                  >
                    <span className="text-accent mt-1.5 shrink-0">•</span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex gap-4 pt-4 border-t border-surface-lighter/30">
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
