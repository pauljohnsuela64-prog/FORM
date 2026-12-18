import {test,expect} from '@playwright/test'
for(const width of [320,375,768,1440]){
  test('homepage at '+width,async({page})=>{
    await page.setViewportSize({width,height:width===1440?900:812})
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto('/')
    await page.evaluate(()=>document.fonts.ready)
    await expect(page.locator('h1')).toHaveText('House of Light')
    expect(await page.locator('.portal img').evaluate(image=>(image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    expect(await page.evaluate(()=>document.body.scrollWidth)).toBe(width)
    expect(await page.locator('.portal').evaluate(el=>getComputedStyle(el,'::before').animationName)).toBe('none')
    await expect(page.locator('.work')).toHaveCount(3)
    await page.locator('.crop img').evaluateAll(images=>Promise.all(images.map(node=>{
      const image=node as HTMLImageElement
      image.loading='eager'
      return image.decode()
    })))
    await page.screenshot({path:'.artifacts/'+width+'.png',fullPage:true})
    console.log(width,await page.evaluate(()=>performance.getEntriesByType('resource')
      .concat(performance.getEntriesByType('navigation')).reduce((n,r)=>n+(r as PerformanceResourceTiming).transferSize,0)))
    if(width<900){
      const menu=page.locator('#toggle')
      await menu.click()
      await page.keyboard.press('Escape')
      await expect(menu).toBeFocused()
      await menu.click()
    }
    await page.getByRole('link',{name:'Studio'}).click()
    await expect(page.locator('h1')).toHaveText('Studio')
  })
}
test('sample and section deep links work without JS',async({browser,baseURL})=>{
  const page=await browser.newPage({javaScriptEnabled:false,baseURL})
  await page.goto('/projects/house-of-light/')
  await expect(page.locator('h1')).toHaveText('House of Light')
  for(const link of await page.locator('header > nav a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!))){
    expect((await page.goto(link))?.status()).toBe(200)
    await expect(page.locator('[aria-current]:visible')).toHaveCount(1)
  }
  await page.close()
})
