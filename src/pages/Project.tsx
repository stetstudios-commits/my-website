import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { client, urlFor } from '../lib/sanity'

interface Project {
  title: string
  slug: { current: string }
  category: string
  year?: string
  thesis: string
  shortLine: string
  coverImage: any
  conceptual: boolean
  brief?: any[]
  diagnosis?: any[]
  architecture?: any[]
  identity?: any[]
  gallery?: any[]
  whatThisShows?: string
}

const ProjectPage = () => {
  const { slug } = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [nextProject, setNextProject] = useState<{ title: string; slug: { current: string } } | null>(null)
  const [loading, setLoading] = useState(true)
  const [heroIn, setHeroIn] = useState(false)

  useEffect(() => {
    if (!slug) return

    Promise.all([
      client.fetch(
        `*[_type == "project" && slug.current == $slug][0] {
          title, slug, category, year, thesis, shortLine, coverImage,
          conceptual, brief, diagnosis, architecture, identity, gallery, whatThisShows
        }`,
        { slug }
      ),
      client.fetch(
        `*[_type == "project"] | order(publishedAt desc) { title, slug }`
      ),
    ])
      .then(([current, all]) => {
        setProject(current)
        if (current && all?.length) {
          const idx = all.findIndex((p: any) => p.slug.current === current.slug.current)
          const nxt = all[(idx + 1) % all.length]
          setNextProject(nxt)
        }
        setLoading(false)
        setTimeout(() => setHeroIn(true), 50)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-body text-stet-grey-mid">Loading…</p>
      </main>
    )
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-white pt-32">
        <div className="grid-container">
          <p>Project not found.</p>
          <Link to="/work" className="text-cta mt-4 inline-block">Back to Work</Link>
        </div>
      </main>
    )
  }

  const navTone = project.coverImage?.navTone || 'dark'
  const imgUrl = project.coverImage ? urlFor(project.coverImage).width(2000).url() : ''

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative h-[94vh] min-h-[520px] overflow-hidden bg-black">
        {imgUrl && (
          <img
            src={imgUrl}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out ${
              heroIn ? 'scale-100' : 'scale-105'
            }`}
          />
        )}
        {navTone === 'dark' && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 pointer-events-none" />
        )}
        <h1
          className={`absolute left-6 md:left-12 bottom-12 md:bottom-20 z-10 font-serif text-7xl md:text-[10rem] leading-none text-white transition-all duration-1000 ${
            heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '0.35s' }}
        >
          {project.title}
        </h1>
      </section>

      {/* Body */}
      <section className="px-6 md:px-12 pt-16 md:pt-28 pb-8">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-8 mb-12 border-b border-black/15">
          <div>
            <dt className="text-xs opacity-60 mb-1">Category</dt>
            <dd className="text-sm">{project.category}</dd>
          </div>
          <div>
            <dt className="text-xs opacity-60 mb-1">Year</dt>
            <dd className="text-sm">{project.year || '—'}</dd>
          </div>
          <div>
            <dt className="text-xs opacity-60 mb-1">Status</dt>
            <dd className="text-sm">{project.conceptual ? 'Conceptual' : 'Engagement'}</dd>
          </div>
          <div>
            <dt className="text-xs opacity-60 mb-1">Client</dt>
            <dd className="text-sm">{project.title}</dd>
          </div>
        </dl>

        {project.thesis && (
          <p className="font-serif text-2xl md:text-4xl leading-snug max-w-2xl mb-16">
            {project.thesis}
          </p>
        )}

        {project.brief && (
          <div className="max-w-2xl mb-16 prose font-light">
            <h2 className="text-xs uppercase tracking-wider mb-4">The brief</h2>
            <PortableText value={project.brief} />
          </div>
        )}

        {project.diagnosis && (
          <div className="max-w-2xl mb-16 prose font-light">
            <h2 className="text-xs uppercase tracking-wider mb-4">The diagnosis</h2>
            <PortableText value={project.diagnosis} />
          </div>
        )}

        {project.architecture && (
          <div className="max-w-2xl mb-16 prose font-light">
            <h2 className="text-xs uppercase tracking-wider mb-4">The architecture</h2>
            <PortableText value={project.architecture} />
          </div>
        )}

        {project.identity && (
          <div className="max-w-2xl mb-16 prose font-light">
            <h2 className="text-xs uppercase tracking-wider mb-4">The identity</h2>
            <PortableText value={project.identity} />
          </div>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <div className="mb-16 space-y-4">
            {project.gallery.map((img: any, i: number) => (
              <img
                key={i}
                src={urlFor(img).width(1800).url()}
                alt=""
                className="w-full"
              />
            ))}
          </div>
        )}

        {project.whatThisShows && (
          <div className="max-w-2xl mb-16">
            <h2 className="text-xs uppercase tracking-wider mb-4">What this shows</h2>
            <p className="font-light text-lg">{project.whatThisShows}</p>
          </div>
        )}
      </section>

      {nextProject && (
        <Link
          to={`/work/${nextProject.slug.current}`}
          className="block border-t border-black/15 px-6 md:px-12 py-16 md:py-24 hover:bg-black/[0.02] transition-colors"
        >
          <span className="text-xs opacity-60 block mb-2">Next project</span>
          <span className="font-serif italic text-4xl md:text-6xl">{nextProject.title}</span>
        </Link>
      )}
    </main>
  )
}

export default ProjectPage
