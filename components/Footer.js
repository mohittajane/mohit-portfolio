import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-slate-200 bg-white py-10 text-slate-600"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:px-10 lg:px-12 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-slate-500">Mohit Ashok Tajane</p>
          <p className="mt-3 text-sm text-slate-700">Software Developer | Computer Science Engineer</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href="https://www.linkedin.com/in/mohit-tajane-01848a292" target="_blank" rel="noreferrer" className="text-slate-600 transition hover:text-slate-950">LinkedIn</a>
          <a href="https://github.com/mohittajane" target="_blank" rel="noreferrer" className="text-slate-600 transition hover:text-slate-950">GitHub</a>
          <a href="#contact" className="text-slate-600 transition hover:text-slate-950">Contact</a>
        </div>
      </div>
      <div className="mt-10 text-center text-sm text-slate-500">© {new Date().getFullYear()} Mohit Ashok Tajane. All rights reserved.</div>
    </motion.footer>
  )
}
