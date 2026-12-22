import { Heading, Link } from '../components/primitives'
import { practice } from '../content/practice'

const services=practice['/services/']!.entries.map(entry=>entry.title)
function Choice({id,label,options,required=false}:{id:string,label:string,options:string[],required?:boolean}){
  return <div>
    <label htmlFor={id}>{label}</label>
    <select id={id} required={required} autoComplete="off" aria-describedby={required?id+'-error':undefined}>
      {required?<option value="">Choose a service</option>:<option>Undecided</option>}
      {options.map(option=><option key={option}>{option}</option>)}
    </select>
    {required && <span id={id+'-error'}/>}
  </div>
}

export function Consultation(){
  return <div className="consultation" spellCheck={false}>
    <aside>
      <Heading label="FORM / Fictional studio" title="Consultation"/>
      <p>Imagine a space you would like to inhabit. Start with the way you want to feel when you arrive.</p>
      <div className="apertures" aria-hidden="true"><i/><i/><i/><i/></div>
      <p><strong>Local demonstration</strong><br/>Use invented details only. Nothing is sent or booked. An unfinished draft stays on this page only. You can copy it during review.</p>
      <Link className="action" href="/services/">Explore services ↗</Link>
    </aside>
    <div className="brief">
      <section id="answers">
        <h2 tabIndex={-1} id="answers-title">Project brief</h2>
        <p>All fields are required except preferences. You can leave budget and timeline undecided.</p>
        <noscript><p>Use this as a worksheet. Copy your notes manually. Review and clearing tools need JavaScript.</p></noscript>
        <div aria-atomic="true" role="alert" id="issues"/>
        <fieldset>
          <legend>01 &nbsp; / &nbsp; The space</legend>
          <Choice id="service" label="Service" options={services} required/>
          <label htmlFor="scope">Project scope</label>
          <textarea id="scope" autoComplete="off" rows={3} required maxLength={500} aria-describedby="scope-hint scope-error"/>
          <small id="scope-hint">What would you change, and for whom? Up to 500 characters.</small>
          <span id="scope-error"/>
          <label htmlFor="preferences">Preferences (optional)</label>
          <textarea id="preferences" autoComplete="off" rows={2} maxLength={300} aria-describedby="preference-hint"/>
          <small id="preference-hint">Light, materials or ways of living. Up to 300 characters.</small>
        </fieldset>
        <fieldset>
          <legend>02 &nbsp; / &nbsp; Parameters</legend>
          <div className="brief-pair">
            <Choice id="budget" label="Budget (USD)" options={['Under $25,000','$25,000 – $99,999','$100,000 – $499,999','$500,000 or more']}/>
            <Choice id="timeline" label="Timeline to start" options={['Within 3 months','3 – 6 months','6 – 12 months','Beyond a year']}/>
          </div>
        </fieldset>
        <fieldset>
          <legend>03 &nbsp; / &nbsp; Fictional contact</legend>
          <div className="brief-pair">
            <div><label htmlFor="alias">Sample name</label>
              <input id="alias" required autoComplete="off" maxLength={60} aria-describedby="alias-error"/>
              <span id="alias-error"/></div>
            <div><label htmlFor="email">Sample email</label>
              <input id="email" type="email" required autoComplete="off" maxLength={80} aria-describedby="email-hint email-error"/>
              <small id="email-hint">Use a name at example.com only.</small>
              <span id="email-error"/></div>
          </div>
        </fieldset>
        <button type="button" id="preview" hidden>Review brief</button>
      </section>
      <section id="review" hidden>
        <h2 tabIndex={-1} id="review-title">Review your brief</h2>
        <p>Check your sample answers. Finishing clears the draft without sending it.</p>
        <button type="button" id="skip-draft">Skip draft to edit</button>
        <label htmlFor="draft">Local draft · select to copy manually</label>
        <textarea readOnly id="draft" rows={16} autoComplete="off"/>
        <div className="brief-actions"><button type="button" id="edit">Edit brief</button>
          <button type="button" id="finish">Finish demo</button></div>
      </section>
      <section id="complete" hidden>
        <h2 tabIndex={-1} id="complete-title">Demo complete</h2>
        <p>Your answers have been cleared. Nothing was sent and no consultation was booked.</p>
        <button type="button" id="restart">Start again</button>
      </section>
      <button type="button" id="discard" hidden>Discard draft</button>
      <section id="confirm-clear" hidden>
        <h2 tabIndex={-1} id="confirm-clear-title">Discard all answers?</h2>
        <p>This will clear the local draft. You cannot undo this.</p>
        <div className="brief-actions"><button type="button" id="keep">Keep editing</button>
          <button type="button" id="clear">Clear answers</button></div>
      </section>
    </div>
  </div>
}
