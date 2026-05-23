import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase text-primary bg-primary/10 rounded-full border border-primary/20">
            Full Stack Developer | React Engineer
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Akhilesh R
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I build responsive full stack web applications with React, Node.js,
          and MongoDB. IEEE-published developer focused on clean UI and
          scalable backends.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            View Projects
          </a>
          <a
            href="#about"
            className="px-8 py-3 border border-surface-lighter hover:border-primary/50 text-text rounded-full text-sm font-medium transition-all"
          >
            About Me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            className="px-8 py-3 border border-accent/30 hover:border-accent text-accent rounded-full text-sm font-medium transition-all"
          >
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 flex items-center justify-center gap-6 text-text-muted"
        >
          <a
            href="mailto:akhileshr1004@gmail.com"
            className="hover:text-primary transition-colors text-sm"
          >
            akhileshr1004@gmail.com
          </a>
          <span className="w-1 h-1 rounded-full bg-surface-lighter" />
          <a
            href="https://linkedin.com/in/akhileshr"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors text-sm"
          >
            LinkedIn
          </a>
          <span className="w-1 h-1 rounded-full bg-surface-lighter" />
          <a
            href="https://github.com/Akhileh123x"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors text-sm"
          >
            GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
