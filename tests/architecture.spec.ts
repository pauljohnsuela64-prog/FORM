import {test,expect} from '@playwright/test'

for(const width of [320,375,768,1440]){
  test('architecture at '+width,async({page})=>{
    await page.setViewportSize({width,height:width===1440?900:812})
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto('/architecture/')
    const cards=page.locator('.study:visible')
    await expect(cards).toHaveCount(4)
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
    })
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    await page.screenshot({path:'.artifacts/architecture-'+width+'.png',fullPage:true})
    const houses=page.getByRole('button',{name:'Houses'})
    await houses.focus()
    await page.keyboard.press('Enter')
    await expect(houses).toHaveAttribute('aria-pressed','true')
    await expect(page.getByRole('status')).toHaveText('2 studies')
    await expect(cards).toHaveCount(2)
    expect(await cards.first().evaluate(el=>getComputedStyle(el).animationName)).toBe('none')
    await expect(page).toHaveURL(/category=houses/)
    await page.reload()
    await expect(cards).toHaveCount(2)
    await page.getByRole('button',{name:'Pavilions'}).click()
    await expect(cards.first()).toContainText('Shadow Court')
    await page.goBack()
    await expect(cards.first()).toContainText('House of Light')
    await page.goForward()
    await expect(cards.first()).toContainText('Shadow Court')
    await page.getByRole('button',{name:'All studies'}).click()
    await expect(cards).toHaveCount(4)
    await expect(page).toHaveURL(/architecture\/$/)
  })
}
test('unknown selection recovers and preserves other parameters',async({page})=>{
  await page.goto('/architecture/?category=removed&ref=studio')
  await expect(page.getByRole('status')).toHaveText('0 studies')
  await page.getByRole('button',{name:'Reset filter'}).click()
  await expect(page.getByRole('status')).toHaveText('4 studies')
  await expect(page).toHaveURL(/architecture\/\?ref=studio/)
})
test('unfiltered static index links to matching project pages',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false})
  await page.goto('/architecture/?category=houses')
  await expect(page.locator('.study:visible')).toHaveCount(4)
  await expect(page.locator('#filters')).toBeHidden()
  for(const card of await page.locator('.study').evaluateAll(nodes=>nodes.map(a=>({
    path:a.getAttribute('href')!,title:a.querySelector('h2')!.textContent!
  })))){
    expect((await page.goto(card.path))?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveText(card.title)
  }
  await page.close()
})
