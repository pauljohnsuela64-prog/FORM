import {preview} from 'vite'
import {pathToFileURL} from 'node:url'
import {mkdirSync,writeFileSync} from 'node:fs'

// Point LH_MODULES at an existing directory containing Lighthouse and chrome-launcher.
if(!process.env.LH_MODULES)throw new Error('Set LH_MODULES to the installed Lighthouse node_modules directory')
const modules=pathToFileURL(process.env.LH_MODULES+'/').href
const {default:lighthouse}=await import(modules+'lighthouse/core/index.js')
const {default:desktop}=await import(modules+'lighthouse/core/config/desktop-config.js')
const {launch}=await import(modules+'chrome-launcher/dist/index.js')
const dir='.artifacts/rc13/lighthouse'
mkdirSync(dir,{recursive:true})
const server=await preview({preview:{host:'127.0.0.1',port:4390,strictPort:true},build:{outDir:process.argv[2]||'dist'}})
try{
  const chrome=await launch({chromeFlags:['--headless=new','--no-first-run','--disable-background-networking']})
  try{
    for(const path of ['/','/architecture/','/interiors/','/projects/house-of-light/','/studio/','/inquiry/']){
      for(const mode of ['mobile','desktop']){
        for(let i=1;i<=(mode==='mobile'?3:1);i++){
          const {lhr}=await lighthouse('http://127.0.0.1:4390'+path,{
            port:chrome.port,logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']
          },mode==='desktop'?desktop:undefined)
          const id=(path.split('/').at(-2)||'home')+'-'+mode+'-'+i
          writeFileSync(dir+'/'+id+'.json',JSON.stringify(lhr))
          if(lhr.runtimeError)throw Error(lhr.runtimeError.message)
          console.log(id,...Object.values(lhr.categories).map(c=>Math.round(c.score*100)),
            ...['largest-contentful-paint','cumulative-layout-shift','total-blocking-time'].map(k=>lhr.audits[k].numericValue),
            Object.values(lhr.audits).filter(a=>a.score===0).map(a=>a.id).join(','))
        }
      }
    }
  } finally {await chrome.kill()}
} finally {await server.close()}
