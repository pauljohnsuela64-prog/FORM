import { ArchitecturalImage } from '../../components/primitives'
import { plates, projects, type Project } from '../../content/catalog'
import { SpatialStudy } from './SpatialStudy'
import { stories } from '../../content/stories'
import { projectPath } from '../../utils/routes'

export function ProjectStudy({project}: {project: Project}) {
  const story = stories[project.slug]
  const cover = plates.get(project.cover)!
  const reference = story.reference && plates.get(story.reference.key)
  const index = projects.indexOf(project)
  const previous = projects.at(index-1)!
  const next = projects[(index+1)%projects.length]

  return <article className="case">
    <div className="case-heading">
      <div>
        <span className="label">Fictional study &nbsp; / &nbsp; {project.number}</span>
        <h1>{project.title}</h1>
      </div>
      <div className="case-links">
        <a href="#concept">Read the study <span aria-hidden="true">↓</span></a>
        <a href="#plan">Floor plan ↓</a>
      </div>
    </div>

    <figure>
      <div className="vista"><div className="portal">
        <ArchitecturalImage plate={cover}/>
      </div></div>
      <figcaption><span>01 &nbsp; / &nbsp; {project.concept}</span>
        <span>Reference · {cover.credit} / Unsplash</span></figcaption>
    </figure>

    <section id="concept" className="case-grid">
      <dl>
        <dt>Discipline</dt><dd>{project.disciplines.join(' & ')}</dd>
        <dt>Typology</dt><dd>{project.category}</dd>
        <dt>Proposed materials</dt><dd>{project.materials.join(' · ')}</dd>
      </dl>
      <div>
        <h2>{story.question}</h2>
        <p>{story.response}</p>
      </div>
    </section>

    <section id="materials" className="case-grid material">
      <figure>
        <div className="fragment">
          <ArchitecturalImage plate={cover} crop={story.focus}/>
        </div>
        <figcaption>02 &nbsp; / &nbsp; {story.crop} · Crop by FORM from {cover.credit} / Unsplash</figcaption>
      </figure>
      <div>
        <span className="label">Material study</span>
        <h2>{project.materials.join(' & ')}</h2>
        <p>{story.material}</p>
      </div>
    </section>

    {reference && story.reference && <figure className="comparison">
      <div className="reference-frame">
        <img src={'/assets/'+reference.file+'-720.webp'} alt={reference.alt} loading="lazy" decoding="async"/>
      </div>
      <figcaption>03 &nbsp; / &nbsp; Independent reference · {reference.credit} / Unsplash</figcaption>
      <p>{story.reference.caption}</p>
    </figure>}

    <SpatialStudy slug={project.slug}/>
    <div className="case-end">
      <div>
        <a href="/architecture/">Architecture collection ↗</a>
        <a href="/inquiry/">Consultation demo ↗</a>
        {project.disciplines.includes('Interiors') &&
          <a className="interior-return" href={'/interiors/#'+project.slug}>Interior study ↗</a>}
      </div>
      <p>Fictional proposal. Photographs illustrate the design ideas and remain the work of their credited creators.</p>
    </div>
    <div className="neighbors">
      <a rel="prev" href={projectPath(previous.slug)}>
        <span className="label">← Previous · {previous.number}</span>{previous.title}
      </a>
      <a rel="next" href={projectPath(next.slug)}>
        <span className="label">Next · {next.number} →</span>{next.title}
      </a>
    </div>
  </article>
}
