import {test,expect} from '@playwright/test'
import {globSync} from 'node:fs'

test('keyboard access and enlarged text on every built route',async({page})=>{
  test.setTimeout(90000)
  await page.emulateMedia({reducedMotion:'reduce'})
  const routes=globSync('dist/**/index.html')
  expect(routes.length).toBeGreaterThanOrEqual(13)
  for(const file of routes){
    await page.setViewportSize({width:320,height:200})
    await page.goto(file.slice(4,-10).replaceAll('\\','/'))
    await expect(page.getByRole('main')).toHaveCount(1)
    await expect(page.getByRole('heading',{level:1})).toHaveCount(1)
    await page.keyboard.press('Tab')
    await expect(page.locator('.skip')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%'})
    await page.locator('summary#toggle').focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('navigation',{name:'Primary'})).toHaveCount(1)
    await expect(page.locator('header details a').first()).toBeFocused()
    await expect(page.locator(':focus')).toHaveCSS('outline-style','solid')
    await page.keyboard.press('Escape')
    await expect(page.locator('#toggle')).toBeFocused()
    for(const width of [320,1024]){
      await page.setViewportSize({width,height:600})
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),file).toBeLessThanOrEqual(width)
    }
  }
})

test('errors identify fields and keyboard users can bypass the draft',async({page})=>{
  await page.goto('/inquiry/')
  await page.locator('#preview').click()
  await expect(page.getByRole('alert')).toContainText('Service, Project scope, Sample name, Sample email')
  await expect(page.locator('#service')).toHaveAccessibleDescription(/Choose the service/)
  await page.selectOption('#service',{index:1})
  await page.fill('#scope','Room')
  await page.fill('#alias','Sample')
  await page.fill('#email','sample@example.com')
  await page.locator('#preview').click()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.locator('#edit')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#answers-title')).toBeFocused()
  await expect(page).toHaveURL(/\/inquiry\/$/)
})
