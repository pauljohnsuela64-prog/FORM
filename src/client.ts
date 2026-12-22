import './styles/consultation.css'
import { mountConsultation } from './features/consultation'
import './styles/base.css'
import './styles/home.css'
import './styles/architecture.css'
import { mountComparison } from './features/projects/comparison'
import { mountCollection } from './features/projects/filters'
import { mountThresholds } from './motion/thresholds'

function mount() {
  const controller = new AbortController()
  const {signal} = controller
  mountThresholds(signal)
  mountCollection(signal)
  mountComparison(signal)
  mountConsultation(signal)
  const menu = document.querySelector<HTMLDetailsElement>('header details')!
  menu.addEventListener('focusout',event=>{
    if(event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) menu.open=false
  },{signal})
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      menu.querySelector('summary')!.focus()
    }
  }, {signal})
  matchMedia('(max-width: 56rem)').addEventListener('change', () => {
    menu.open = false
  }, {signal})
  window.addEventListener('pagehide', () => controller.abort(), {once:true})
}
mount()
window.addEventListener('pageshow', event => { if (event.persisted) mount() })

// Firefox can reject the outgoing snapshot when the old document becomes hidden.
// The incoming page owns the animation and native navigation continues.
window.addEventListener('pageswap',event=>{
  event.viewTransition?.ready.catch((error:DOMException)=>{
    if(error.name!=='InvalidStateError')throw error
  })
})
