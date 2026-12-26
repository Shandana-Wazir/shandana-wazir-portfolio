import { Contact, Footer } from './Contact'
import { Journey } from './Journey'
import { Services, Projects } from './Work'
import { About, Skills, Tools } from './Profile'
import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { emailUrl, profile, workUrl } from './data'
import './style.css'

const links = [
  ['Home', '#home'], ['About', '#about'], ['Skills', '#skills'],
  ['Services', '#services'], ['Projects', workUrl], ['Journey', '#journey'],
  ['Contact', '#contact'],
]

function Navigation() {
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('#home')
  useEffect(()=>{
    function trackSection(){
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const current = atEnd ? 'contact' : ['contact','journey','projects','services','skills','about'].find(id=>{
        const section = document.getElementById(id)!
        return section.getBoundingClientRect().top <= Math.max(130,innerHeight*.4)
      })
      setActive('#'+(current ?? 'home'))
    }
    trackSection()
    window.addEventListener('scroll',trackSection)
    return ()=>window.removeEventListener('scroll',trackSection)
  },[])
  const toggle = useRef<HTMLButtonElement>(null)
  return <header className="sticky top-0 z-20 border-b border-ink/8 bg-night/85 backdrop-blur-xl"
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}
    onKeyDown={e=>{if(open && e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}>
    <div className="wrap flex items-center justify-between h-19 lg:h-23">
      <a href="#home" onClick={()=>setOpen(false)} className="flex items-center gap-3 font-display font-semibold tracking-tight">
        <img src="./mark.svg" width="48" height="32" alt=""/>{profile.name}
      </a>
      <button className="lg:hidden p-3 -mr-3" ref={toggle} aria-label="Toggle navigation"
        aria-controls="links" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="links" aria-label="Main" className={open?'expanded':''}>
        {links.map(([text,url])=><a href={url} key={text} aria-current={active===url?'location':undefined}
          onClick={()=>setOpen(false)}>{text}</a>)}
      </nav>
      <a href={emailUrl} className="btn outlineAccent hidden lg:flex">Let's Talk <ArrowUpRight size={18}/></a>
    </div>
  </header>
}

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user"><div id="home"><Navigation/><main><Hero/><About/><Skills/><Services/><Tools/><Projects/><Journey/><Contact/></main><Footer/></div></MotionConfig>
)
import Hero from './Hero'
