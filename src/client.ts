import './styles/base.css'

const toggle = document.querySelector<HTMLButtonElement>('#toggle')!
const links = document.querySelector<HTMLElement>('#links')!
const mobile = matchMedia('(max-width: 56rem)')

function render(open: boolean) {
  toggle.hidden = !mobile.matches
  links.hidden = mobile.matches && !open
  toggle.setAttribute('aria-expanded', String(!links.hidden))
  toggle.textContent = open ? 'Close' : 'Menu'
}
function mount() {
  const controller = new AbortController()
  const options = {signal: controller.signal}
  render(false)
  toggle.addEventListener('click', () => render(!!links.hidden), options)
  document.addEventListener('keydown', event => {
    if (mobile.matches && event.key === 'Escape' && !links.hidden) {
      render(false)
      toggle.focus()
    }
  }, options)
  mobile.addEventListener('change', () => render(false), options)
  window.addEventListener('pagehide', () => controller.abort(), {once:true})
}
mount()
window.addEventListener('pageshow', event => { if (event.persisted) mount() })
