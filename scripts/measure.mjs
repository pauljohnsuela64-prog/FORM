import { preview } from 'vite'
import { chromium } from '@playwright/test'
const route=process.argv[2] || '/'
if(!['/','/architecture/','/interiors/','/studio/','/services/','/team/','/inquiry/'].includes(route) && !/^\/projects\/[a-z0-9-]+\/$/.test(route)) throw new Error('Unknown benchmark route')
const server=await preview({preview:{host:'127.0.0.1',port:4359,strictPort:true}})
const browser=await chromium.launch({channel:'chrome'})
try {
 console.log(browser.version())
 for(const width of [375,1440]) for(let trial=0;trial<3;trial++){
  const page=await browser.newPage({viewport:{width,height:width===375?812:900}})
  await page.addInitScript(()=>{
   window.metrics={lcp:0,cls:0}
   new PerformanceObserver(list=>{for(const e of list.getEntries())window.metrics.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})
   new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.metrics.cls+=e.value}).observe({type:'layout-shift',buffered:true})
  })
  const response=await page.goto('http://127.0.0.1:4359'+route)
  if(!response?.ok()) throw new Error('Failed to load '+route)
  await page.waitForTimeout(1800)
  console.log(width,await page.evaluate(async()=>{
    const bytes=performance.getEntries().filter(e=>['navigation','resource'].includes(e.entryType)).reduce((n,e)=>n+e.transferSize,0)
    const snapshot={...window.metrics,bytes}
    const frames=[]
    let previous=await new Promise(requestAnimationFrame)
    for(let i=1;i<=120;i++){
      scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*i/120)
      const now=await new Promise(requestAnimationFrame)
      frames.push(now-previous)
      previous=now
    }
    return {...snapshot,p95:frames.sort((a,b)=>a-b)[113].toFixed(1),slow:frames.filter(n=>n>25).length}
  }))
  await page.close()
 }
}finally{await browser.close();server.httpServer.close()}
