import { Button, Container, Heading, Link } from '../components/primitives'
import type { Project } from '../content/catalog'
import { ProjectCard } from '../features/projects/ProjectCard'
import { sectionPath, sections } from '../utils/routes'

export function Shell({path, title, project}: {path:string, title:string, project?:Project}) {
  return <Container>
    <Link className="skip" href="#main">Skip to content</Link>
    <header>
      <Link className="brand" href="/">FORM</Link>
      <Button id="toggle" hidden aria-controls="links" aria-expanded="false">Menu</Button>
      <nav id="links" aria-label="Primary">{sections.map((name,i) =>
        <Link key={name} href={sectionPath(name)} aria-current={path === sectionPath(name) ? 'page' : undefined}>
          <small aria-hidden="true">0{i+1}</small> {name}
        </Link>)}</nav>
    </header>
    <main id="main" tabIndex={-1}>
      {project ? <ProjectCard project={project} detail={path !== '/'}/> :
        <section><Heading label="Page in preparation" title={title}/>
          <p>This section is unfinished.</p><Link className="action" href="/">Return to index ↗</Link>
        </section>}
    </main>
    <footer><span>FORM · Provisional studio</span>
      <span>{path === '/' ? 'Foundation preview' : 'Unfinished page'} · Phase 02</span></footer>
  </Container>
}
