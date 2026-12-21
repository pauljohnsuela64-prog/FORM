import { Consultation } from './Consultation'
import { Practice } from './Practice'
import { practice } from '../content/practice'
import { Architecture } from './Architecture'
import { Interiors } from './Interiors'
import { Home } from './Home'
import { Container, Link } from '../components/primitives'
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
        <Consultation/>}
    </main>
    <footer><span>FORM · Provisional studio</span>
      <span>{path==='/inquiry/' ? 'Local demonstration' : 'Concept studies'}</span></footer>
  </Container>
}
