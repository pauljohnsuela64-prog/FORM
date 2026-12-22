import { plans } from '../../content/plans'
import { Drawing } from './Drawing'

export function SpatialStudy({slug}:{slug:string}){
  const plan=plans[slug]
  return <>
    <section id="plan" className="spatial" aria-labelledby="plan-title">
      <span className="label">Conceptual floor plan · Not to scale</span>
      <h2 id="plan-title">Spatial sequence</h2>
      <div className="spatial-grid">
        <div className="map">
          <svg viewBox="0 0 500 320" aria-hidden="true" fill="none" stroke="#37342d">
            <path d={plan.outline} fill="#faf8f2" strokeWidth="6"/>
            <path d={plan.walls} strokeWidth="4"/>
            <path d={plan.openings} stroke="#faf8f2" strokeWidth="8"/>
            <path d={plan.detail} strokeWidth="1.2"/>
            <path d={plan.fittings} stroke="#887964" strokeWidth="1.4"/>
            <path d="M24 28H142M24 24V32M142 24V32M476 55V24M470 34L476 24L482 34"/>
          </svg>
          {plan.zones.map(([x,y,name],i)=>
            <a key={name} className="marker" href={'#zone-'+i} aria-label={'0'+(i+1)+' '+name}
              style={{left:x/5+'%',top:y/3.2+'%'}}>0{i+1}</a>)}
        </div>
        <ol className="zone-list">
          {plan.zones.map(([, ,name,note],i)=>
            <li key={name}>
              <span aria-hidden="true">0{i+1}</span>
              <div><h3 tabIndex={-1} id={'zone-'+i}><a href={'#zone-'+i}>{name}</a></h3>
                <p>{note}</p></div>
            </li>)}
        </ol>
      </div>
      <a href="#transformation" className="action">Compare concepts ↓</a>
    </section>
    <section id="transformation" className="spatial" aria-labelledby="change-title">
      <span className="label">Illustrative before / after · Fictional proposal</span>
      <h2 id="change-title">{plan.title}</h2>
      <p>Two drawings of the same imagined space. No renovation is documented.</p>
      <div className="compare">
        <div className="plates">
          <div className="drawing" role="img" aria-label={'Before: '+plan.before}><Drawing slug={slug} after={false}/></div>
          <div className="drawing" role="img" aria-label={'After: '+plan.after}><Drawing slug={slug} after/></div>
          <div className="compare-tools" hidden>
            <input type="range" min="0" max="100" defaultValue="50" aria-label="Before view percentage" aria-describedby="compare-help"/>
            <span className="divider" aria-hidden="true"/>
          </div>
        </div>
        <div className="compare-actions" hidden>
          <span id="compare-help"><strong id="split-value"/> · Use Before, Split or After, drag the divider or use the arrow keys.</span>
          <div role="group" aria-label="Comparison views">
            <button data-value="100">Before</button><button data-value="50">Split</button><button data-value="0">After</button>
          </div>
        </div>
        <div className="plate-notes">
          <p><strong>Before</strong>{plan.before}</p>
          <p><strong>After</strong>{plan.after}</p>
        </div>
      </div>
    </section>
  </>
}
