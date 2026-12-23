import {preview} from 'vite'
import {chromium, firefox, webkit} from '@playwright/test'
import {globSync} from 'node:fs'
let failures=0
const files=globSync('dist/**/index.html')
if(!files.length)throw new Error('Build FORM before running the audit')
const server=await preview({preview:{host:'127.0.0.1',port:4361,strictPort:true}})
try {
  for(const engine of [chromium,firefox,webkit]){
    const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{executablePath:process.env[engine.name().toUpperCase()]})
    console.log(engine.name(),browser.version())
    try {
      const page=await browser.newPage({baseURL:'http://127.0.0.1:4361',reducedMotion:'reduce',hasTouch:true})
      page.setDefaultTimeout(4000)
      for(const file of files){
        const route=file.slice(4,-10).replaceAll('\\','/')
        await page.goto(route)
        await page.evaluate(()=>document.fonts.ready)
        for(const width of [320,375,768,1440,1024,812]){
          await page.setViewportSize({width,height:width===812?375:width===320?200:900})
          for(const scale of [100,200]){
            await page.evaluate(s=>document.documentElement.style.fontSize=s+'%',scale)
            const problems=await page.evaluate(()=>{
              const issues=[]
              if(document.documentElement.scrollWidth>innerWidth+1)issues.push('width '+document.documentElement.scrollWidth)
              for(const el of document.querySelectorAll('body *')){
                const r=el.getBoundingClientRect()
                if(!r.width||el.closest('svg,details:not([open]) nav'))continue
                if(!el.closest('.fragment,.room-frame,.crop,.portal,.plate') && (r.right>innerWidth+1 || r.left< -1))issues.push(el.className||el.tagName)
                if(el.matches('button,a,input,select,summary')&& (r.width<24||r.height<24))issues.push('small '+el.innerText)
              }
              return [...new Set(issues)]
            })
            if(problems.length){console.log(route,width,scale,problems.slice(0,6));failures++}
            if(scale===100&&engine===chromium&&[320,375,768,1440].includes(width)){
              await page.evaluate(()=>Promise.all([...document.images].map(img=>{
                img.loading='eager'
                return img.decode()
              })))
              await page.screenshot({fullPage:true,path:'.artifacts/rc13/screens/'+(route.split('/').at(-2)||'home')+'-'+width+'.png'})
            }
          }
        }
        console.log('checked',route)
        if(engine!==chromium)continue
        await page.evaluate(()=>document.documentElement.style.fontSize='')
        await page.addScriptTag({path:process.env.AXE_PATH||'.artifacts/package/axe.min.js'})
        async function scan(state){
          const [errors,manual]=await page.evaluate(async()=>{
            const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})
            return [r.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),r.incomplete.map(v=>v.id)]
          })
          console.log(route,state,JSON.stringify(errors),manual.join(','))
          if(errors.length)failures++
        }
        await page.setViewportSize({width:1440,height:900})
        await scan('desktop')
        await page.setViewportSize({width:375,height:812})
        await scan('initial')
        if(route==='/interiors/'){
          await page.locator('.room summary').first().tap()
          await scan('material')
        }
        if(route==='/architecture/'){
          await page.goto('/architecture/?category=missing')
          await page.addScriptTag({path:process.env.AXE_PATH||'.artifacts/package/axe.min.js'})
          await scan('empty')
          await page.tap('#empty button')
        }
        await page.tap('summary')
        await scan('menu')
        await page.evaluate(()=>document.documentElement.style.fontSize='200%')
        if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)){console.log(route,'menu overflow');failures++}
        await page.evaluate(()=>document.documentElement.style.fontSize='')
        await page.keyboard.press('Escape')
        for(const selector of ['[data-view="1"]','[data-view="2"]','#filters button:nth-child(2)','.marker','[data-value="100"]','[data-value="0"]','#preview']){
          if(!await page.locator(selector).count())continue
          await page.locator(selector).first().tap()
          if(selector.includes('data-view'))await page.locator(selector+'[aria-pressed=true]').waitFor()
          await scan(selector)
        }
        if(route==='/inquiry/'){
          await page.selectOption('#service',{index:1})
          for(const [id,value] of Object.entries({scope:'Room',alias:'Sample',email:'sample@example.com'}))await page.fill('#'+id,value)
          for(const id of ['preview','discard','keep','preview','finish']){await page.tap('#'+id);await scan(id)}
        }
      }
    }finally{await browser.close()}
  }
}finally{await server.close()}
console.log('failed checks',failures)
if(failures)process.exitCode=1
