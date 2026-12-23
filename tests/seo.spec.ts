import {test,expect} from '@playwright/test'
import {globSync} from 'node:fs'
import {productionOrigin,buildOrigin} from '../scripts/metadata'

test('production metadata requires an explicit secure origin',()=>{
  expect(productionOrigin('preview','https://form.example.org')).toBeUndefined()
  expect(productionOrigin('production')).toBeUndefined()
  expect(productionOrigin('production','https://FORM.example.org/')).toBe('https://form.example.org')
  for(const bad of ['http://form.example.org','https://localhost','https://127.0.0.1','https://form.local',
    'https://a:b@form.example.org','https://example.org/work','https://example.org:444','https://example.org?x','https://example.org#x']){
    expect(()=>productionOrigin('production',bad)).toThrow()
  }
})

test('static routes, links, metadata, assets and console',async({page,request})=>{
  test.setTimeout(180000)
  const routes=globSync('dist/**/index.html').map(f=>f.slice(4,-10).replaceAll('\\','/'))
  const origin=buildOrigin(process.env)
  const titles=new Set<string>()
  const descriptions=new Set<string>()
  const errors:string[]=[]
  const targets=new Map<string,string[]>()
  const links:URL[]=[]
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  for(const path of routes){
    expect((await page.goto(path))?.status()).toBe(200)
    // This crawl checks settled documents. Rapid interruptions have dedicated motion tests.
    await expect.poll(()=>page.evaluate(()=>CSS.supports('selector(:active-view-transition)') &&
      document.documentElement.matches(':active-view-transition'))).toBe(false)
    const data=await page.evaluate(async()=>{
      await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
      const meta=(key:string)=>document.querySelector<HTMLMetaElement>('meta[name="'+key+'"],meta[property="'+key+'"]')?.content
      return {
        title:document.title,description:meta('description'),robots:meta('robots'),
        names:[meta('og:title'),meta('twitter:title')],copy:[meta('og:description'),meta('twitter:description')],
        urls:[document.querySelector('link[rel=canonical]')?.getAttribute('href'),meta('og:url')],
        images:[meta('og:image'),meta('twitter:image')],alt:meta('og:image:alt'),
        json:document.querySelector('script[type="application/ld+json"]')?.textContent,
        ids:[...document.querySelectorAll('[id]')].map(el=>el.id),
        links:[...document.links].map(a=>a.href)
      }
    })
    expect(data.title).toContain('FORM')
    expect(data.description).toMatch(/fictional/i)
    titles.add(data.title)
    descriptions.add(data.description!)
    expect(data.names).toEqual([data.title,data.title])
    expect(data.copy).toEqual([data.description,data.description])
    targets.set(path,data.ids)
    links.push(...data.links.map(href=>new URL(href)))
    if(origin){
      expect(data.urls).toEqual([origin+path,origin+path])
      expect(data.robots).toBeUndefined()
      expect(data.alt).toBeTruthy()
      expect(data.images[0]).toBe(data.images[1])
      const image=new URL(data.images[0]!)
      expect(image.origin).toBe(origin)
      expect((await request.get(image.pathname)).headers()['content-type']).toContain('image/webp')
      expect(JSON.parse(data.json!)).toMatchObject({url:origin+path,image:image.href,name:data.title,description:data.description})
    }else{
      expect(data.robots).toContain('noindex')
      expect([...data.urls,...data.images].every(x=>!x)).toBe(true)
      expect(data.json).toBeUndefined()
    }
  }
  expect(titles.size).toBe(routes.length)
  expect(descriptions.size).toBe(routes.length)
  for(const link of links){
    expect(link.origin).toBe(new URL(page.url()).origin)
    expect(routes).toContain(link.pathname)
    if(link.hash)expect(targets.get(link.pathname),link.href).toContain(link.hash.slice(1))
  }
  expect(errors).toEqual([])
  const robots=await (await request.get('/robots.txt')).text()
  const map=await request.get('/sitemap.xml')
  if(origin){
    expect(robots).toContain('Sitemap: '+origin+'/sitemap.xml')
    expect(map.status()).toBe(200)
    const locations=await page.evaluate(xml=>[...new DOMParser().parseFromString(xml,'application/xml').querySelectorAll('loc')].map(el=>el.textContent),await map.text())
    expect(locations.sort()).toEqual(routes.map(path=>origin+path).sort())
  }else{
    expect(robots).toContain('Disallow: /')
    expect(map.status()).toBe(404)
  }
})

test('missing paths return a real 404 and accessible recovery',async({page})=>{
  for(const path of ['/missing/','/projects/unknown/','/missing.html','/assets/missing.webp']){
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('Page not found')
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex')
  }
  await page.getByRole('link',{name:'Return to FORM'}).click()
  await expect(page.locator('h1')).toHaveText('House of Light')
})

test('approved USD ranges remain available',async({page})=>{
  await page.goto('/inquiry/')
  await expect(page.getByLabel('Budget (USD)').locator('option')).toHaveText([
    'Undecided','Under $25,000','$25,000 – $99,999','$100,000 – $499,999','$500,000 or more'
  ])
})

test('previews cannot inherit production metadata and production requires domain verification',()=>{
  const settings={FORM_BUILD:'production',FORM_SITE_URL:'https://studio.example.org',FORM_ORIGIN_VERIFIED:'true'}
  expect(buildOrigin(settings)).toBeUndefined()
  for(const env of [{VERCEL_ENV:'preview'},{VERCEL:'1'},{CF_PAGES:'1'},{NETLIFY:'true'}]){
    expect(buildOrigin({...settings,...env})).toBeUndefined()
    expect(buildOrigin({...env,FORM_BUILD:'fixture'})).toBeUndefined()
  }
  const prod={...settings,VERCEL_ENV:'production',VERCEL_PROJECT_PRODUCTION_URL:'studio.example.org'}
  expect(()=>buildOrigin(prod)).toThrow()
  expect(()=>buildOrigin({VERCEL_ENV:'production'})).toThrow()
  // Use the provider's documentation hostname only as a string in the validator test.
  const host='vercel.com'
  const valid={...prod,FORM_SITE_URL:'https://'+host,VERCEL_PROJECT_PRODUCTION_URL:host}
  expect(buildOrigin(valid)).toBe(valid.FORM_SITE_URL)
  expect(()=>buildOrigin({...valid,FORM_ORIGIN_VERIFIED:'false'})).toThrow()
  expect(()=>buildOrigin({...valid,VERCEL_PROJECT_PRODUCTION_URL:'different.example.org'})).toThrow()
  expect(buildOrigin({FORM_BUILD:'fixture'})).toBe('https://form.example.org')
})
