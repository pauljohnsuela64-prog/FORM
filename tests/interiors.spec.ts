import { test, expect } from '@playwright/test'
import { projects } from '../src/content/catalog'

const rooms = projects.filter(project=>project.disciplines.includes('Interiors'))

for(const width of [320,375,768,1440]){
  test('interiors keyboard and layout '+width, async({page})=>{
    await page.setViewportSize({width,height:width===1440?900:812})
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto('/interiors/')
    await expect(page.locator('h1')).toHaveText('Interiors')
    await expect(page.locator('.room')).toHaveCount(rooms.length)
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode()}))
    })
    expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0)
    await page.screenshot({path:'.artifacts/interiors-'+width+'.png',fullPage:true})
    const link=page.locator('.room-index a').nth(1)
    await link.focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#morning-room$/)
    const summary=page.locator('#morning-room summary').first()
    await summary.focus()
    await page.keyboard.press('Space')
    await expect(page.locator('#morning-room details[open]')).toHaveCount(1)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    await page.locator('#morning-room .related').click()
    await expect(page.locator('h1')).toHaveText('Timber Fold')
  })
}

test('room notes, detail anchors and return links work without scripts',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false})
  for(const room of rooms){
    await page.goto('/interiors/#'+room.slug)
    const section=page.locator('#'+room.slug)
    for(const material of room.materials){
      await section.locator('summary').filter({hasText:material}).click()
      await expect(section.locator('details[open] p').last()).toBeVisible()
    }
    await section.locator('.material-link').click()
    await expect(page.locator('#materials h2')).toHaveText(room.materials.join(' & '))
    await page.locator('.interior-return').click()
    await expect(page).toHaveURL(new URL('/interiors/#'+room.slug,baseURL).href)
  }
  await page.close()
})

test('mixed study keeps the same project URL and doorway entrance',async({page})=>{
  await page.goto('/architecture/?category=houses')
  const path=await page.getByRole('link',{name:'House of Light'}).getAttribute('href')
  await page.goto('/interiors/')
  await expect(page.locator('#house-of-light .project-link')).toHaveAttribute('href',path!)
  expect(await page.locator('.portal').evaluate(el=>getComputedStyle(el,'::before').animationName)).toBe('door')
  await page.locator('.collection-link').click()
  await expect(page.locator('.study')).toHaveCount(4)
})
