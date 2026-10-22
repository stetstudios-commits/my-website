import { useEffect, useState } from 'react'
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

const Work = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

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

  if (loading) {
    return (
      <main className="min-h-screen bg-white pt-32">
        <div className="grid-container">
          <p className="text-body text-stet-grey-mid">Loading work…</p>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-white">
      <section className="min-h-[50vh] flex flex-col justify-end pt-32 pb-16">
        <div className="grid-container">
          <h1 className="text-hero text-stet-black mb-6">Work</h1>
          <p className="font-primary font-light text-lg text-stet-black max-w-[640px]">
            Each project here is a conceptual study, built through the full five phases to show the method at depth. Client engagements will join them as they are published.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="grid-container space-y-24">
          {projects.map((project) => (
            <Link
              key={project._id}
              to={`/work/${project.slug.current}`}
              className="block group"
            >
              {project.coverImage && (
                <div className="aspect-[16/9] overflow-hidden mb-6 bg-stet-grey-light">
                  <img
                    src={urlFor(project.coverImage).width(1600).url()}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl md:text-4xl font-primary text-stet-black">
                  {project.title}
                </h2>
                <p className="text-label text-stet-grey-mid">
                  {project.category}
                  {project.conceptual && ' · Conceptual'}
                  {project.year && ` · ${project.year}`}
                </p>
                <p className="font-primary font-light text-lg text-stet-black max-w-[640px] mt-2">
                  {project.shortLine}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Work
