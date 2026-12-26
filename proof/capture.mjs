import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome'})
await Promise.all(Object.entries({help:'help-and-happiness-warehouse-logist',tech:'tech-verse-ecommerce-website',jhagra:'jhagra-construction-website'}).map(async ([key,host])=>{
 const page=await browser.newPage({viewport:{width:1366,height:820}})
 try{
 const res=await page.goto('https://'+host+'.vercel.app',{waitUntil:'domcontentloaded',timeout:22000})
 await page.waitForTimeout(4000)
 console.log(key,res.status(),(await page.locator('body').innerText()).slice(0,170))
 await page.screenshot({path:'public/'+key+'.jpg',quality:90})
 }catch(e){console.log(e.message)}
}))
await browser.close()
