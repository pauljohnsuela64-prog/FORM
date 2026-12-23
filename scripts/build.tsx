import { Metadata, buildOrigin } from './metadata'
import { practice } from '../src/content/practice'
import { build } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { Shell } from '../src/pages/Shell'
import { projects, plates, architecture, featured, validate, type Project } from '../src/content/catalog'
import { projectPath, sectionPath, sections } from '../src/utils/routes'

import { plans } from '../src/content/plans'
import { stories } from '../src/content/stories'

import { interiors, validateRooms } from '../src/content/rooms'

const origin=buildOrigin(process.env)
const routes:string[]=[]
// Avoid a late browser icon request during local consultation.
const icon='data:image/svg+xml;base64,'+readFileSync('assets/favicon.svg').toString('base64')
validate(projects)
validateRooms()
for(const project of projects){
  if(!plans[project.slug]) throw new Error('Missing plan for '+project.slug)
  const story=stories[project.slug]
  if(!story || (story.reference && !plates.has(story.reference.key)))
    throw new Error('Missing narrative or reference for '+project.slug)
}
await build({
  publicDir: "review",
  build: { copyPublicDir:false, rollupOptions: {
    input: 'src/client.ts',
    output: { entryFileNames: 'client.js', assetFileNames: 'style[extname]' }
  }}
})
mkdirSync('dist/assets', {recursive:true})
function copy(file:string,folder="review/assets/") {
  copyFileSync(folder+file, 'dist/assets/'+file)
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
function imageWeight(project:Pick<Project,'cover'>, width:number){
  return readFileSync('dist/assets/'+plates.get(project.cover)!.file+'-'+width+'.webp').length
}
for(const {file,collectionAsset} of plates.values()){
  const folder=collectionAsset?'assets/architecture/':'review/assets/'
  if(collectionAsset) budget('Small preview',copy(file+'-480.webp',folder),350000)
  const mobile = copy(file+'-720.webp',folder)
  const wide = copy(file+'-1600.webp',folder)
  budget('Mobile plate', mobile,350000)
  budget('Desktop plate', wide,600000)

}
const sittingSmall=copy('sitting-720.webp','assets/interiors/')
const sittingWide=copy('sitting-1600.webp','assets/interiors/')
budget('Interior mobile',sittingSmall,350000)
budget('Interior desktop',sittingWide,600000)
// Declare navigation eligibility before the external animation stylesheet loads.
const navigationCSS='@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}'
function page(path:string,title:string,project?:Project){
  routes.push(path)
  const html = '<!doctype html>'+renderToStaticMarkup(
    <html lang="en"><head>
      <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
      <style>{navigationCSS}</style>
      <Metadata path={path} title={title} project={project} origin={origin}/>
      <link rel="icon" href={icon}/>
      {['dm-sans','instrument-serif'].map(font=><link key={font} rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={'/assets/'+font+'.woff2'}/>)}
      <link rel="stylesheet" href="/style.css"/>
      <script type="module" src="/client.js"/>
    </head><body><Shell path={path} title={title} project={project}/></body></html>)
  mkdirSync('dist'+path,{recursive:true})
  writeFileSync('dist'+path+'index.html',html)
  const previews = path==='/' ? featured : path==='/architecture/' ? architecture : path==='/interiors/' ? interiors : []
  const media = previews.reduce((sum,p)=>sum+imageWeight(p,path==='/architecture/' && !plates.get(p.cover)!.collectionAsset ? 1600 : 720),0)
  const companion=project && path!=='/' && stories[project.slug].reference
  const extra=companion ? readFileSync('dist/assets/'+plates.get(companion.key)!.file+'-720.webp').length : 0
  const opening=practice[path]
  budget(path,(opening ? imageWeight(opening,1600) : 0)+(path==='/interiors/' ? Math.max(sittingSmall,sittingWide) : 0)+extra+Buffer.byteLength(html)+js+css+fonts+(project ? imageWeight(project,1600) : 0)+media,1000000)
}
page('/','Architecture & Interiors',projects[0])
for(const name of sections) page(sectionPath(name),name)
for(const project of projects) page(projectPath(project.slug),project.title,project)

writeFileSync('dist/404.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><style>'+navigationCSS+'</style><title>Page not found — FORM</title><link rel="stylesheet" href="/style.css"></head><body><main class="container"><h1>Page not found</h1><a class="action" tabindex="0" href="/">Return to FORM</a></main></body></html>')
writeFileSync('dist/robots.txt',origin
  ? 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n'
  : 'User-agent: *\nDisallow: /\n')
if(origin){
  const entries=routes.map(path=>'<url><loc>'+origin+path+'</loc></url>')
  writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.join('\n')+'\n</urlset>\n')
}
