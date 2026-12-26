import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4186,strictPort:true}})
const browser=await chromium.launch({channel:'chrome'})
try{
for(const width of [320,375,768,1024,1440]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
 const errors=[]
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('http://127.0.0.1:4186/')
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForTimeout(450)
 console.log(await p.evaluate(()=>[...document.querySelectorAll('section,article,footer,header')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.id,el.className,el.scrollWidth,el.clientWidth])))
 assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth))
 await p.screenshot({fullPage:true,path:'proof/full'+width+'.png'})
 for(const id of ['education','services']){
  await p.locator('#'+id).screenshot({style:'header{visibility:hidden}',path:'proof/'+id+width+'.png'})
 }
 await p.locator('.actions a').click()
 assert.equal(new URL(p.url()).hash,'#projects')
 for(const id of ['about','skills','services','projects','journey','contact','home']){
  if(width<1024)await p.locator('header button').click()
  await p.locator('nav a[href="#'+id+'"]').click()
  assert.equal(new URL(p.url()).hash,'#'+id)
 }
 assert.deepEqual(errors,[])
 console.log(width,'ok')
 await p.close()
}
}finally{await browser.close();server.httpServer.close()}
