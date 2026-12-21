import { plates, featured } from '../content/catalog'
import { projectPath } from '../utils/routes'

const views = [
  {name:'Facade', key:'facade', x:96, y:66, text:'A low roof holds the garden in a band of evening light.'},
  {name:'Interior', key:'interior', x:64, y:40, text:'Sheer curtains draw soft daylight across the floor.'},
  {name:'Detail', key:'detail', x:129, y:32, text:'A fine line of light follows the timber grain.'}
]
export function Home(){
  const cover = plates.get('facade')!
  return <div className="home">
    <section aria-label="Thresholds">
      <div className="hero">
        <div className="portal">
          <img fetchPriority="high" src="/assets/0-720.webp" srcSet="/assets/0-720.webp 720w, /assets/0-1600.webp 1600w"
            sizes="(max-width: 600px) 50vw, 100vw" alt={cover.alt}/>
        </div>
        <div className="title">
          <span>Thresholds &nbsp; / &nbsp; Fictional study</span>
          <h1>House of Light</h1>
        </div>
        <a className="down" href="#works" aria-label="Explore selected works">↓</a>
      </div>
      <div className="rail">
        <div id="views" role="group" aria-label="Architectural views" hidden>
          {views.map((view,i)=>{
            const plate=plates.get(view.key)!
            return <button key={view.key} data-view={i} data-file={plate.file} data-alt={plate.alt}
              data-credit={plate.credit} data-x={view.x} data-y={view.y} data-caption={view.text}
              aria-pressed={i===0}><small>0{i+1}</small>{view.name}</button>
          })}
        </div>
        <svg viewBox="0 0 160 76" aria-hidden="true" fill="none" stroke="currentColor">
          <path d="M4 6H110V17H155V68H109M84 68H4ZM42 6V44M42 56V68M110 17V37M110 51V68M6 26H28M62 6V20H110M84 68Q84 44 108 44V68M117 20V30H151M49 33H76V45H49Z"/>
          <circle id="pin" cx="96" cy="66" r="5" fill="currentColor"/>
        </svg>
        <div role="status"><div id="caption">{views[0].text}</div>
          <small>Reference · <span id="credit">{cover.credit}</span> / Unsplash</small>
          <div id="plate-error"></div>
        </div>
      </div>
    </section>
    <section className="essay">
      <span className="label">Design notes / 01</span>
      <h2>Light shapes the room.</h2>
      <p>At the street, deep eaves hold back the glare. Inside, a curtain softens the edge of a shadow. Up close, a narrow strip of light makes the grain of a board visible.</p>
    </section>
    <section id="works">
      <div className="row"><h2>Selected works</h2><span className="label">Fictional studies / 01–03</span></div>
      <div className="gallery">{featured.map((p,i)=>{
        const plate=plates.get(p.cover)!
        return <a key={p.slug} className="work" href={projectPath(p.slug)}>
          <div className="crop"><img loading="lazy" src={'/assets/'+plate.file+'-720.webp'} alt={plate.alt}/></div>
          <div className="row"><small>0{i+1}</small><h3>{p.title}</h3><span aria-hidden="true">↗</span></div>
          <small>{p.disciplines.join(' & ')} · {plate.credit}</small>
        </a>
      })}</div>
    </section>
    <section className="essay studio">
      <span className="label">FORM / Studio concept</span>
      <h2>From street to table.</h2>
      <p>FORM is a proposed architecture and interiors studio. Our starting point is a daily ritual. Where do you pause on arriving home? Where does the morning sun fall as you sit down to eat?</p>
      <a className="action consult" href="/inquiry/">Discuss a consultation ↗</a>
      <small>Fictional studio · Local demo</small>
    </section>
  </div>
}
