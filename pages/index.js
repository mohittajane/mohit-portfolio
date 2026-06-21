import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import GitHubStats from '../components/GitHubStats'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mohittajane.com'

  return (
    <div className="min-h-screen bg-white text-slate-950" id="top">
      <Head>
        <title>Mohit Tajane | Software Developer</title>
        <meta
          name="description"
          content="Mohit Tajane is a software developer and AI engineer building scalable backend systems, intelligent automation, and polished web products."
        />
        <meta
          name="keywords"
          content="Mohit Tajane, Software Developer, AI Engineer, Full Stack Developer, Backend Engineer, Java, Python, Next.js, React"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mohit Tajane | Software Developer" />
        <meta
          property="og:description"
          content="Professional engineer delivering scalable software systems, AI-enabled products, and recruiter-ready developer portfolios."
        />
        <meta property="og:image" content={`${siteUrl}/og-image.svg`} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:site_name" content="Mohit Tajane Portfolio" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mohit Tajane | Software Developer" />
        <meta
          name="twitter:description"
          content="Professional engineer delivering scalable software systems, AI-enabled products, and recruiter-ready developer portfolios."
        />
        <meta name="twitter:image" content={`${siteUrl}/og-image.svg`} />
        <link rel="icon" href="/favicon.ico" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Mohit Ashok Tajane',
              alternateName: 'Mohit Tajane',
              jobTitle: 'Software Developer | AI Engineer | Full Stack Engineer',
              url: siteUrl,
              email: 'mailto:mohittajane@gmail.com',
              telephone: '+919579232395',
              sameAs: [
                'https://www.linkedin.com/in/mohit-tajane-01848a292',
                'https://github.com/mohittajane',
              ],
            }),
          }}
        />
      </Head>

      <Header />
      <main className="py-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <GitHubStats />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
