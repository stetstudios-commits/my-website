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

const Project = () => {
  const { slug } = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return

    client
      .fetch(
        `*[_type == "project" && slug.current == $slug][0] {
          title,
          slug,
          category,
          year,
          thesis,
          shortLine,
          coverImage,
          conceptual,
          brief,
          diagnosis,
          architecture,
          identity,
          gallery,
          whatThisShows
        }`,
        { slug }
      )
      .then((data) => {
        setProject(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <main className="min-h-screen bg-white pt-32">
        <div className="grid-container">
          <p className="text-body text-stet-grey-mid">Loading…</p>
        </div>
      </main>
    )
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-white pt-32">
        <div className="grid-container">
          <p className="text-body">Project not found.</p>
          <Link to="/work" className="text-cta mt-4 inline-block">
            Back to Work
          </Link>
        </div>
      </main>
    )
  }

  const navTone = project.coverImage?.navTone || 'dark'
  const titleColor = navTone === 'dark' ? 'text-white' : 'text-stet-black'

  return (
    <main className="bg-white">
      {/* Full-bleed opening */}
      <section className="relative min-h-screen flex items-end">
        {project.coverImage && (
          <img
            src={urlFor(project.coverImage).width(2000).url()}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {navTone === 'dark' && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
        )}
        <div className="relative z-10 grid-container pb-16">
          <h1 className={`text-hero ${titleColor}`}>{project.title}</h1>
        </div>
      </section>

      {/* Label line */}
      <section className="border-t border-stet-grey-light py-8">
        <div className="grid-container">
          <p className="text-label text-stet-grey-mid">
            {project.title}, {project.category}
            {project.conceptual && ', Conceptual'}
            {project.year && `, ${project.year}`}
          </p>
        </div>
      </section>

      {/* Sections */}
      <div className="grid-container py-16 space-y-20 max-w-3xl">
        {project.thesis && (
          <p className="font-primary font-light italic text-2xl md:text-3xl text-stet-black">
            {project.thesis}
          </p>
        )}

        {project.brief && (
          <section>
            <h2 className="text-label mb-4">The brief</h2>
            <div className="prose font-primary font-light text-lg">
              <PortableText value={project.brief} />
            </div>
          </section>
        )}

        {project.diagnosis && (
          <section>
            <h2 className="text-label mb-4">The diagnosis</h2>
            <div className="prose font-primary font-light text-lg">
              <PortableText value={project.diagnosis} />
            </div>
          </section>
        )}

        {project.architecture && (
          <section>
            <h2 className="text-label mb-4">The architecture</h2>
            <div className="prose font-primary font-light text-lg">
              <PortableText value={project.architecture} />
            </div>
          </section>
        )}

        {project.identity && (
          <section>
            <h2 className="text-label mb-4">The identity</h2>
            <div className="prose font-primary font-light text-lg">
              <PortableText value={project.identity} />
            </div>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section>
            <h2 className="text-label mb-6">The system in use</h2>
            <div className="space-y-8">
              {project.gallery.map((img: any, i: number) => (
                <img
                  key={i}
                  src={urlFor(img).width(1600).url()}
                  alt=""
                  className="w-full"
                />
              ))}
            </div>
          </section>
        )}

        {project.whatThisShows && (
          <section>
            <h2 className="text-label mb-4">What this shows</h2>
            <p className="font-primary font-light text-lg">{project.whatThisShows}</p>
          </section>
        )}
      </div>

      {/* Close */}
      <section className="border-t border-stet-grey-light py-16">
        <div className="grid-container">
          <Link to="/work" className="text-cta">
            All work <span className="cta-arrow">→</span>
          </Link>
          <p className="mt-8 font-primary font-light text-lg max-w-[480px]">
            Start with a Brand Audit. It shows where your brand and your business have drifted apart, before you commit to anything larger.
          </p>
          <Link to="/contact" className="text-cta mt-4 inline-block">
            Book a Brand Audit <span className="cta-arrow">→</span>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Project
