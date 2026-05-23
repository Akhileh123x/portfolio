import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Education,{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Certifications & Awards
          </span>
        </motion.h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Education
            </h3>
            <div className="bg-surface-light rounded-2xl p-6 border border-surface-lighter/50">
              <h4 className="font-semibold text-text">
                B.E. Computer Science and Engineering
              </h4>
              <p className="text-sm text-primary mt-1">
                KCG College of Technology, Chennai
              </p>
              <div className="flex items-center gap-4 mt-3 text-sm text-text-muted">
                <span>CGPA: 7.5</span>
                <span className="w-1 h-1 rounded-full bg-surface-lighter" />
                <span>2022 – 2026</span>
              </div>
            </div>
            <div className="bg-surface-light rounded-2xl p-6 border border-surface-lighter/50 mt-4">
              <h4 className="font-semibold text-text">
                HSC (12th Grade)
              </h4>
              <p className="text-sm text-primary mt-1">
                M. S. Higher Secondary School (MSHSS), Ranni
              </p>
              <div className="flex items-center gap-4 mt-3 text-sm text-text-muted">
                <span>87%</span>
              </div>
            </div>
            <div className="bg-surface-light rounded-2xl p-6 border border-surface-lighter/50 mt-4">
              <h4 className="font-semibold text-text">
                SSLC (10th Grade)
              </h4>
              <p className="text-sm text-primary mt-1">
                Sacred Heart High School
              </p>
              <div className="flex items-center gap-4 mt-3 text-sm text-text-muted">
                <span>95%</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Certifications & Awards
            </h3>
            <div className="space-y-4">
              {[
                {
                  title: 'IEEE Xplore Published Author — Blockchain Voting System Research Paper',
                  issuer: 'CI2A-2026 International Conference',
                  date: 'Mar 2026',
                },
                {
                  title: 'Introduction to Generative AI Certification',
                  issuer: 'Simplilearn (Powered by Google Cloud)',
                  date: 'Oct 2025',
                },
                {
                  title: 'Google for Education AI Implementation Program — Student AI Masterclass',
                  issuer: 'upEducators',
                  date: 'Mar 2026',
                },
                {
                  title: 'Ethics and Project Management Course Completion',
                  issuer: 'Infosys Springguard',
                  date: 'Feb 2026',
                },
                {
                  title: 'TCS ION Career Edge — Young Professional Program',
                  issuer: 'Tata Consultancy Services',
                  date: 'Nov 2025',
                },
                {
                  title: 'Python Fundamentals Course Completion',
                  issuer: 'Infosys Springguard',
                  date: 'Feb 2023',
                },
              ].map((cert) => (
                <div
                  key={cert.title}
                  className="bg-surface-light rounded-2xl p-5 border border-surface-lighter/50 hover:border-accent/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-medium text-sm text-text">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-text-muted mt-1">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="text-xs text-text-muted bg-surface-lighter/50 px-3 py-1 rounded-full shrink-0">
                      {cert.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Languages
            </h3>
            <div className="bg-surface-light rounded-2xl p-6 border border-surface-lighter/50">
              <div className="space-y-4">
                {[
                  { lang: 'English', level: 'Fluent (Read, Write, Speak)' },
                  { lang: 'Malayalam', level: 'Fluent (Read, Write, Speak)' },
                  { lang: 'Tamil', level: 'Conversational (Speak)' },
                  { lang: 'Hindi', level: 'Conversational (Speak)' },
                ].map((item) => (
                  <div
                    key={item.lang}
                    className="flex items-center justify-between py-2 border-b border-surface-lighter/30 last:border-0"
                  >
                    <span className="font-medium text-sm text-text">
                      {item.lang}
                    </span>
                    <span className="text-xs text-text-muted">
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
