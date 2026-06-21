import { motion } from 'framer-motion'

export default function SectionHeader({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="mb-10 flex flex-col gap-3"
    >
      <div className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-slate-500">
        <span className="h-px w-10 bg-slate-200" />
        {subtitle}
      </div>
      <h2 className="section-title">{title}</h2>
    </motion.div>
  )
}
