export function mountCollection(signal: AbortSignal) {
  const filters = document.querySelector<HTMLElement>('#filters')
  if (!filters) return
  const buttons = filters.querySelectorAll('button')
  const studies = document.querySelectorAll<HTMLElement>('.study')
  const total = document.querySelector('#total')!
  const empty = document.querySelector<HTMLElement>('#empty')!

  function render() {
    const category = new URL(location.href).searchParams.get('category') || ''
    let count = 0
    for (const study of studies) {
      study.hidden = !!category && study.dataset.category !== category
      if (!study.hidden) count++
    }
    for (const button of buttons)
      button.setAttribute('aria-pressed',String(button.dataset.filter === category))
    total.textContent = count + (count === 1 ? ' study' : ' studies')
    empty.hidden = count > 0
  }
  function select(category: string) {
    const url = new URL(location.href)
    if (category) url.searchParams.set('category',category)
    else url.searchParams.delete('category')
    if (url.href !== location.href) history.pushState(null,'',url)
    render()
  }
  for (const button of buttons)
    button.addEventListener('click',()=>select(button.dataset.filter!),{signal})
  empty.querySelector('button')!.addEventListener('click',()=>{
    select('')
    buttons[0].focus()
  },{signal})
  window.addEventListener('popstate',render,{signal})
  filters.hidden = false
  render()
}
