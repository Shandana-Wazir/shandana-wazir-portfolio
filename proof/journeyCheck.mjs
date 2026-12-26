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
  if(width<1024) await page.getByRole('button',{name:'Toggle navigation'}).click()
  await page.locator('nav a[href="#journey"]').click()
  await page.waitForTimeout(1800)
  assert.equal(await page.locator('nav [aria-current]').getAttribute('href'),'#journey')
  const area=page.locator('#experience')
  assert.equal(await area.locator('article').count(),4)
  assert.equal(await area.locator('a').getAttribute('href'),await page.locator('.client a').first().getAttribute('href'))
  const education=page.locator('#education')
  const cards=education.locator('article')
  assert.equal(await cards.count(),2)
  const degree=await cards.first().textContent()
  for(const value of ["Master's Degree",'University of Peshawar','2025','In Progress']) assert(degree.includes(value))
  assert(!degree.includes('Web Development'))
  assert.match(await cards.last().textContent(),/Web Development.*SMIT/)
  assert.equal(await area.getByText('Software Development Intern',{exact:true}).count(),2)
  await education.screenshot({style:'header{visibility:hidden}',path:'proof/education'+width+'.png'})
  for(const card of await area.locator('article').all()){
    await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
    await page.waitForTimeout(180)
  }
  await page.waitForTimeout(1000)
  await area.screenshot({style:'header{visibility:hidden}',path:'proof/experience'+width+'.png'})
  assert.deepEqual(errors,[])

  console.log(width,'passed')
  await page.close()
 }
} finally {await browser.close();server.httpServer.close()}







