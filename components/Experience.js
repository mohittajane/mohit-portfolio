import { motion } from 'framer-motion'

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="bg-slate-50 py-20"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.26em] text-slate-500">Professional background</p>
          <h2 className="section-title mt-3">Experience & Professional Certifications</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft"
          >
            <h3 className="text-xl font-semibold text-slate-950">Software Developer Intern</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-500">Pravara Infotech Pvt Ltd • Aug 2025 – Oct 2025</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Completed a focused software development internship, working on business applications and backend systems with practical delivery experience.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li>Developed and maintained backend services for internal enterprise applications.</li>
              <li>Improved code quality through modular design, testing, and documentation.</li>
              <li>Collaborated with product and engineering teams to ship production-ready features.</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft"
          >
            <h3 className="text-xl font-semibold text-slate-950">Professional Certifications</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Generative AI — Google SkillBoost</li>
              <li>Python (Basic) — HackerRank</li>
              <li>HTML Training — IIT Bombay</li>
              <li>Time Management & Productivity — Coursera</li>
              <li>Microsoft Learning Certifications</li>
              <li>LinkedIn Learning Certifications</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
