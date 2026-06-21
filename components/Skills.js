import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Java', 'Python', 'Ruby'],
  },
  {
    title: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Databases',
    items: ['SQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Thonny'],
  },
  {
    title: 'Computer Science Fundamentals',
    items: ['Data Structures', 'Algorithms', 'Problem Solving', 'OOP'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12"
      >
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.26em] text-slate-500">Core capabilities</p>
          <h2 className="section-title mt-3">Skills</h2>
          <p className="mt-4 max-w-3xl text-slate-600">A solid stack for building practical software systems, scalable applications, and efficient backend processes.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{group.title}</p>
              <div className="mt-6 space-y-3">
                {group.items.map((skill) => (
                  <div key={skill} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
