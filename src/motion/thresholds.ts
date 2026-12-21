export function mountThresholds(signal:AbortSignal){
  const group=document.querySelector<HTMLElement>('#views')
  if(!group) return
  const portal=document.querySelector<HTMLElement>('.portal')!
  const caption=document.querySelector('#caption')!
  const error=document.querySelector('#plate-error')!
  const credit=document.querySelector('#credit')!
  const pin=document.querySelector('#pin')!
  const buttons=group.querySelectorAll('button')
  let pending: HTMLImageElement | undefined
  group.hidden=false
  for(const button of buttons){
    button.addEventListener('click',async()=>{
      const {file,alt,caption:text,credit:author,x,y}=button.dataset
      pending=undefined
      error.textContent=''
      if(button.getAttribute('aria-pressed')==='true') return
      const image=new Image()
      pending=image
      image.alt=alt!
      image.sizes='(max-width: 600px) 50vw, 100vw'
      image.srcset='/assets/'+file+'-720.webp 720w, /assets/'+file+'-1600.webp 1600w'
      image.src='/assets/'+file+'-720.webp'
      try {
        await image.decode()
      } catch {
        if(!signal.aborted && image===pending) error.textContent='Image unavailable. Select a view to retry.'
        return
      }
      if(signal.aborted || pending!==image) return
      const previous=portal.lastElementChild!
      previous.setAttribute('aria-hidden','true')
      portal.replaceChildren(previous,image)
      caption.textContent=text!
      credit.textContent=author!
      pin.setAttribute('cx',x!)
      pin.setAttribute('cy',y!)
      for(const item of buttons) item.setAttribute('aria-pressed',String(item===button))
    },{signal})
  }
}
