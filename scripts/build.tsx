import { build } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { Shell } from '../src/pages/Shell'
import { projects, plates, validate, type Project } from '../src/content/catalog'
import { projectPath, sectionPath, sections } from '../src/utils/routes'

validate(projects)
await build({
  publicDir: "review",
  build: { copyPublicDir:false, rollupOptions: {
    input: 'src/client.ts',
    output: { entryFileNames: 'client.js', assetFileNames: 'style[extname]' }
  }}
})
mkdirSync('dist/assets', {recursive:true})
function copy(file:string) {
  copyFileSync('review/assets/'+file, 'dist/assets/'+file)
  return readFileSync('dist/assets/'+file).length
}
function budget(name:string, bytes:number, limit:number) {
  console.log(name, bytes, 'bytes')
  if(bytes>limit) throw new Error(name+' exceeds '+limit)
}
const js = gzipSync(readFileSync('dist/client.js')).length
const css = gzipSync(readFileSync('dist/style.css')).length
budget('gzip JS',js,120000)
budget('gzip CSS',css,35000)
let fonts = 0
for(const font of ['dm-sans','instrument-serif']){
  fonts += copy(font+'.woff2')
  copy(font+'.txt')
}
budget('Fonts',fonts,100000)
let previews = 0
for(const {file} of plates.values()){
  const mobile = copy(file+'-720.webp')
  const wide = copy(file+'-1600.webp')
  budget('Mobile plate', mobile,350000)
  budget('Desktop plate', wide,600000)
  previews += mobile
}
function page(path:string,title:string,project?:Project){
  const html = '<!doctype html>'+renderToStaticMarkup(
    <html lang="en"><head>
      <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title+' — FORM'}</title>
      <link rel="stylesheet" href="/style.css"/>
      <script type="module" src="/client.js"/>
    </head><body><Shell path={path} title={title} project={project}/></body></html>)
  mkdirSync('dist'+path,{recursive:true})
  writeFileSync('dist'+path+'index.html',html)
  budget(path,Buffer.byteLength(html)+js+css+fonts+(project ? readFileSync('dist/assets/'+plates.get(project.cover)!.file+'-1600.webp').length : 0)+(path==='/' ? previews : 0),1000000)
}
page('/','Architecture & Interiors',projects[0])
for(const name of sections) page(sectionPath(name),name)
for(const project of projects) page(projectPath(project.slug),project.title,project)
