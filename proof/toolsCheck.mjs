import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4175,strictPort:true}})
const browser=await chromium.launch({channel:'chrome'})
try{
 await Promise.all([320,375,768,1024,1440].map(async width=>{
  const reduced=width===320
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:reduced?'reduce':'no-preference'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text())})
  await page.goto('http://127.0.0.1:4175/')
  await page.evaluate(()=>document.fonts.ready)
  assert(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1)))))
  if(width===1440){
    const urls=await page.locator('a[href^="https"]').evaluateAll(links=>[...new Set(links.map(a=>a.href))])
    await Promise.all(urls.map(async url=>{
      try{const r=await fetch(url,{signal:AbortSignal.timeout(12000)})
        console.log(r.status,url)
      }catch(e){console.log(url,e.message)}
    }))
  }
  for(const name of ['skills','tools']){
  const section=page.locator('#'+name)
  const tools=name==='tools'
  const cards=section.locator('article')
  const buttons=section.locator('button')
  assert.equal(await buttons.count(),tools?3:4)
  assert.equal(await cards.count(),tools?12:15)
  assert.equal(await cards.first().evaluate(el=>Number(getComputedStyle(el).opacity)>.01),reduced)
  await section.evaluate(el=>el.scrollIntoView({behavior:'instant'}))
  await page.waitForTimeout(1000)
  assert.equal(await cards.first().evaluate(el=>getComputedStyle(el).opacity),'1')
  await cards.first().hover()
  await page.waitForTimeout(350)
  assert.equal(await cards.first().evaluate(el=>getComputedStyle(el).scale),reduced?'none':'1.025')
  await page.mouse.move(0,0)
  for(const [i,count] of tools?[[1,8],[2,4],[0,12]]:[[1,8],[2,4],[3,3],[0,15]]){
    const button=buttons.nth(i)
    await button.focus()
    await button.press(i%2?'Space':'Enter')
    await page.waitForTimeout(80)
    assert.equal(await button.getAttribute('aria-pressed'),'true')
    assert.equal(await cards.count(),count)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  }
  await page.evaluate(()=>document.activeElement.blur())
  await page.setViewportSize({width,height:Math.ceil((await section.boundingBox()).height)+160})
  await section.evaluate(el=>el.scrollIntoView({behavior:'instant'}))
  await page.waitForTimeout(1200)
  assert.equal(await section.locator('small').count(),tools?2:0)
  assert(await cards.evaluateAll(nodes=>nodes.every(el=>getComputedStyle(el).opacity==='1' && el.querySelector('img').naturalWidth>0 && el.scrollWidth<=el.clientWidth)))
  await section.screenshot({style:'header{visibility:hidden}',path:'proof/'+name+width+'.png'})
  if(tools) assert.equal(await section.locator('.tool-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),width>=1200?6:width>=900?4:width>=600?3:2)
  await page.setViewportSize({width,height:850})
  }
  for(const name of ['projects','experience']){
    const area=page.locator('#'+name)
    for(const card of await area.locator('article').all()){
      await card.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
      await page.waitForTimeout(180)
    }
    await page.waitForTimeout(950)
    await area.screenshot({style:'header{visibility:hidden}',path:'proof/'+name+width+'.png'})
  }
  assert(await page.evaluate(()=>[...document.images].every(img=>img.naturalWidth>0)&&document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
  console.log(width,'passed')
 }))
}finally{await browser.close();server.httpServer.close()}
