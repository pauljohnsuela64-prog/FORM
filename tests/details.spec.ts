import { test, expect } from '@playwright/test'
import { projects } from '../src/content/catalog'

test('every static study has a narrative, credits and a complete navigation loop',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false})
  await page.goto('/projects/house-of-light/')
  for(const [i,project] of projects.entries()){
    await expect(page.locator('h1')).toHaveText(project.title)
    await expect(page.locator('article')).toContainText('Fictional study')
    await expect(page.locator('article')).toContainText(project.concept)
    await expect(page.locator('article')).toContainText(project.materials.join(' · '))
    await expect(page.locator('footer')).not.toContainText('Unfinished')
    const credits=page.locator('article figcaption')
    expect(await credits.count()).toBeGreaterThanOrEqual(2)
    for(const credit of await credits.all()) await expect(credit).toContainText('Unsplash')
    await expect(page.locator('a[rel=prev]')).toHaveAttribute('href','/projects/'+projects.at(i-1)!.slug+'/')
    await page.locator('a[rel=next]').click()
  }
  await expect(page).toHaveURL(/house-of-light\/$/)
  await page.close()
})

test('collection history and keyboard navigation',async({page})=>{
  await page.goto('/architecture/?category=pavilions')
  await page.getByRole('link',{name:'Shadow Court'}).click()
  await expect(page.locator('h1')).toHaveText('Shadow Court')
  await page.goBack()
  await expect(page.locator('.study:visible')).toHaveCount(2)
  await expect(page.getByRole('button',{name:'Pavilions'})).toHaveAttribute('aria-pressed','true')
  await page.goForward()
  const next=page.locator('a[rel=next]')
  await next.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toHaveText('Grove House')
})

for(const width of [320,375,768,1440]){
  test('project detail layout '+width,async({page})=>{
    await page.setViewportSize({width,height:width===1440?900:812})
    await page.emulateMedia({reducedMotion:'reduce'})
    for(const project of projects){
      await page.goto('/projects/'+project.slug+'/')
      const sizes=await page.evaluate(async()=>{
        await document.fonts.ready
        await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
        return [document.documentElement.scrollWidth, document.getAnimations().length]
      })
      expect(sizes).toEqual([width,0])
      if(project.number==='01'||project.number==='05'){
        await page.screenshot({path:'.artifacts/'+project.slug+'-'+width+'.png',fullPage:true})
      }
    }
  })
}

test('Thresholds motion uses one cover transfer and optional references',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto('/projects/house-of-light/')
  await expect(page.locator('.comparison')).toHaveCount(1)
  expect(await page.locator('.vista .portal').evaluate(el=>getComputedStyle(el,'::before').animationName)).toBe('door')
  await page.getByRole('link',{name:'Read the study'}).click()
  await expect(page).toHaveURL(/#concept$/)
  await page.locator('.fragment img').evaluate((img: HTMLImageElement)=>img.decode())
  expect(await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.includes('/assets/0-')).length)).toBe(1)
  await page.goto('/projects/morning-room/')
  await expect(page.locator('.comparison')).toHaveCount(0)
})
