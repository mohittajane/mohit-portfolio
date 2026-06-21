import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

const projects = [
  {
    title: 'AI Night Patrolling System',
    desc: 'AI-enabled surveillance platform built with computer vision and machine learning for reliable night-time monitoring.',
    tech: ['Python', 'OpenCV', 'Machine Learning', 'AI'],
  },
  {
    title: 'Digital Banking System',
    desc: 'Secure banking application supporting account management, transactions, authentication, and customer workflows.',
    tech: ['Java', 'Spring Boot', 'MySQL'],
  },
  {
    title: 'Student Management System',
    desc: 'Modern academic records platform with role-based access, reporting, and data-driven student workflows.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Database'],
  },
  {
    title: 'Intrusion Detection System',
    desc: 'Network security solution using machine learning to detect suspicious activity and reduce false positives.',
    tech: ['Python', 'Scikit-Learn', 'Security'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader title="Featured work" subtitle="Projects" />
        <div className="grid gap-8 xl:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-soft"
            >
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{index + 1}. Featured Project</p>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950">{project.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{project.desc}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
