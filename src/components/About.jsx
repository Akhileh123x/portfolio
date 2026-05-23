import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function SectionTitle({ children }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-3xl md:text-4xl font-bold mb-4"
    >
      {children}
    </motion.h2>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle>
          About{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Me
          </span>
        </SectionTitle>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-10" />

        <div
          ref={ref}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-text-muted leading-relaxed mb-4">
              I'm a final-year B.E. Computer Science and Engineering student at
              KCG College of Technology, Chennai, with a CGPA of 7.5. I'm
              passionate about building full stack web applications that solve
              real-world problems.
            </p>
            <p className="text-text-muted leading-relaxed mb-4">
              I have hands-on experience developing and deploying two MERN stack
              applications, including an IEEE-published blockchain-based voting
              system. My technical toolkit spans React.js, Node.js, Express.js,
              MongoDB, and modern frontend tools like Tailwind CSS and Framer
              Motion.
            </p>
            <p className="text-text-muted leading-relaxed">
              I'm actively seeking a Full Stack / MERN Stack internship or
              fresher role where I can contribute to impactful projects and
              continue growing as a developer.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface-light rounded-2xl p-8 border border-surface-lighter/50"
          >
            <h3 className="text-lg font-semibold mb-6">Quick Facts</h3>
            <div className="space-y-4">
              {[
                { label: 'Location', value: 'Chennai, India' },
                { label: 'Degree', value: 'B.E. CSE (CGPA: 7.5)' },
                { label: 'Graduation', value: '2022 – 2026' },
                { label: 'Published', value: 'IEEE Xplore (CI2A-2026)' },
                { label: 'Email', value: 'akhileshr1004@gmail.com' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-2 border-b border-surface-lighter/30 last:border-0"
                >
                  <span className="text-text-muted text-sm">{item.label}</span>
                  <span className="text-text text-sm font-medium">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
