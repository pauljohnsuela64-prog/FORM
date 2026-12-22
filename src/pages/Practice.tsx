import { ArchitecturalImage, Heading, Link } from '../components/primitives'
import { plates, projects } from '../content/catalog'
import type { PracticePage } from '../content/practice'
import { projectPath, sectionPath } from '../utils/routes'

export function Practice({page,title}:{page:PracticePage,title:string}){
  const plate=plates.get(page.cover)!
  return <div className="practice">
    <div className="practice-opening">
      <div>
        <Heading label={page.disclosure} title={title}/>
        <p className="practice-lead">{page.lead}</p>
        <p>{page.intro}</p>
        <nav aria-label="Practice">
          {['Studio','Services','Team'].filter(name=>name!==title).map(name=>
            <Link key={name} href={sectionPath(name)}>{name} <span aria-hidden="true">↗</span></Link>)}
        </nav>
      </div>
      <figure>
        <div className="vista"><div className="portal"><ArchitecturalImage plate={plate} sizes="(max-width: 42rem) 92vw, (max-width: 56rem) 46vw, 54vw"/></div></div>
        <figcaption>Visual reference · {plate.credit} / Unsplash</figcaption>
      </figure>
    </div>
    <section aria-labelledby="practice-title">
      <h2 id="practice-title">{page.heading}</h2>
      {page.entries.map((entry,i)=>{
        const study=projects.find(project=>project.slug===entry.study)
        if(entry.study && !study) throw new Error('Unknown practice study '+entry.study)
        return <article key={entry.title}>
          <div className="label">0{i+1} &nbsp; / &nbsp; {entry.label}</div>
          <h3>{entry.title}</h3>
          <div>
            <p>{entry.text}</p>
            {study && <div className="practice-links">
              <Link href={projectPath(study.slug)}>{study.title} ↗</Link>
              <Link href="/inquiry/" aria-label={entry.title+' consultation demo'}>Consultation demo ↗</Link>
            </div>}
          </div>
        </article>
      })}
    </section>
  </div>
}
