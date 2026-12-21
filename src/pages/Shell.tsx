import { Practice } from './Practice'
import { practice } from '../content/practice'
import { Architecture } from './Architecture'
import { Interiors } from './Interiors'
import { Home } from './Home'
import { Container, Heading, Link } from '../components/primitives'
import type { Project } from '../content/catalog'
import { ProjectStudy } from '../features/projects/ProjectStudy'
import { sectionPath, sections } from '../utils/routes'

export function Shell({path, title, project}: {path:string, title:string, project?:Project}) {
  const page=practice[path]
  const navigation = <nav aria-label="Primary">{sections.map((name,i) =>
    <Link key={name} href={sectionPath(name)} aria-current={path === sectionPath(name) ? 'page' : undefined}>
      <small aria-hidden="true">0{i+1}</small> {name}
    </Link>)}</nav>
  return <Container>
    <Link className="skip" href="#main">Skip to content</Link>
    <header>
      <Link className="brand" href="/">FORM</Link>
      {navigation}
      <details><summary id="toggle">Menu</summary>{navigation}</details>
    </header>
    <main id="main" tabIndex={-1}>
      {path === '/' ? <Home/> : path === '/architecture/' ? <Architecture/> : path === '/interiors/' ? <Interiors/> : page ? <Practice page={page} title={title}/> : project ? <ProjectStudy project={project}/> :
        <section><Heading label="Page in preparation" title={title}/>
          <p>This section is unfinished.</p><Link className="action" href="/">Return to index ↗</Link>
        </section>}
    </main>
    <footer><span>FORM · Provisional studio</span>
      <span>{path === '/' || path === '/architecture/' || path === '/interiors/' || project || page ? 'Concept studies' : 'Unfinished page'}</span></footer>
  </Container>
}
