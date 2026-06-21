import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

export default function GitHubStats() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'mohittajane'

  return (
    <section id="github" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader title="GitHub activity" subtitle="Open source & contributions" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="grid gap-8"
        >
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-soft">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">GitHub username</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">@{username}</p>
                </div>
                <motion.a
                  href={`https://github.com/${username}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  whileHover={{ scale: 1.02 }}
                >
                  View profile
                </motion.a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Contributions', value: 'Active' },
                  { label: 'Repositories', value: 'Public & private' },
                  { label: 'Top languages', value: 'Python, Java, JS' },
                  { label: 'Activity', value: 'Regular commits' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="rounded-3xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{item.label}</p>
                    <p className="mt-3 text-xl font-semibold text-slate-950">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
