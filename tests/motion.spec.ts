import {test,expect} from '@playwright/test'

test('failed plate leaves the current scene intact and allows retry',async({page})=>{
  await page.goto('/')
  await page.evaluate(()=>{
    const decode=HTMLImageElement.prototype.decode
    HTMLImageElement.prototype.decode=function(){
      if(this.src.includes('/4-')){
        HTMLImageElement.prototype.decode=decode
        return Promise.reject(new Error('unavailable'))
      }
      return decode.call(this)
    }
  })
  const interior=page.locator('[data-view="1"]')
  await interior.click()
  await expect(page.locator('#plate-error')).toContainText('retry')
  await expect(page.locator('#caption')).toContainText('garden')
  await expect(page.locator('[data-view="0"]')).toHaveAttribute('aria-pressed','true')
  await interior.click()
  await expect(page.locator('#caption')).toContainText('curtains')
  await expect(page.locator('#plate-error')).toBeEmpty()
  await interior.click()
  await expect(page.locator('.portal img:not([aria-hidden])')).toHaveCount(1)
})

test('reverse scroll, resize and live reduced motion preserve the scene',async({page})=>{
  await page.setViewportSize({width:1440,height:900})
  await page.goto('/')
  await page.locator('[data-view="1"]').click()
  await expect(page.locator('#caption')).toContainText('curtains')
  await page.locator('[data-view="2"]').click()
  await expect(page.locator('#caption')).toContainText('timber')
  const hero=page.locator('.hero .portal')
  const enabled=await page.evaluate(()=>CSS.supports('animation-timeline','view()'))
  if(enabled){
    const matrix=()=>hero.evaluate(el=>getComputedStyle(el).transform)
    const start=await matrix()
    await page.mouse.move(300,350)
    await page.mouse.wheel(0,420)
    await expect.poll(matrix).not.toBe(start)
    await page.mouse.wheel(0,-500)
    await expect.poll(matrix).toBe(start)
  }
  await page.setViewportSize({width:375,height:812})
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect.poll(()=>page.evaluate(()=>document.getAnimations().length)).toBe(0)
  await expect(page.locator('#pin')).toHaveAttribute('cx','129')
  await expect(page.locator('#caption')).toContainText('timber')
  await page.emulateMedia({reducedMotion:'no-preference'})
  await expect(page.locator('.portal img').last()).toHaveAttribute('alt',/timber/)
})

test('keyboard route changes and history retain filtered work',async({page})=>{
  await page.addInitScript(()=>{
    window.addEventListener('pagereveal',event=>{
      const transition=Reflect.get(event,'viewTransition')
      document.documentElement.dataset.revealed='true'
      if(!transition){
        document.documentElement.dataset.scene='no incoming transition'
        return
      }
      transition.ready.then(()=>{
        document.documentElement.dataset.scene=document.getAnimations().filter(a=>a instanceof CSSAnimation).map(a=>(a as CSSAnimation).animationName).join(',')
      },(error:Error)=>{document.documentElement.dataset.scene=error.message})
    })
    document.addEventListener('animationstart',event=>{
      if(event.animationName==='doorway' && event.pseudoElement.startsWith('::view-transition-new')){
        document.documentElement.dataset.scene=event.animationName
      }
    })
  })
  await page.bringToFront()
  await page.goto('/architecture/')
  if(await page.evaluate(()=>'onpagereveal' in window)){
    await expect(page.locator('html')).toHaveAttribute('data-revealed','true')
  }
  await page.evaluate(async()=>{
    // Wait for the incoming collection's finite entrance before requesting another snapshot.
    await document.fonts.ready
    const cards=Array.from(document.querySelectorAll('.study'))
    await Promise.all(cards.flatMap(card=>card.getAnimations()).map(animation=>animation.finished))
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  })
  await page.locator('.study').first().click()
  await expect(page.locator('h1')).toHaveText('House of Light')
  if(await page.evaluate(()=>'onpagereveal' in window && 'CSSViewTransitionRule' in window)){
    await expect(page.locator('html')).toHaveAttribute('data-scene',/doorway/)
  }
  await page.goto('/architecture/?category=houses')
  const card=page.getByRole('link',{name:'Grove House'})
  await card.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/grove-house\/$/)
  await page.goBack()
  await expect(page.getByRole('button',{name:'Houses'})).toHaveAttribute('aria-pressed','true')
  await page.goForward()
  await expect(page.locator('h1')).toHaveText('Grove House')
  await expect.poll(()=>page.evaluate(()=>document.documentElement.matches(':active-view-transition'))).toBe(false)
})

test('touch and reduced motion keep native navigation and comparison controls',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,hasTouch:true,isMobile:browser.browserType().name()!=='firefox',viewport:{width:375,height:812},reducedMotion:'reduce'})
  await page.goto('/')
  await page.locator('[data-view="2"]').tap()
  await expect(page.locator('#caption')).toContainText('timber')
  await page.locator('.work').first().tap()
  await expect(page.locator('h1')).toHaveText('House of Light')
  await expect.poll(()=>page.evaluate(()=>document.getAnimations().length)).toBe(0)
  await page.locator('[data-value="0"]').tap()
  await expect(page.getByRole('slider')).toHaveValue('0')
  await page.close()
})

test('no scripts or motion needed to open the collection and navigate studies',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false,reducedMotion:'reduce'})
  await page.goto('/')
  await page.getByRole('link',{name:'Architecture',exact:true}).click()
  await page.locator('.study').first().click()
  await expect(page.locator('h1')).toHaveText('House of Light')
  await expect(page.locator('.drawing svg:visible')).toHaveCount(2)
  await page.locator('[rel=next]').click()
  await expect(page.locator('h1')).toHaveText('Morning Room')
  await page.close()
})
