export function mountComparison(signal:AbortSignal){
  const comparison=document.querySelector<HTMLElement>('.compare')
  if(!comparison) return
  const slider=comparison.querySelector('input')!
  const readout=comparison.querySelector('#split-value')!
  const buttons=comparison.querySelectorAll('button')
  function update(){
    const percent=slider.valueAsNumber
    comparison!.style.setProperty('--split',percent+'%')
    comparison!.style.setProperty('--grip-offset',percent===0?'22px':percent===100?'-22px':'1px')
    const description=percent+'% before, '+(100-percent)+'% after'
    slider.setAttribute('aria-valuetext',description)
    readout.textContent=description
    for(const button of buttons)
      button.setAttribute('aria-pressed',String(button.dataset.value===slider.value))
  }
  slider.addEventListener('input',update,{signal})
  for(const button of buttons){
    button.addEventListener('click',()=>{
      slider.value=button.dataset.value!
      update()
    },{signal})
  }
  update()
  comparison.classList.add('enhanced')
  comparison.querySelectorAll<HTMLElement>('[hidden]').forEach(element=>{element.hidden=false})
}
