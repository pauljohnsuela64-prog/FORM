import { ArchitecturalImage, Link } from '../../components/primitives'
import { plates, type Project } from '../../content/catalog'
import { projectPath } from '../../utils/routes'

export function ProjectCard({project, detail}: {project: Project, detail: boolean}) {
  const plate = plates.get(project.cover)!
  return <article className="spread">
    <div className="intro">
      <span className="label">{project.fictional && 'Fictional study · '}{project.number}</span>
      <h1>{project.title}</h1>
      <p>{project.disciplines.join(' & ')}</p>
      <p>{project.concept} · {project.materials.join(' / ')}</p>
      <Link className="action" href={detail ? '/' : projectPath(project.slug)}>
        {detail ? 'Return to index' : 'View sample route'} <span aria-hidden="true">↗</span>
      </Link>
    </div>
    <figure>
      <ArchitecturalImage plate={plate}/>
      <figcaption>Reference image by {plate.credit} · Unsplash</figcaption>
    </figure>
  </article>
}
