import {test,expect} from '@playwright/test'

const pages=['Studio','Services','Team']
for(const width of [320,375,768,1440]){
  test('practice spreads at '+width,async({page})=>{
    await page.setViewportSize({width,height:width===1440?900:812})
    await page.emulateMedia({reducedMotion:'reduce'})
    for(const name of pages){
      const slug=name.toLowerCase()
      await page.goto('/'+slug+'/')
      await expect(page.locator('h1')).toHaveText(name)
      await expect(page.locator('main')).toContainText(/fictional/i)
      await expect(page.locator('footer')).not.toContainText('Unfinished')
      await expect(page.locator('main article')).toHaveCount(3)
      await expect(page.locator('figcaption')).toContainText('Unsplash')
      await page.locator('main img').evaluate(img=>(img as HTMLImageElement).decode())
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
      expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0)
      await page.screenshot({path:'.artifacts/'+slug+'-'+width+'.png',fullPage:true})
    }
  })
}

test('practice navigation works by keyboard without scripts',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false})
  await page.goto('/studio/')
  for(const name of ['Services','Team','Studio']){
    const link=page.getByRole('navigation',{name:'Practice'}).getByRole('link',{name})
    await link.focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('h1')).toHaveText(name)
  }
  await page.close()
})

test('every service connects a matching study and the pending inquiry page',async({page})=>{
  for(const [i,title] of ['House of Light','Morning Room','Timber Fold'].entries()){
    await page.goto('/services/')
    const service=page.locator('article').nth(i)
    await expect(service.locator('a[href="/inquiry/"]')).toHaveCount(1)
    await service.getByRole('link',{name:title}).click()
    await expect(page.locator('h1')).toHaveText(title)
  }
  await page.goto('/inquiry/')
  await expect(page.locator('main')).toContainText('unfinished')
  await expect(page.locator('form')).toHaveCount(0)
})
