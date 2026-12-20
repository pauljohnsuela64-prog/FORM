import { plates } from '../content/catalog'
import { interiors, rooms } from '../content/rooms'
import { projectPath } from '../utils/routes'

export function Interiors(){
  return <div className="interiors">
    <div className="interior-opening">
      <div className="interior-intro">
        <span className="label">FORM &nbsp; / &nbsp; Fictional studies</span>
        <h1>Interiors</h1>
        <p>Three rooms, seen from a seat by the garden, a sunlit window and a quiet corner lined in timber.</p>
        <ol className="room-index" aria-label="Explore rooms">
          {interiors.map(project=><li key={project.slug}>
            <a href={'#'+project.slug}><small>{project.number}</small>{rooms[project.slug].name}<span aria-hidden="true">↓</span></a>
          </li>)}
        </ol>
      </div>
      <figure>
        <div className="interior-cover"><div className="portal">
          <picture>
            <source media="(max-width:600px)" srcSet="/assets/sitting-720.webp"/>
            <img src="/assets/sitting-720.webp" srcSet="/assets/sitting-720.webp 720w, /assets/sitting-1600.webp 1600w"
              sizes="(max-width: 800px) 92vw, 58vw" fetchPriority="high" width="1600" height="1280"
              alt="Two upholstered chairs facing a pale sofa in a recess beside a round mirror"/>
          </picture>
        </div></div>
        <figcaption>Atmosphere reference · GoodLifeConstruction / Unsplash</figcaption>
      </figure>
    </div>
    {interiors.map(project=>{
      const room=rooms[project.slug]
      const plate=plates.get(project.cover)!
      const related=interiors.find(other=>other.slug===room.related)!
      const path=projectPath(project.slug)
      return <section key={project.slug} id={project.slug} aria-labelledby={'title-'+project.slug} className="room" tabIndex={-1}>
        <figure>
          <div className="room-frame">
            <img src={'/assets/'+plate.file+'-720.webp'} loading="lazy" decoding="async" alt={plate.alt}/>
          </div>
          <figcaption>{project.number} &nbsp; / &nbsp; Reference · {plate.credit} / Unsplash</figcaption>
        </figure>
        <div className="room-text">
          <a className="project-link label" href={path}>{project.number} &nbsp; / &nbsp; {project.title} ↗</a>
          <h2 id={'title-'+project.slug}>{room.name}</h2>
          <p>{room.narrative}</p>
          <h3 className="label">Proposed materials</h3>
          {project.materials.map(material=><details key={material}>
            <summary><span className="sample" data-tone={material} aria-hidden="true"/>{material}</summary>
            <p>{room.notes[material]}</p>
          </details>)}
          <div className="room-links">
            <a className="material-link" href={path+'#materials'}>Material study ↗</a>
            <a className="plan-link" href={path+'#plan'}>Floor plan ↗</a>
            <a className="related" href={projectPath(related.slug)}>Related · {related.title} →</a>
          </div>
        </div>
      </section>
    })}
    <div className="interior-end">
      <p>These fictional proposals use independent reference photographs. The colour samples suggest finishes for each room.</p>
      <a className="collection-link action" href="/architecture/">Architecture collection ↗</a>
    </div>
  </div>
}
