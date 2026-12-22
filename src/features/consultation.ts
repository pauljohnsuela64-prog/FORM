type Field=HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement

function issue(field:Field){
  if(field.id==='email' && (!field.validity.valid || !/^[^@\s]+@example\.com$/i.test(field.value))){
    return 'Use a sample address such as river@example.com.'
  }
  if(!field.value.trim()){
    if(field.id==='service') return 'Choose the service you want to explore.'
    if(field.id==='scope') return 'Describe the space you have in mind.'
    return 'Enter an invented name.'
  }
  return ''
}

export function mountConsultation(signal:AbortSignal){
  const root=document.querySelector<HTMLElement>('.brief')
  if(!root) return
  const get=(id:string)=>root.querySelector<HTMLElement>('#'+id)!
  const answers=get('answers')
  const fields=Array.from(answers.querySelectorAll<Field>('input,textarea,select'))
  const draft=root.querySelector<HTMLTextAreaElement>('#draft')!
  const issues=get('issues')
  const discard=get('discard')
  const on=(id:string,action:()=>void)=>get(id).addEventListener('click',action,{signal})

  function show(stage:'answers'|'review'|'complete'|'confirm-clear',focus=true){
    for(const panel of root!.querySelectorAll('section')) panel.hidden=panel.id!==stage
    discard.hidden=stage==='complete'||stage==='confirm-clear'
    if(focus) get(stage+'-title').focus()
  }

  function clear(){
    for(const field of fields){
      if(field instanceof HTMLSelectElement) field.selectedIndex=0
      else field.value=''
      field.removeAttribute('aria-invalid')
      if(field.required) get(field.id+'-error').textContent=''
    }
    issues.textContent=''
    draft.value=''
  }

  function validate(field:Field){
    const message=issue(field)
    get(field.id+'-error').textContent=message
    if(message) field.setAttribute('aria-invalid','true')
    else field.removeAttribute('aria-invalid')
    return !message
  }

  for(const field of fields){
    field.addEventListener('input',()=>{
      issues.textContent=''
      if(field.hasAttribute('aria-invalid')) validate(field)
    },{signal})
  }

  on('preview',()=>{
    const invalid=fields.filter(field=>field.required && !validate(field))
    if(invalid.length){
      issues.textContent='Please correct the highlighted fields ('+invalid.length+'). '+invalid.map(field=>field.labels![0].textContent).join(', ') + '.'
      invalid[0].focus()
      return
    }
    draft.value=['FORM / Fictional consultation',...fields.map(field=>
      field.labels![0].textContent+' — '+(field.value.trim()||'No preference')
    )].join('\n\n')
    show('review')
  })
  on('skip-draft',()=>get('edit').focus())
  on('edit',()=>show('answers'))
  on('discard',()=>show('confirm-clear'))
  on('keep',()=>show('answers'))
  on('clear',()=>{clear();show('answers')})
  on('finish',()=>{clear();show('complete')})
  on('restart',()=>show('answers'))
  signal.addEventListener('abort',clear,{once:true})
  clear()
  show('answers',false)
  get('preview').hidden=false
}
