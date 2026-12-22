import { test, expect } from '@playwright/test'
import { projects } from '../src/content/catalog'

const route='/projects/house-of-light/'
test('all plans and lists agree without scripts, with both states visible',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false})
  for(const project of projects){
    await page.goto('/projects/'+project.slug+'/#plan')
    const markers=page.locator('.marker')
    await expect(markers).toHaveCount(3)
    for(let i=0;i<3;i++){
      const link=markers.nth(i)
      const target=(await link.getAttribute('href'))!
      const item=page.locator('.zone-list a').nth(i)
      await expect(item).toHaveAttribute('href',target)
      await expect(page.locator(target)).toHaveText(await item.innerText())
      await link.click()
      await expect(page.locator(target)).toBeFocused()
    }
    await expect(page.locator('.drawing svg:visible')).toHaveCount(2)
    await expect(page.locator('.compare-tools')).toBeHidden()
    await expect(page.locator('#transformation')).toContainText('Illustrative')
  }
  await page.close()
})

for(const width of [320,375,768,1440]){
  test('plan and comparison '+width,async({page})=>{
    await page.setViewportSize({width,height:width===1440?900:812})
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto(route+'#plan')
    await page.evaluate(()=>document.fonts.ready)
    await page.locator('#plan').screenshot({path:'.artifacts/plan-'+width+'.png'})
    await page.locator('.marker').nth(1).focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('.zone-list h3').nth(1)).toBeFocused()
    const slider=page.getByRole('slider')
    await slider.focus()
    await page.keyboard.press('ArrowRight')
    await expect(slider).toHaveValue('51')
    await expect(slider).toHaveAccessibleDescription(/51% before, 49% after/)
    await expect(slider).toHaveAttribute('aria-valuetext','51% before, 49% after')
    await page.keyboard.press('Home')
    await expect(slider).toHaveValue('0')
    await page.keyboard.press('End')
    await expect(slider).toHaveValue('100')
    await page.getByRole('button',{name:'After',exact:true}).click()
    await expect(slider).toHaveValue('0')
    await page.getByRole('button',{name:'Before',exact:true}).click()
    await expect(slider).toHaveValue('100')
    await page.getByRole('button',{name:'Split'}).click()
    await page.locator('#transformation').screenshot({path:'.artifacts/compare-'+width+'.png'})
    await slider.scrollIntoViewIfNeeded()
    const box=(await slider.boundingBox())!
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2)
    await page.mouse.down()
    await page.mouse.move(box.x+box.width*.8,box.y+box.height/2,{steps:6})
    await page.mouse.up()
    expect(Number(await slider.inputValue())).toBeGreaterThan(70)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    expect(await page.locator('#transformation').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
  })
}

test('touch drag, shortcuts and interior return path',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,hasTouch:true,isMobile:browser.browserType().name()!=='firefox',viewport:{width:375,height:812}})
  await page.goto('/interiors/')
  await page.locator('#morning-room .plan-link').tap()
  await expect(page).toHaveURL(/morning-room\/#plan$/)
  await page.locator('.marker').first().tap()
  await expect(page.locator('.zone-list h3').first()).toBeFocused()
  const slider=page.getByRole('slider')
  await slider.scrollIntoViewIfNeeded()
  const box=(await slider.boundingBox())!
  if(browser.browserType().name()==='chromium'){
    const session=await page.context().newCDPSession(page)
    for(const fraction of [.5,.6,.7,.8]){
      await session.send('Input.dispatchTouchEvent',{type:fraction===.5?'touchStart':'touchMove',
        touchPoints:[{x:box.x+box.width*fraction,y:box.y+box.height/2}]})
    }
    await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  }else{
    // CDP touch sequences are Chromium-only. Exercise the same endpoint with a tap.
    await slider.tap({position:{x:box.width*.8,y:box.height/2}})
  }
  expect(Number(await slider.inputValue())).toBeGreaterThan(70)
  await page.getByRole('button',{name:'After',exact:true}).tap()
  await expect(slider).toHaveValue('0')
  await page.locator('.interior-return').tap()
  await expect(page).toHaveURL(/interiors\/#morning-room$/)
  await page.close()
})
