import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

export default function About() {
  return (
    <motion.section
      id="about"
      className="bg-slate-50 py-20"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <SectionHeader title="Professional summary" subtitle="About" />
        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 sm:p-10 shadow-soft">
            <p className="text-base leading-7 text-slate-700 sm:text-lg sm:leading-9">
              I build production-ready software and AI-enabled systems that solve business problems with strong engineering, clean architecture, and thoughtful product design. My work blends backend engineering, full stack delivery, and modern automation to create measurable outcomes.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                'Software Development',
                'Artificial Intelligence',
                'Backend Architecture',
                'Full Stack Delivery',
                'Problem Solving',
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-950">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-soft">
              <div id="education" />
              <h3 className="text-xl font-semibold text-slate-950">Education</h3>
              <ul className="mt-4 space-y-4 text-slate-600">
                <li>
                  <p className="font-semibold text-slate-950">B.Tech Computer Science Engineering</p>
                  <p className="text-sm text-slate-500">Pimpri Chinchwad University • 2023 – 2026 • CGPA: 8.63</p>
                </li>
                <li>
                  <p className="font-semibold text-slate-950">Diploma Computer Technology</p>
                  <p className="text-sm text-slate-500">Amrutvahini Polytechnic, Sangamner • 2021 – 2023 • 80%</p>
                </li>
                <li>
                  <p className="font-semibold text-slate-950">Higher Secondary Education</p>
                  <p className="text-sm text-slate-500">K.B.P.V Ashwi K.D • 2019 – 2021 • 77.83%</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
