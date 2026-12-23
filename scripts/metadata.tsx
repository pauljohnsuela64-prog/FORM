import {isIP} from 'node:net'
import {plates,type Project} from '../src/content/catalog'
import {practice} from '../src/content/practice'

const descriptions:Record<string,string>={
  '/':'Explore FORM, a fictional architecture and interiors studio, through photographic studies of light, thresholds and materials.',
  '/architecture/':'Browse four fictional houses and pavilions by FORM. Explore plans, material studies and illustrated design comparisons.',
  '/interiors/':'Explore three fictional interiors through room drawings, material palettes and related FORM design studies.',
  '/studio/':'Meet the fictional FORM studio and discover how light, movement and everyday rituals shape its concept studies.',
  '/services/':'Explore three illustrative design services from FORM, a fictional studio, with related architecture and interior studies.',
  '/team/':'Meet the fictional design team behind FORM through three illustrative profiles and their approaches to space.',
  '/inquiry/':'Try a fictional design consultation with sample details. Review and clear a local draft without sending a message or booking a service.'
}

export function productionOrigin(mode?:string,value?:string){
  if(mode!=='production'||!value)return
  const url=new URL(value)
  if(!/^https:\/\/[a-z0-9.-]+\/?$/i.test(value)||isIP(url.hostname)||
     !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(url.hostname)||
     /\.(localhost|local|internal|invalid|test)$/.test(url.hostname)||url.hostname.length>253)
    throw new Error('FORM_SITE_URL must be a public HTTPS origin without a path, credentials or port')
  return url.origin
}

export function Metadata({path,title,project,origin}:{path:string,title:string,project?:Project,origin?:string}){
  const name=title+' — FORM'
  const description=descriptions[path] || (project && project.title+' is a fictional FORM design study. '+project.summary+' Explore its plan and materials.')
  if(!description)throw new Error('Missing description for '+path)
  const plate=plates.get(project?.cover??practice[path]?.cover??(path==='/interiors/'?'interior':'facade'))!
  const url=origin && origin+path
  const image=origin+'/assets/'+plate.file+'-1600.webp'
  return <>
    <title>{name}</title>
    <meta name="description" content={description}/>
    <meta property="og:type" content="website"/>
    <meta property="og:site_name" content="FORM"/>
    <meta property="og:title" content={name}/>
    <meta property="og:description" content={description}/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={name}/>
    <meta name="twitter:description" content={description}/>
    {url ? <>
      <link rel="canonical" href={url}/>
      <meta property="og:url" content={url}/>
      <meta property="og:image" content={image}/>
      <meta property="og:image:alt" content={plate.alt}/>
      <meta name="twitter:image" content={image}/>
      <meta name="twitter:image:alt" content={plate.alt}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        '@context':'https://schema.org','@type':path==='/'?'WebSite':'WebPage',name,url,description,image
      }).replaceAll('<','\\u003c')}}/>
    </> : <meta name="robots" content="noindex, nofollow"/>}
  </>
}

// The reserved fixture is local only. A preview must ignore production settings.
export function buildOrigin(env:NodeJS.ProcessEnv){
  if(env.VERCEL_ENV==='production'){
    const origin=productionOrigin(env.FORM_BUILD,env.FORM_SITE_URL)
    if(!origin || env.FORM_ORIGIN_VERIFIED!=='true' ||
       origin!=='https://'+env.VERCEL_PROJECT_PRODUCTION_URL ||
       /\.(example|example\.(org|net|com))$/.test(new URL(origin).hostname) ||
       /^https:\/\/example\.(org|net|com)$/.test(origin)){
      throw new Error('Verify the production HTTPS domain and production-only settings before release')
    }
    return origin
  }
  if(env.VERCEL || env.VERCEL_ENV || env.CF_PAGES || env.NETLIFY)return
  if(env.FORM_BUILD==='fixture')return 'https://form.example.org'
}
