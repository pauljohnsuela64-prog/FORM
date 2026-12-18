import {architecture, categories, plates} from '../content/catalog'
import {projectPath} from '../utils/routes'

export function Architecture(){
  return <section className="collection" aria-labelledby="architecture-title">
    <div className="collection-intro">
      <div><span className="label">FORM &nbsp; / &nbsp; Fictional studies</span>
        <h1 id="architecture-title">Architecture</h1></div>
      <p>How much of the outside belongs indoors? Four studies trace the boundary between shelter and open air.</p>
    </div>
    <div className="collection-bar">
      <div id="filters" role="group" aria-label="Filter by building type" hidden>
        {['',...categories].map(category=>
          <button key={category} data-filter={category.toLowerCase()} aria-pressed={!category}>
            {category || 'All studies'}
          </button>)}
      </div>
      <span role="status" className="label" id="total">{architecture.length} studies</span>
    </div>
    <div id="empty" hidden>
      <p>No studies match this category.</p>
      <button className="action">Reset filter</button>
    </div>
    <div className="studies">
      {architecture.map((p,i)=>{
        const plate=plates.get(p.cover)!
        const base='/assets/'+plate.file
        const sources=plate.collectionAsset
          ? base+'-480.webp 480w, '+base+'-720.webp 720w'
          : base+'-720.webp 720w, '+base+'-1600.webp 1600w'
        return <a key={p.slug} className="study" data-category={p.category.toLowerCase()}
          href={projectPath(p.slug)} aria-labelledby={'study-'+p.number}>
          <div className="plate">
            <img src={base+'-720.webp'} srcSet={sources}
              sizes={i===0?'(max-width: 680px) 95vw, 56vw':'(max-width: 680px) 94vw, 44vw'}
              alt={plate.alt} loading={i<2?'eager':'lazy'} fetchPriority={i===0?'high':'auto'}/>
          </div>
          <div className="study-title">
            <span className="label">{p.number}</span>
            <h2 id={'study-'+p.number}>{p.title}</h2><span aria-hidden="true">↗</span>
          </div>
          <p>{p.summary}</p>
          <small>{p.category} &nbsp; / &nbsp; {p.materials.join(' · ')}</small>
        </a>
      })}
    </div>
  </section>
}
