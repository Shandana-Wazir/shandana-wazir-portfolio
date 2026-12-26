import { preview } from 'vite'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}})
const browser=await chromium.launch({channel:'chrome'})
try {
 for(const width of [1440,1024,768,375,320]){
  const page=await browser.newPage({viewport:{width,height:width===1440?900:844},reducedMotion:width===320?'reduce':'no-preference'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('http://127.0.0.1:4173/')
  await page.waitForSelector('header',{timeout:4000})
  if(width<1024){
   await page.getByRole('button',{name:'Toggle navigation'}).click()
   assert(await page.locator('nav').isVisible())
   await page.keyboard.press('Escape')
   assert(await page.locator('nav').isHidden())
  }
  assert.equal(await page.locator('nav a').count(),7)
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForTimeout(600)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && [...document.images].every(i=>i.naturalWidth)))
  assert.equal(await page.locator('h1').textContent(),'ShandanaWazir.')
  assert((await page.locator('.actions a').first().getAttribute('href')).endsWith('#projects'))
  assert.equal(await page.getByRole('link',{name:'Download CV'}).getAttribute('download'),'Shandana-Wazir-CV.pdf')
  if(width===320) assert.equal(await page.locator('.badge').evaluate(el=>getComputedStyle(el).animationName),'none')
  for(const section of ['services','projects']){
    if(width<1024) await page.getByRole('button',{name:'Toggle navigation'}).click()
    await page.locator('nav a[href="#'+section+'"]').click()
    await page.waitForTimeout(1450)
    assert.equal(await page.locator('nav [aria-current]').getAttribute('href'),'#'+section)
    const area=page.locator('#'+section)
    const cards=area.locator('article')
    assert.equal(await cards.count(),4)
    for(const card of await cards.all()){
      await card.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
      await page.waitForTimeout(250)
    }
    await page.waitForTimeout(700)
    await area.screenshot({style:'header{visibility:hidden}',path:'proof/'+section+width+'.png'})
  }
  assert.equal(await page.locator('.project a[href*="github.com"]').count(),4)
  assert.equal(await page.locator('.project a[href*="vercel.app"]').count(),4)
  assert.equal(await page.locator('.project').filter({hasText:'Nexora'}).getByRole('link',{name:'Live Demo'}).getAttribute('href'),'https://nexora-ecommerce-website-7jib.vercel.app/')
  assert.equal(await page.locator('.client').count(),1)
  assert.deepEqual(errors,[])

  console.log(width,'passed')
  await page.close()
 }
} finally {await browser.close();server.httpServer.close()}





