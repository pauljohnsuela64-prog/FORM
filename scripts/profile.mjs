import {preview} from 'vite'
import {chromium} from '@playwright/test'

const inquiry=process.argv.includes('--inquiry')
const viewport=inquiry?{width:375,height:812}:{width:1440,height:900}
const headed=process.argv.includes('--headed')
const trace=process.argv.includes('--trace')
const server=await preview({preview:{host:'127.0.0.1',port:4368,strictPort:true}})
try {
  const browser=await chromium.launch({channel:'chrome',headless:!headed})
  try {
    const session=await browser.newBrowserCDPSession()
    const {gpu}=await session.send('SystemInfo.getInfo')
    console.log(browser.version(),{headed,trace},gpu.auxAttributes.glRenderer,gpu.featureStatus.gpu_compositing)
    for(let trial=0;trial<(trace?1:4);trial++){
      for(const reduced of trial%2?[true,false]:[false,true]){
        const page=await browser.newPage({viewport,reducedMotion:reduced?'reduce':'no-preference'})
        await page.goto('http://127.0.0.1:4368/'+(inquiry?'inquiry/':''))
        await page.waitForTimeout(1800)
        const events=[]
        if(trace){
          session.on('Tracing.dataCollected',({value})=>events.push(...value))
          await session.send('Tracing.start',{categories:'devtools.timeline,blink,cc,disabled-by-default-devtools.timeline',transferMode:'ReportEvents'})
        }
        const results=await page.evaluate(async tracing=>{
          const sample=async moving=>{
            const intervals=[]
            const start=await new Promise(requestAnimationFrame)
            let prev=start
            const range=document.documentElement.scrollHeight-innerHeight
            for(let i=1;tracing?prev-start<10000:i<=120;i++){
              if(moving){
                const fraction=tracing?1-Math.abs((prev-start)/5000-1):i/120
                scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*fraction)
              }
              const now=await new Promise(requestAnimationFrame)
              intervals.push(now-prev)
              prev=now
            }
            intervals.sort((a,b)=>a-b)
            return [range,intervals.length,...[.5,.95].map(p=>+intervals[Math.ceil(intervals.length*p)-1].toFixed(2)),intervals.filter(x=>x>16.7).length]
          }
          return [tracing?null:await sample(false),await sample(true)]
        },trace)
        console.log(trial,reduced?'reduced':'normal',JSON.stringify(results))
        if(trace){
          const done=new Promise(resolve=>session.once('Tracing.tracingComplete',resolve))
          await session.send('Tracing.end')
          await done
          session.removeAllListeners('Tracing.dataCollected')
          // CDP durations are microseconds. Group outer tasks by thread, not page.
          const names=new Map(events.filter(e=>e.name==='thread_name').map(e=>[e.pid+':'+e.tid,e.args.name]))
          const tasks=new Map()
          for(const event of events){
            if(event.name!=='RunTask'||!event.dur) continue
            const id=event.pid+':'+event.tid
            const thread=names.get(id)||id
            const times=tasks.get(thread)||[]
            times.push(event.dur/1000)
            tasks.set(thread,times)
          }
          for(const [thread,times] of tasks){
            times.sort((a,b)=>a-b)
            if(times.at(-1)>16.7 || /CrRendererMain|GpuMain|Compositor/.test(thread)){
              console.log(thread,'max',times.at(-1).toFixed(2),'over16.7',times.filter(n=>n>16.7).length,'over50',times.filter(n=>n>50).length)
            }
          }
          for(const name of ['Layout','UpdateLayoutTree','Paint','RasterTask','FireAnimationFrame','RunTask','DrawFrame','Commit','CompositeLayers','BeginMainThreadFrame','ScrollLayer','GPUTask']){
            const values=events.filter(e=>e.name===name).map(e=>(e.dur||0)/1000).sort((a,b)=>a-b)
            if(values.length) console.log(name,values.length,values.reduce((s,n)=>s+n,0).toFixed(1),values[Math.ceil(values.length*.95)-1].toFixed(2),values.at(-1).toFixed(2))
          }
        }
        await page.close()
      }
    }
  } finally {await browser.close()}
} finally {server.httpServer.close()}
