import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.26em] text-slate-500">Let’s connect</p>
          <h2 className="section-title mt-3">Contact</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-soft"
          >
            <p className="text-lg font-medium text-slate-950">Reach out for product-focused engineering roles, AI collaborations, or software delivery conversations.</p>
            <div className="mt-8 space-y-5 text-sm text-slate-600">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Email</p>
                <p className="mt-2 text-base font-semibold text-slate-950">mohittajane@gmail.com</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Phone</p>
                <p className="mt-2 text-base font-semibold text-slate-950">+91 95792 32395</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/mohit-tajane-01848a292"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-base font-semibold text-slate-950 hover:text-slate-700"
                >
                  linkedin.com/in/mohit-tajane-01848a292
                </a>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">GitHub</p>
                <a
                  href="https://github.com/mohittajane"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-base font-semibold text-slate-950 hover:text-slate-700"
                >
                  github.com/mohittajane
                </a>
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="mailto:mohittajane@gmail.com"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:px-7 sm:py-4"
              >
                Email Me
              </a>
              <a
                href="https://wa.me/919579232395"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300 sm:px-7 sm:py-4"
              >
                WhatsApp
              </a>
              <a
                href="/Mohit%20Ashok%20Tajane%20Resume.pdf"
                download
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300 sm:px-7 sm:py-4"
              >
                Download Resume
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.12 }}
            action="mailto:mohittajane@gmail.com"
            className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-soft"
          >
            <div className="grid gap-6">
              <div>
                <label className="text-sm uppercase tracking-[0.22em] text-slate-500">Name</label>
                <input
                  name="name"
                  required
                  className="mt-3 block w-full rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-950 outline-none transition focus:border-slate-400"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="text-sm uppercase tracking-[0.22em] text-slate-500">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="mt-3 block w-full rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-950 outline-none transition focus:border-slate-400"
                  placeholder="Your email address"
                />
              </div>
              <div>
                <label className="text-sm uppercase tracking-[0.22em] text-slate-500">Message</label>
                <textarea
                  name="message"
                  rows="6"
                  required
                  className="mt-3 block w-full rounded-3xl border border-slate-200 bg-slate-50 p-4 text-slate-950 outline-none transition focus:border-slate-400"
                  placeholder="Tell me about your opportunity"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Send message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
