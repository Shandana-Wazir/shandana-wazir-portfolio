import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}})
const browser=await chromium.launch({channel:'chrome'})
try{
for(const width of [1440,1024,768,375,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'})
 page.setDefaultTimeout(5000)
 const errors=[]
 page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text())})
  page.on('pageerror',e=>errors.push(e.message))
 let calls=0
 await page.route('https://formsubmit.co/**',async route=>{
   calls++
   const request=route.request()
   assert.equal(request.method(),'POST')
   assert.equal(request.url(),'https://formsubmit.co/ajax/shandanawazir4@gmail.com')
   const data=await new Response(request.postDataBuffer(),{headers:{'Content-Type':request.headers()['content-type']}}).formData()
   assert.deepEqual(Object.fromEntries(data),{name:'Test',email:'test@example.com',subject:'Test',message:'Preview only'})
   const replies=[{success:'false'},{success:true,message:'Please activate your form'},{success:'true'}]
   await page.waitForFunction(()=>document.querySelector('form').getAttribute('aria-busy')==='true')
   assert(await page.locator('form button').isDisabled())
   assert.match(await page.locator('form [role=status]').textContent(),/Sending/)
   return route.fulfill({json:replies[calls-1],headers:{'Access-Control-Allow-Origin':'*'}})
 })
 await page.goto('http://127.0.0.1:4173/')
 if(width<1024) await page.locator('header button').click()
 await page.locator('nav a[href="#contact"]').click()
 await page.waitForTimeout(1800)
 assert.equal(await page.locator('nav [aria-current]').getAttribute('href'),'#contact')
 assert.deepEqual(await page.locator('#contact a,footer a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),
 ['mailto:shandanawazir4@gmail.com','tel:+923325832439','https://wa.me/923325832439','#projects','https://github.com/Shandana-Wazir','#home'])
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && [...document.links].filter(a=>a.hash && a.origin===location.origin).every(a=>document.getElementById(a.hash.slice(1)))))
 for(const id of ['#contact','footer'])await page.locator(id).screenshot({style:'header{visibility:hidden}',path:'proof/'+id.replace('#','')+width+'.png'})
 const submit=page.locator('form button')
 await submit.click()
 assert.equal(await page.locator('[aria-invalid=true]').count(),4)
 for(const [id,value] of Object.entries({name:'Test',email:'test@invalid',subject:'   ',message:'Preview only'}))await page.locator('#'+id).fill(value)
 await submit.click()
 assert.equal(await page.locator('[aria-invalid=true]').count(),2)
 assert.equal(calls,0)
 await page.fill('#email','test@example.com')
 await page.fill('#subject','Test')
 await submit.click()
 await page.locator('form [role=status] a').waitFor()
 assert.equal(await page.inputValue('#message'),'Preview only')
 await submit.click()
 await page.getByText('This form needs verification.',{exact:false}).waitFor()
 assert.equal(await page.inputValue('#message'),'Preview only')
 await submit.click()
 await page.getByText('Email delivery is not confirmed.',{exact:false}).waitFor()
 assert.equal(await page.inputValue('#message'),'')
 assert.equal(calls,3)
 await page.locator('footer a[href="#home"]').click()
 await page.waitForFunction(()=>window.scrollY===0)
 assert.deepEqual(errors,[])
 await page.close()
 console.log(width,'passed')
}
}finally{await browser.close();server.httpServer.close()}



