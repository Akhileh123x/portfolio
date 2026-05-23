import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Languages',
    skills: ['JavaScript (ES6+)', 'Python', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    skills: [
      'React.js',
      'Redux',
      'React Hooks',
      'Tailwind CSS',
      'Responsive Web Design',
    ],
  },
  {
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST API Design',
      'JWT Authentication',
      'bcrypt',
    ],
  },
  {
    title: 'Database & Tools',
    skills: [
      'MongoDB',
      'MySQL',
      'Git / GitHub',
      'Postman',
      'Vercel / Render',
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-surface-light/30">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Technical{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Skills
          </span>
        </motion.h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={itemVariants}
              className="bg-surface-light rounded-2xl p-6 border border-surface-lighter/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <h3 className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 group-hover:text-accent transition-colors">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-surface-lighter/50 rounded-lg text-xs text-text-muted group-hover:text-text transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
