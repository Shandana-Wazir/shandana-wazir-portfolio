import {createServer} from 'vite'
import tailwind from '@tailwindcss/vite'
import {chromium} from 'playwright-core'
const server=await createServer({root:'proof/nex/Nexora-Ecommerce-Website-main',configFile:false,plugins:[tailwind()],esbuild:{jsx:'automatic'},server:{host:'127.0.0.1'}})
await server.listen()
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1366,height:820}})
 p.on('pageerror',e=>console.log(e.message))
 await p.goto(server.resolvedUrls.local[0])
 await p.waitForTimeout(3000)
 console.log((await p.locator('body').innerText()).slice(0,250))
 await p.screenshot({path:'public/nexora.jpg',quality:90})
}finally{await b.close();await server.close()}
