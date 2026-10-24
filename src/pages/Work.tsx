import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { client, urlFor } from '../lib/sanity'

interface Project {
  _id: string
  title: string
  slug: { current: string }
  category: string
  shortLine: string
  coverImage: any
  conceptual: boolean
  year?: string
}

const STEP = 0.9

const Work = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState(0)
  const seqRef = useRef<HTMLDivElement>(null)
  const [vh, setVh] = useState(window.innerHeight)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "project"] | order(publishedAt desc) {
          _id,
          title,
          slug,
          category,
          shortLine,
          coverImage,
          conceptual,
          year
        }`
      )
      .then((data) => {
        setProjects(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const onResize = () => setVh(window.innerHeight)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!projects.length || !seqRef.current) return

    const onScroll = () => {
      const rect = seqRef.current!.getBoundingClientRect()
      const scrolled = Math.max(0, -rect.top)
      const next = Math.min(
        projects.length - 1,
        Math.max(0, Math.floor(scrolled / (vh * STEP) + 0.4))
      )
      setActive(next)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [projects, vh])

  if (loading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-body text-stet-grey-mid">Loading work…</p>
      </main>
    )
  }

  if (!projects.length) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-body">No projects yet.</p>
      </main>
    )
  }

  const seqHeight = `calc(100vh + ${(projects.length - 1) * 90}vh + 30vh)`

  return (
    <main className="bg-white">
      <section
        ref={seqRef}
        style={{ height: seqHeight }}
        className="relative"
        aria-label="Selected work"
      >
        <div className="sticky top-0 h-screen overflow-hidden bg-black">
          {projects.map((project, i) => {
            const isOn = i === active
            const tone = project.coverImage?.navTone || 'dark'
            const imgUrl = project.coverImage
              ? urlFor(project.coverImage).width(2000).url()
              : ''

            return (
              <article
                key={project._id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isOn ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
              >
                {imgUrl && (
                  <img
                    src={imgUrl}
                    alt=""
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1.9s] ease-out ${
                      isOn ? 'scale-100' : 'scale-105'
                    }`}
                  />
                )}
                {tone === 'dark' && (
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 pointer-events-none" />
                )}
                <div className="absolute left-6 md:left-12 bottom-16 md:bottom-24 z-10 max-w-[90vw] md:max-w-xl text-white">
                  <h2
                    className={`font-serif text-6xl md:text-8xl leading-none transition-all duration-700 ${
                      isOn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: isOn ? '0.35s' : '0s' }}
                  >
                    {project.title}
                  </h2>
                  <p
                    className={`mt-4 font-serif italic text-xl md:text-2xl max-w-md transition-all duration-700 ${
                      isOn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: isOn ? '0.55s' : '0s' }}
                  >
                    {project.shortLine}
                  </p>
                  <Link
                    to={`/work/${project.slug.current}`}
                    className={`inline-block mt-6 text-sm uppercase tracking-wider border-b border-white pb-1 transition-all duration-700 ${
                      isOn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: isOn ? '0.75s' : '0s' }}
                  >
                    View case study
                  </Link>
                </div>
              </article>
            )
          })}

          {/* Right rail */}
          <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-end gap-4">
            {projects.map((project, i) => (
              <button
                key={project._id}
                type="button"
                onClick={() => {
                  const top = seqRef.current!.offsetTop + i * vh * STEP + 2
                  window.scrollTo({ top, behavior: 'smooth' })
                }}
                className={`flex items-center gap-3 text-white text-xs tracking-wider transition-opacity ${
                  i === active ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <span className="hidden md:inline">{project.title}</span>
                <span
                  className={`block h-px bg-white transition-all ${
                    i === active ? 'w-10' : 'w-4'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-32 md:py-48">
        <div className="grid-container">
          <h2 className="font-serif italic text-4xl md:text-6xl max-w-lg mb-10">
            Every engagement starts with a Brand Audit.
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-black text-white px-8 py-4 text-sm uppercase tracking-wider border border-black hover:bg-transparent hover:text-black transition-colors"
          >
            Start a Brand Audit
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Work
