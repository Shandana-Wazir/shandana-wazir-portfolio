import { readFile } from 'node:fs/promises'
import { preview } from 'vite'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}})
const browser=await chromium.launch({channel:'chrome'})
try {
 for(const width of [1440,1024,768,375,320]){
  const page=await browser.newPage({isMobile:width<600,hasTouch:width<600,viewport:{width,height:width===1440?900:844},reducedMotion:width===320?'reduce':'no-preference'})
  const errors=[]
  page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text())})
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
  const downloadEvent=page.waitForEvent('download')
  await page.getByRole('link',{name:'Download CV'}).click()
  const download=await downloadEvent
  assert.equal(download.suggestedFilename(),'Shandana-Wazir-CV.pdf')
  assert.deepEqual(await readFile(await download.path()),await readFile('public/assets/Shandana-Wazir-CV.pdf'))
  await page.screenshot({path:'proof/'+width+'.png'})
  if(width===320) assert.equal(await page.locator('.badge').evaluate(el=>getComputedStyle(el).animationName),'none')
  if(width<1024) await page.getByRole('button',{name:'Toggle navigation'}).click()
  await page.locator('nav a[href="#about"]').click()
  for(const section of ['about','skills']){
    if(section==='skills') await page.locator('#about a').click()
    await page.waitForTimeout(1150)
    assert.equal(await page.locator('nav [aria-current]').getAttribute('href'),'#'+section)
    const area=page.locator('#'+section)
    assert((await area.boundingBox()).y>=75)
    if(section==='skills') assert.equal(await area.locator('article').count(),15)
    if(section==='skills') continue
    await page.waitForTimeout(700)
    await area.screenshot({style:'header{visibility:hidden}',path:'proof/'+section+width+'.png'})
  }
  assert.deepEqual(errors,[])

  console.log(width,'passed')
  await page.close()
 }
} finally {await browser.close();server.httpServer.close()}
