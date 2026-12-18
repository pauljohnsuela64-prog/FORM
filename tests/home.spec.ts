import {test,expect} from '@playwright/test'

test('doorway opens and keyboard selection updates the entire plate',async({page})=>{
  await page.goto('/')
  await expect(page.locator('.portal img')).toBeVisible()
  expect(await page.locator('.portal').evaluate(el=>getComputedStyle(el,'::before').animationName)).toContain('door')
  await page.locator('[data-view="1"]').focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#caption')).toContainText('curtains')
  await expect(page.locator('#pin')).toHaveAttribute('cx','64')
  await expect(page.locator('.portal img').last()).toHaveAttribute('alt',/curtains/)
  await page.locator('[data-view="2"]').click()
  await expect(page.locator('#caption')).toContainText('timber')
  await page.locator('[data-view="0"]').click()
  await expect(page.locator('#caption')).toContainText('garden')
})

test('late decode cannot replace a newer view',async({page})=>{
  await page.goto('/')
  await page.evaluate(()=>{
    const decode=HTMLImageElement.prototype.decode
    HTMLImageElement.prototype.decode=function(){
      if(this.src.includes('/4-'))return new Promise<void>(resolve=>Object.assign(window,{release:resolve}))
      return decode.call(this)
    }
  })
  await page.locator('[data-view="1"]').click()
  await expect(page.locator('#caption')).toContainText('garden')
  await page.locator('[data-view="2"]').click()
  await expect(page.locator('#caption')).toContainText('timber')
  await page.evaluate(()=>Reflect.get(window,'release')())
  await expect(page.locator('[aria-pressed=true]')).toHaveAttribute('data-view','2')
  await expect(page.locator('#pin')).toHaveAttribute('cx','129')
})

test('homepage paths stay usable without scripts',async({browser,baseURL})=>{
  const page=await browser.newPage({javaScriptEnabled:false,baseURL})
  await page.goto('/')
  await page.setViewportSize({width:375,height:812})
  await page.locator('summary').click()
  await expect(page.locator('details nav a').first()).toBeVisible()
  await expect(page.locator('.portal img')).toBeVisible()
  await expect(page.locator('#views')).toBeHidden()
  for(const url of await page.locator('.work, .consult').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!))){
    expect((await page.goto(url))?.status()).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
  }
  await page.close()
})
