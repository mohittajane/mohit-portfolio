import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="bg-white pt-16" id="top">
      <div className="mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Software Developer</p>
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-slate-950/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-slate-700 ring-1 ring-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
              Product-focused software, AI & backend delivery
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Mohit Ashok Tajane
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Building reliable software solutions through clean code, practical engineering, and continuous learning.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:px-7 sm:py-4 sm:text-base">
                View Projects
              </a>
              <a href="#experience" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300 sm:px-7 sm:py-4 sm:text-base">
                Experience
              </a>
              <a href="/Mohit%20Ashok%20Tajane%20Resume.pdf" download className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300 sm:px-7 sm:py-4 sm:text-base">
                Download Resume
              </a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300 sm:px-7 sm:py-4 sm:text-base">
                Contact Me
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {[
                { label: 'Location', value: 'Pune, Maharashtra, India' },
                { label: 'Focus', value: 'Backend · Full Stack · AI' },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{item.label}</p>
                  <p className="mt-3 text-xl font-semibold text-slate-950">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50 p-4 shadow-soft"
          >
            <div className="rounded-[28px] overflow-hidden bg-white">
              <img
                src="/profile.jpg"
                alt="Mohit Ashok Tajane"
                className="block w-full h-[300px] sm:h-[360px] md:h-[440px] lg:h-[520px] object-cover object-top"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-6 bottom-6 h-20 rounded-[28px] bg-gradient-to-t from-slate-950/10 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
